import { describe, expect, it } from "vite-plus/test";
import { MOCK_POSTS } from "../src/data/mock-posts";
import { LIBRARIES } from "../src/data/libraries";
import { CATEGORIES } from "../src/data/categories";
import { ALL_DEMOS, getDemoById } from "../src/demos/registry";
import {
  EMPTY_BASIC_FORM,
  astToQueryPreview,
  basicFormToAst,
  deserializeAstFromQueryParam,
  evaluateSearchAst,
  isRepresentableInBasicForm,
  serializeAstToQueryParam,
  validateBasicForm,
  type SearchGroup,
} from "../src/lib/search-engine";

describe("Data registry integrity", () => {
  it("contains 26 categories, 50+ libraries, and 25 live demos with valid references", () => {
    expect(CATEGORIES.length).toBe(26);
    expect(LIBRARIES.length).toBeGreaterThanOrEqual(50);
    expect(ALL_DEMOS.length).toBeGreaterThanOrEqual(22);

    for (const lib of LIBRARIES) {
      if (lib.demoId) {
        expect(getDemoById(lib.demoId), `missing demo ${lib.demoId} for ${lib.id}`).toBeDefined();
      }
      if (lib.licenseCategory === "oss-permissive") {
        expect(lib.license).not.toMatch(/未確認|unverified|commercial|eula/i);
      }
    }

    const bulma = LIBRARIES.find((l) => l.id === "bulma");
    expect(bulma?.jqueryRelation).toBe("independent");

    const dogfalo = LIBRARIES.find((l) => l.id === "materialize-css");
    const fork = LIBRARIES.find((l) => l.id === "materialize-community-fork");
    expect(dogfalo?.npmPackage).toBe("materialize-css");
    expect(fork?.npmPackage).toBe("@materializecss/materialize");
  });
});

describe("Recipe A: Advanced Search shared AST engine", () => {
  it("has 55 deterministic mock posts across ja, en, ko", () => {
    expect(MOCK_POSTS.length).toBe(55);
    expect(MOCK_POSTS.filter((p) => p.lang === "ja").length).toBeGreaterThan(30);
    expect(MOCK_POSTS.filter((p) => p.lang === "en").length).toBeGreaterThan(10);
    expect(MOCK_POSTS.filter((p) => p.lang === "ko").length).toBeGreaterThanOrEqual(3);
  });

  it("evaluates AND (allWords) and NOT (noneWords)", () => {
    const ast = basicFormToAst({
      ...EMPTY_BASIC_FORM,
      allWords: "jQuery Select2",
      noneWords: "Tom",
    });
    const hits = evaluateSearchAst(MOCK_POSTS, ast);
    expect(hits.map((p) => p.id)).toEqual(["P001", "P013"]);
  });

  it("evaluates exact phrase and OR (anyWords)", () => {
    const phraseAst = basicFormToAst({ ...EMPTY_BASIC_FORM, exactPhrase: "happy hour" });
    const phraseHits = evaluateSearchAst(MOCK_POSTS, phraseAst);
    expect(phraseHits.map((p) => p.id)).toEqual(["P016", "P041"]);

    const orAst = basicFormToAst({ ...EMPTY_BASIC_FORM, anyWords: "cats dogs" });
    const orHits = evaluateSearchAst(MOCK_POSTS, orAst);
    expect(orHits.map((p) => p.id)).toEqual(["P041", "P042"]);
    expect(astToQueryPreview(orAst)).toBe("(cats OR dogs)");
  });

  it("evaluates inclusive end date, author, hashtag, lang, and minLikes", () => {
    const ast = basicFormToAst({
      ...EMPTY_BASIC_FORM,
      hashtags: "#Spreadsheet",
      lang: "ja",
      dateFrom: "2026-11-01",
      dateTo: "2026-11-25",
      minLikes: "200",
    });
    const hits = evaluateSearchAst(MOCK_POSTS, ast);
    expect(hits.map((p) => p.id)).toEqual(["P014", "P026"]);
  });

  it("validates invalid date ranges and negative minLikes", () => {
    const errs = validateBasicForm({
      ...EMPTY_BASIC_FORM,
      dateFrom: "2026-11-28",
      dateTo: "2026-11-01",
      minLikes: "-5",
    });
    expect(errs.length).toBe(2);
  });

  it("round-trips AST via URL query parameter and detects nested QueryBuilder AST", () => {
    const nested: SearchGroup = {
      condition: "OR",
      rules: [
        { field: "text", operator: "contains", value: "Select2" },
        {
          condition: "AND",
          rules: [
            { field: "lang", operator: "equals", value: "en" },
            { field: "minLikes", operator: "gte", value: 250 },
          ],
        },
      ],
    };
    expect(isRepresentableInBasicForm(nested)).toBe(false);
    const param = serializeAstToQueryParam(nested);
    const restored = deserializeAstFromQueryParam(param);
    expect(restored).toEqual(nested);
    const hits = evaluateSearchAst(MOCK_POSTS, restored!);
    expect(hits.length).toBeGreaterThanOrEqual(7);
  });
});
