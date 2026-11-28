import type { MockPost } from "../data/mock-posts";

export type SearchField =
  | "text"
  | "exactPhrase"
  | "hashtag"
  | "lang"
  | "author"
  | "mention"
  | "dateFrom"
  | "dateTo"
  | "isReply"
  | "hasLink"
  | "minLikes";

export type SearchOperator = "contains" | "not_contains" | "equals" | "gte" | "lte";

export interface SearchRule {
  field: SearchField;
  operator: SearchOperator;
  value: string | number | boolean;
}

export interface SearchGroup {
  condition: "AND" | "OR";
  rules: Array<SearchRule | SearchGroup>;
}

export interface BasicSearchForm {
  allWords: string;
  exactPhrase: string;
  anyWords: string;
  noneWords: string;
  hashtags: string;
  lang: string;
  author: string;
  mention: string;
  dateFrom: string;
  dateTo: string;
  replyFilter: "any" | "only" | "exclude";
  linkFilter: "any" | "only" | "exclude";
  minLikes: string;
}

export const EMPTY_BASIC_FORM: BasicSearchForm = {
  allWords: "",
  exactPhrase: "",
  anyWords: "",
  noneWords: "",
  hashtags: "",
  lang: "",
  author: "",
  mention: "",
  dateFrom: "",
  dateTo: "",
  replyFilter: "any",
  linkFilter: "any",
  minLikes: "",
};

export function splitTerms(raw: string): string[] {
  return raw
    .trim()
    .split(/[\s\u3000]+/)
    .map((t) => t.trim())
    .filter(Boolean);
}

export function validateBasicForm(form: BasicSearchForm): string[] {
  const errors: string[] = [];
  if (form.dateFrom && form.dateTo && form.dateFrom > form.dateTo) {
    errors.push("開始日は終了日以前の日付を指定してください。");
  }
  if (form.minLikes.trim() !== "") {
    const n = Number(form.minLikes);
    if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n)) {
      errors.push("いいね数の下限は0以上の整数で入力してください。");
    }
  }
  return errors;
}

export function basicFormToAst(form: BasicSearchForm): SearchGroup {
  const rules: Array<SearchRule | SearchGroup> = [];

  for (const w of splitTerms(form.allWords)) {
    rules.push({ field: "text", operator: "contains", value: w });
  }
  const phrase = form.exactPhrase.trim();
  if (phrase) {
    rules.push({ field: "exactPhrase", operator: "contains", value: phrase });
  }
  const anyTerms = splitTerms(form.anyWords);
  if (anyTerms.length === 1) {
    rules.push({ field: "text", operator: "contains", value: anyTerms[0] });
  } else if (anyTerms.length > 1) {
    rules.push({
      condition: "OR",
      rules: anyTerms.map((w) => ({
        field: "text" as const,
        operator: "contains" as const,
        value: w,
      })),
    });
  }
  for (const w of splitTerms(form.noneWords)) {
    rules.push({ field: "text", operator: "not_contains", value: w });
  }
  for (const rawTag of splitTerms(form.hashtags)) {
    const clean = rawTag.replace(/^#/, "");
    if (clean) rules.push({ field: "hashtag", operator: "equals", value: clean });
  }
  if (form.lang.trim()) {
    rules.push({ field: "lang", operator: "equals", value: form.lang.trim() });
  }
  const author = form.author.trim().replace(/^@/, "");
  if (author) {
    rules.push({ field: "author", operator: "equals", value: author });
  }
  const mention = form.mention.trim().replace(/^@/, "");
  if (mention) {
    rules.push({ field: "mention", operator: "equals", value: mention });
  }
  if (form.dateFrom.trim()) {
    rules.push({ field: "dateFrom", operator: "gte", value: form.dateFrom.trim() });
  }
  if (form.dateTo.trim()) {
    rules.push({ field: "dateTo", operator: "lte", value: form.dateTo.trim() });
  }
  if (form.replyFilter === "only") {
    rules.push({ field: "isReply", operator: "equals", value: true });
  } else if (form.replyFilter === "exclude") {
    rules.push({ field: "isReply", operator: "equals", value: false });
  }
  if (form.linkFilter === "only") {
    rules.push({ field: "hasLink", operator: "equals", value: true });
  } else if (form.linkFilter === "exclude") {
    rules.push({ field: "hasLink", operator: "equals", value: false });
  }
  if (form.minLikes.trim() !== "") {
    const n = Number(form.minLikes);
    if (Number.isFinite(n) && n >= 0) {
      rules.push({ field: "minLikes", operator: "gte", value: Math.floor(n) });
    }
  }

  return { condition: "AND", rules };
}

export function isGroup(node: SearchRule | SearchGroup): node is SearchGroup {
  return "condition" in node && Array.isArray(node.rules);
}

function matchRule(post: MockPost, rule: SearchRule): boolean {
  const haystack = `${post.text} ${post.hashtags.map((h) => "#" + h).join(" ")}`.toLowerCase();
  const valStr = String(rule.value).toLowerCase();

  switch (rule.field) {
    case "text":
      return rule.operator === "not_contains"
        ? !haystack.includes(valStr)
        : haystack.includes(valStr);
    case "exactPhrase":
      return post.text.toLowerCase().includes(valStr);
    case "hashtag":
      return post.hashtags.some((h) => h.toLowerCase() === valStr.replace(/^#/, ""));
    case "lang":
      return post.lang.toLowerCase() === valStr;
    case "author":
      return post.author.toLowerCase() === valStr.replace(/^@/, "");
    case "mention":
      return post.mentions.some((m) => m.toLowerCase() === valStr.replace(/^@/, ""));
    case "dateFrom":
      return post.createdAt >= String(rule.value);
    case "dateTo":
      // Inclusive end date (YYYY-MM-DD lexical comparison includes whole end day)
      return post.createdAt <= String(rule.value);
    case "isReply":
      return post.isReply === Boolean(rule.value);
    case "hasLink":
      return post.hasLink === Boolean(rule.value);
    case "minLikes":
      return post.likes >= Number(rule.value);
    default:
      return true;
  }
}

export function matchGroup(post: MockPost, group: SearchGroup): boolean {
  if (!group.rules || group.rules.length === 0) return true;
  if (group.condition === "OR") {
    return group.rules.some((r) => (isGroup(r) ? matchGroup(post, r) : matchRule(post, r)));
  }
  return group.rules.every((r) => (isGroup(r) ? matchGroup(post, r) : matchRule(post, r)));
}

export function evaluateSearchAst(posts: MockPost[], ast: SearchGroup): MockPost[] {
  return posts.filter((p) => matchGroup(p, ast));
}

function ruleToPreview(rule: SearchRule): string {
  switch (rule.field) {
    case "text":
      return rule.operator === "not_contains" ? `-${rule.value}` : String(rule.value);
    case "exactPhrase":
      return `"${rule.value}"`;
    case "hashtag":
      return `#${String(rule.value).replace(/^#/, "")}`;
    case "lang":
      return `lang:${rule.value}`;
    case "author":
      return `from:${rule.value}`;
    case "mention":
      return `to:@${rule.value}`;
    case "dateFrom":
      return `since:${rule.value}`;
    case "dateTo":
      return `until:${rule.value}`;
    case "isReply":
      return rule.value ? "filter:replies" : "-filter:replies";
    case "hasLink":
      return rule.value ? "filter:links" : "-filter:links";
    case "minLikes":
      return `min_faves:${rule.value}`;
  }
}

export function astToQueryPreview(group: SearchGroup): string {
  if (!group.rules.length) return "(条件なし — 全件表示)";
  const parts = group.rules.map((node) => {
    if (isGroup(node)) {
      return `(${astToQueryPreview(node)})`;
    }
    return ruleToPreview(node);
  });
  return parts.join(group.condition === "OR" ? " OR " : " ");
}

export function isRepresentableInBasicForm(ast: SearchGroup): boolean {
  if (ast.condition !== "AND") return false;
  let orTextGroups = 0;
  for (const r of ast.rules) {
    if (isGroup(r)) {
      if (
        r.condition === "OR" &&
        r.rules.every((c) => !isGroup(c) && c.field === "text" && c.operator === "contains")
      ) {
        orTextGroups++;
        if (orTextGroups > 1) return false;
      } else {
        return false;
      }
    }
  }
  return true;
}

export function serializeAstToQueryParam(ast: SearchGroup): string {
  return encodeURIComponent(JSON.stringify(ast));
}

export function deserializeAstFromQueryParam(param: string | null): SearchGroup | null {
  if (!param) return null;
  try {
    const parsed = JSON.parse(decodeURIComponent(param)) as SearchGroup;
    if (
      parsed &&
      (parsed.condition === "AND" || parsed.condition === "OR") &&
      Array.isArray(parsed.rules)
    ) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}
