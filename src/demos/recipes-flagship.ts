import { MOCK_POSTS } from "../data/mock-posts";
import type { DemoBundle } from "./standalone-a";

const POSTS_JSON = JSON.stringify(MOCK_POSTS);

export const FLAGSHIP_RECIPE_DEMOS: DemoBundle[] = [
  {
    meta: {
      id: "recipe-advanced-search",
      title: "最重要レシピA：X / Twitter風の高度検索（55件ローカル検索）",
      subtitle:
        "添付画像準拠のダークモーダル基本フォーム ＋ 共通AST ＋ jQuery QueryBuilder入れ子応用 ＋ DataTables結果",
      height: 820,
      vendorCss: [
        "/vendor/select2/select2.min.css",
        "/vendor/daterangepicker/daterangepicker.css",
        "/vendor/datatables/dataTables.dataTables.min.css",
        "/vendor/query-builder/query-builder.dark.css",
      ],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/select2/select2.full.min.js",
        "/vendor/moment/moment.min.js",
        "/vendor/daterangepicker/daterangepicker.js",
        "/vendor/datatables/dataTables.min.js",
        "/vendor/datatables/dataTables.dataTables.min.js",
        "/vendor/query-builder/query-builder.standalone.js",
      ],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "イベント・AST/URL同期" },
        { name: "Select2", version: "4.2.0", role: "言語・投稿者・ハッシュタグ選択" },
        { name: "Date Range Picker", version: "4.0.2", role: "期間範囲入力" },
        { name: "DataTables", version: "3.1.6", role: "結果一覧ソート・ページング" },
        { name: "jQuery QueryBuilder", version: "3.0.0", role: "入れ子AND/OR応用ビルダー" },
      ],
      isRecipe: true,
      darkFrame: true,
    },
    html: `<div class="x-app">
  <div class="x-top">
    <div>
      <strong style="font-size:15px;">X風 高度検索（学習用ローカル検索・55件架空投稿）</strong>
      <div class="x-sub">※実X API未接続・日本語形態素解析なし（空白区切り・大小文字非区別部分一致・終了日包含）</div>
    </div>
    <div class="x-top-btns">
      <button type="button" id="btn-open-modal" class="x-pill-white">高度検索モーダルを開く</button>
      <button type="button" id="btn-toggle-qb" class="x-pill">応用ビルダー（QueryBuilder）</button>
      <button type="button" id="btn-save-preset" class="x-pill">条件を保存</button>
      <button type="button" id="btn-load-preset" class="x-pill">保存を復元</button>
      <button type="button" id="btn-share-url" class="x-pill">URL共有コピー</button>
      <button type="button" id="btn-clear-all" class="x-pill danger">全解除</button>
    </div>
  </div>

  <div id="x-notice" class="x-notice" hidden></div>
  <div id="x-error" class="x-error" hidden role="alert"></div>

  <div class="x-preview-box">
    <div style="font-size:11px;color:#8b98a5;margin-bottom:4px;">共通ASTから生成されたクエリプレビュー</div>
    <code id="x-query-preview">(条件なし — 全件表示)</code>
    <div id="x-chips" class="x-chips"></div>
  </div>

  <div id="qb-panel" class="x-qb-panel" hidden>
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong>応用モード：AND / OR 入れ子条件ビルダー（jQuery QueryBuilder）</strong>
      <button type="button" id="btn-apply-qb" class="x-pill-white">ビルダー条件で検索</button>
    </div>
    <div id="query-builder"></div>
  </div>

  <div class="x-results-wrap">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <strong id="x-count">検索結果: 55件</strong>
    </div>
    <table id="x-results-table" class="display" style="width:100%">
      <thead>
        <tr><th>ID</th><th>投稿者</th><th>本文・ハッシュタグ</th><th>言語</th><th>日付</th><th>いいね</th></tr>
      </thead>
      <tbody></tbody>
    </table>
  </div>

  <!-- X-style Dark Advanced Search Modal (Image 2 inspired) -->
  <div id="x-modal-backdrop" class="x-modal-backdrop" hidden>
    <div class="x-modal" role="dialog" aria-modal="true" aria-labelledby="x-modal-title">
      <div class="x-modal-head">
        <button type="button" id="btn-close-modal" class="x-close" aria-label="閉じる">✕</button>
        <h2 id="x-modal-title">Advanced search（高度検索）</h2>
        <button type="button" id="btn-run-search" class="x-pill-white">Search</button>
      </div>
      <div class="x-modal-body">
        <div id="modal-complex-warn" class="x-notice" hidden>
          応用ビルダーで作成した入れ子条件がアクティブです。基本フォームで「Search」を押すと上書きされます。入れ子を維持する場合は「応用ビルダー」で編集してください。
        </div>

        <h3 class="x-sec">Words（単語条件）</h3>
        <div class="x-field">
          <input id="f-all" type="text" placeholder="All of these words（すべての単語：AND）" />
          <small>例: jQuery Select2 ・ 両方の語を含む投稿</small>
        </div>
        <div class="x-field">
          <input id="f-phrase" type="text" placeholder="This exact phrase（完全一致するフレーズ）" />
          <small>例: happy hour ・ 連続した文字列として一致</small>
        </div>
        <div class="x-field">
          <input id="f-any" type="text" placeholder="Any of these words（いずれかの単語：OR）" />
          <small>例: cats dogs ・ いずれか1つ以上を含む</small>
        </div>
        <div class="x-field">
          <input id="f-none" type="text" placeholder="None of these words（含めない単語：除外）" />
          <small>例: 旧版 ・ 該当語を含む投稿を除外</small>
        </div>
        <div class="x-field">
          <input id="f-tags" type="text" placeholder="These hashtags（ハッシュタグ 例: #jQuery #Search）" />
        </div>

        <h3 class="x-sec">Accounts &amp; Language（言語・投稿者・メンション）</h3>
        <div class="x-grid-3">
          <div class="x-field">
            <label for="f-lang">Language（言語）</label>
            <select id="f-lang" style="width:100%">
              <option value="">すべての言語</option>
              <option value="ja">日本語 (ja)</option>
              <option value="en">English (en)</option>
              <option value="ko">한국어 (ko)</option>
            </select>
          </div>
          <div class="x-field">
            <label for="f-author">投稿者 (from)</label>
            <select id="f-author" style="width:100%"><option value="">すべて</option></select>
          </div>
          <div class="x-field">
            <label for="f-mention">メンション先 (to)</label>
            <select id="f-mention" style="width:100%"><option value="">すべて</option></select>
          </div>
        </div>

        <h3 class="x-sec">Dates &amp; Filters（期間・返信・リンク・反応数）</h3>
        <div class="x-grid-2">
          <div class="x-field">
            <label for="f-daterange">期間ピッカー（Date Range Picker）</label>
            <input id="f-daterange" type="text" placeholder="期間を選択（任意）" readonly />
          </div>
          <div class="x-grid-2" style="gap:6px;">
            <div class="x-field"><label for="f-from">開始日</label><input id="f-from" type="date" /></div>
            <div class="x-field"><label for="f-to">終了日</label><input id="f-to" type="date" /></div>
          </div>
        </div>
        <div class="x-grid-3">
          <div class="x-field">
            <label for="f-reply">返信</label>
            <select id="f-reply"><option value="any">すべて</option><option value="only">返信のみ</option><option value="exclude">返信を除外</option></select>
          </div>
          <div class="x-field">
            <label for="f-link">リンク</label>
            <select id="f-link"><option value="any">すべて</option><option value="only">リンクありのみ</option><option value="exclude">リンクなしのみ</option></select>
          </div>
          <div class="x-field">
            <label for="f-likes">いいね数下限</label>
            <input id="f-likes" type="number" min="0" step="1" placeholder="例: 100" />
          </div>
        </div>
      </div>
    </div>
  </div>
</div>`,
    css: `body{background:#0f1419;color:#e7e9ea;padding:14px}
.x-app{max-width:1060px;margin:0 auto}
.x-top{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px}
.x-sub{font-size:11px;color:#8b98a5}
.x-top-btns{display:flex;flex-wrap:wrap;gap:6px}
.x-pill-white{padding:7px 14px;border-radius:999px;border:0;background:#eff3f4;color:#0f1419;font-weight:700;cursor:pointer;font-size:12px}
.x-pill{padding:6px 12px;border-radius:999px;border:1px solid #2f3336;background:#16181c;color:#e7e9ea;cursor:pointer;font-size:12px}
.x-pill:hover{border-color:#536471}
.x-pill.danger{border-color:#7f1d1d;color:#fca5a5}
.x-preview-box{padding:10px 12px;border:1px solid #2f3336;border-radius:10px;background:#16181c;margin-bottom:12px}
.x-preview-box code{display:block;color:#7dd3fc;font-size:13px;word-break:break-all}
.x-chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
.x-chip{display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:999px;background:#1d2b3a;color:#bae6fd;font-size:11px}
.x-chip button{border:0;background:none;color:#fff;cursor:pointer;padding:0;font-weight:700}
.x-notice{padding:8px 12px;border-radius:8px;background:#172554;color:#bfdbfe;font-size:12px;margin-bottom:10px}
.x-error{padding:8px 12px;border-radius:8px;background:#450a0a;color:#fecaca;font-size:12px;margin-bottom:10px}
.x-qb-panel{padding:12px;border:1px solid #2f3336;border-radius:12px;background:#16181c;margin-bottom:12px}
.x-results-wrap{background:#ffffff;color:#111827;padding:12px;border-radius:12px}
.x-modal-backdrop{position:fixed;inset:0;background:rgba(91,112,131,0.45);display:flex;align-items:center;justify-content:center;z-index:100;padding:12px}
.x-modal-backdrop[hidden]{display:none}
.x-modal{width:min(600px,100%);max-height:92vh;background:#000000;color:#e7e9ea;border:1px solid #2f3336;border-radius:16px;display:flex;flex-direction:column;overflow:hidden}
.x-modal-head{display:flex;align-items:center;justify-content:space-between;padding:12px 16px;border-bottom:1px solid #2f3336}
.x-modal-head h2{margin:0;font-size:17px;font-weight:700}
.x-close{border:0;background:none;color:#e7e9ea;font-size:18px;cursor:pointer;padding:4px 8px;border-radius:999px}
.x-close:hover{background:#181818}
.x-modal-body{padding:14px 16px 20px;overflow-y:auto}
.x-sec{margin:14px 0 8px;font-size:15px;font-weight:700;color:#fff}
.x-field{margin-bottom:10px}
.x-field label{display:block;font-size:11px;color:#8b98a5;margin-bottom:4px}
.x-field input,.x-field select{width:100%;padding:10px 12px;border-radius:6px;border:1px solid #333639;background:#000;color:#e7e9ea;font-size:13px;box-sizing:border-box}
.x-field small{display:block;font-size:11px;color:#71767b;margin-top:3px}
.x-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.x-grid-3{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
@media(max-width:600px){.x-grid-2,.x-grid-3{grid-template-columns:1fr}}`,
    js: `var POSTS = ${POSTS_JSON};
var STORAGE_KEY = "jquery-atlas-adv-search-v1";
var currentAst = { condition: "AND", rules: [] };
var isComplexAst = false;

// Populate Select2 authors & mentions
var authors = Array.from(new Set(POSTS.map(function (p) { return p.author; }))).sort();
var mentions = Array.from(new Set(POSTS.reduce(function (a, p) { return a.concat(p.mentions); }, []))).sort();
authors.forEach(function (a) { $("#f-author").append($("<option></option>").val(a).text("@" + a)); });
mentions.forEach(function (m) { $("#f-mention").append($("<option></option>").val(m).text("@" + m)); });

$("#f-lang, #f-author, #f-mention").select2({
  dropdownParent: $("#x-modal-backdrop .x-modal"),
  width: "100%",
  allowClear: true,
  placeholder: "すべて"
});

$("#f-daterange").daterangepicker({
  autoUpdateInput: false,
  parentEl: "#x-modal-backdrop .x-modal",
  locale: { format: "YYYY-MM-DD", applyLabel: "適用", cancelLabel: "クリア" },
  ranges: {
    "2026年11月": [moment("2026-11-01"), moment("2026-11-30")],
    "2026年10月": [moment("2026-10-01"), moment("2026-10-31")],
    "2026年9月": [moment("2026-09-01"), moment("2026-09-30")]
  }
}).on("apply.daterangepicker", function (_e, picker) {
  var s = picker.startDate.format("YYYY-MM-DD");
  var en = picker.endDate.format("YYYY-MM-DD");
  $(this).val(s + " 〜 " + en);
  $("#f-from").val(s);
  $("#f-to").val(en);
}).on("cancel.daterangepicker", function () {
  $(this).val("");
  $("#f-from, #f-to").val("");
});

function splitTerms(s) {
  return String(s || "").trim().split(/[\\s\\u3000]+/).filter(Boolean);
}

function readBasicForm() {
  return {
    allWords: $("#f-all").val() || "",
    exactPhrase: $("#f-phrase").val() || "",
    anyWords: $("#f-any").val() || "",
    noneWords: $("#f-none").val() || "",
    hashtags: $("#f-tags").val() || "",
    lang: $("#f-lang").val() || "",
    author: $("#f-author").val() || "",
    mention: $("#f-mention").val() || "",
    dateFrom: $("#f-from").val() || "",
    dateTo: $("#f-to").val() || "",
    replyFilter: $("#f-reply").val() || "any",
    linkFilter: $("#f-link").val() || "any",
    minLikes: $("#f-likes").val() || ""
  };
}

function writeBasicFormFromAst(ast) {
  $("#f-all,#f-phrase,#f-any,#f-none,#f-tags,#f-from,#f-to,#f-daterange,#f-likes").val("");
  $("#f-lang,#f-author,#f-mention").val("").trigger("change");
  $("#f-reply,#f-link").val("any");
  var allW = [], noneW = [], tags = [];
  (ast.rules || []).forEach(function (r) {
    if (r.condition === "OR" && Array.isArray(r.rules)) {
      $("#f-any").val(r.rules.map(function (c) { return c.value; }).join(" "));
    } else if (r.field === "text" && r.operator === "contains") allW.push(r.value);
    else if (r.field === "text" && r.operator === "not_contains") noneW.push(r.value);
    else if (r.field === "exactPhrase") $("#f-phrase").val(r.value);
    else if (r.field === "hashtag") tags.push("#" + r.value);
    else if (r.field === "lang") $("#f-lang").val(r.value).trigger("change");
    else if (r.field === "author") $("#f-author").val(r.value).trigger("change");
    else if (r.field === "mention") $("#f-mention").val(r.value).trigger("change");
    else if (r.field === "dateFrom") $("#f-from").val(r.value);
    else if (r.field === "dateTo") $("#f-to").val(r.value);
    else if (r.field === "isReply") $("#f-reply").val(r.value ? "only" : "exclude");
    else if (r.field === "hasLink") $("#f-link").val(r.value ? "only" : "exclude");
    else if (r.field === "minLikes") $("#f-likes").val(String(r.value));
  });
  $("#f-all").val(allW.join(" "));
  $("#f-none").val(noneW.join(" "));
  $("#f-tags").val(tags.join(" "));
}

function basicToAst(f) {
  var rules = [];
  splitTerms(f.allWords).forEach(function (w) { rules.push({ field: "text", operator: "contains", value: w }); });
  if (f.exactPhrase.trim()) rules.push({ field: "exactPhrase", operator: "contains", value: f.exactPhrase.trim() });
  var anyT = splitTerms(f.anyWords);
  if (anyT.length === 1) rules.push({ field: "text", operator: "contains", value: anyT[0] });
  else if (anyT.length > 1) rules.push({ condition: "OR", rules: anyT.map(function (w) { return { field: "text", operator: "contains", value: w }; }) });
  splitTerms(f.noneWords).forEach(function (w) { rules.push({ field: "text", operator: "not_contains", value: w }); });
  splitTerms(f.hashtags).forEach(function (t) { var c = t.replace(/^#/, ""); if (c) rules.push({ field: "hashtag", operator: "equals", value: c }); });
  if (f.lang) rules.push({ field: "lang", operator: "equals", value: f.lang });
  if (f.author) rules.push({ field: "author", operator: "equals", value: f.author });
  if (f.mention) rules.push({ field: "mention", operator: "equals", value: f.mention });
  if (f.dateFrom) rules.push({ field: "dateFrom", operator: "gte", value: f.dateFrom });
  if (f.dateTo) rules.push({ field: "dateTo", operator: "lte", value: f.dateTo });
  if (f.replyFilter === "only") rules.push({ field: "isReply", operator: "equals", value: true });
  else if (f.replyFilter === "exclude") rules.push({ field: "isReply", operator: "equals", value: false });
  if (f.linkFilter === "only") rules.push({ field: "hasLink", operator: "equals", value: true });
  else if (f.linkFilter === "exclude") rules.push({ field: "hasLink", operator: "equals", value: false });
  if (String(f.minLikes).trim() !== "") rules.push({ field: "minLikes", operator: "gte", value: Number(f.minLikes) });
  return { condition: "AND", rules: rules };
}

function matchRule(p, r) {
  var hay = (p.text + " " + p.hashtags.map(function (h) { return "#" + h; }).join(" ")).toLowerCase();
  var v = String(r.value).toLowerCase();
  if (r.field === "text") return r.operator === "not_contains" ? hay.indexOf(v) === -1 : hay.indexOf(v) !== -1;
  if (r.field === "exactPhrase") return p.text.toLowerCase().indexOf(v) !== -1;
  if (r.field === "hashtag") return p.hashtags.some(function (h) { return h.toLowerCase() === v.replace(/^#/, ""); });
  if (r.field === "lang") return p.lang.toLowerCase() === v;
  if (r.field === "author") return p.author.toLowerCase() === v;
  if (r.field === "mention") return p.mentions.some(function (m) { return m.toLowerCase() === v; });
  if (r.field === "dateFrom") return p.createdAt >= String(r.value);
  if (r.field === "dateTo") return p.createdAt <= String(r.value);
  if (r.field === "isReply") return p.isReply === Boolean(r.value);
  if (r.field === "hasLink") return p.hasLink === Boolean(r.value);
  if (r.field === "minLikes") return p.likes >= Number(r.value);
  return true;
}

function matchGroup(p, g) {
  if (!g || !g.rules || g.rules.length === 0) return true;
  if (g.condition === "OR") return g.rules.some(function (r) { return r.condition ? matchGroup(p, r) : matchRule(p, r); });
  return g.rules.every(function (r) { return r.condition ? matchGroup(p, r) : matchRule(p, r); });
}

function rulePreview(r) {
  if (r.field === "text") return r.operator === "not_contains" ? "-" + r.value : String(r.value);
  if (r.field === "exactPhrase") return '"' + r.value + '"';
  if (r.field === "hashtag") return "#" + String(r.value).replace(/^#/, "");
  if (r.field === "lang") return "lang:" + r.value;
  if (r.field === "author") return "from:" + r.value;
  if (r.field === "mention") return "to:@" + r.value;
  if (r.field === "dateFrom") return "since:" + r.value;
  if (r.field === "dateTo") return "until:" + r.value;
  if (r.field === "isReply") return r.value ? "filter:replies" : "-filter:replies";
  if (r.field === "hasLink") return r.value ? "filter:links" : "-filter:links";
  if (r.field === "minLikes") return "min_faves:" + r.value;
  return "";
}

function astPreview(g) {
  if (!g || !g.rules || !g.rules.length) return "(条件なし — 全件表示)";
  return g.rules.map(function (n) { return n.condition ? "(" + astPreview(n) + ")" : rulePreview(n); }).join(g.condition === "OR" ? " OR " : " ");
}

var dt = $("#x-results-table").DataTable({
  data: [],
  pageLength: 8,
  order: [[4, "desc"]],
  language: {
    search: "結果内フィルタ:",
    lengthMenu: "_MENU_件",
    info: "_TOTAL_件中 _START_〜_END_件",
    zeroRecords: "条件に一致する投稿がありません（0件）",
    paginate: { previous: "前へ", next: "次へ" }
  },
  columns: [
    { data: "id" },
    { data: "author", render: function (d, _t, row) { return "@" + d + " (" + row.authorName + ")"; } },
    { data: "text", render: function (d, _t, row) {
        var tags = row.hashtags.map(function (h) { return "#" + h; }).join(" ");
        return $("<div>").text(d + " " + tags).html();
      }
    },
    { data: "lang" },
    { data: "createdAt" },
    { data: "likes" }
  ]
});

function renderAll(ast, syncUrl) {
  currentAst = ast;
  var matched = POSTS.filter(function (p) { return matchGroup(p, ast); });
  $("#x-count").text("検索結果: " + matched.length + "件 / 全" + POSTS.length + "件");
  $("#x-query-preview").text(astPreview(ast));

  var $chips = $("#x-chips").empty();
  (ast.rules || []).forEach(function (r, idx) {
    var label = r.condition ? "(" + astPreview(r) + ")" : rulePreview(r);
    var $c = $('<span class="x-chip"></span>').text(label + " ");
    $('<button type="button" aria-label="解除">×</button>').on("click", function () {
      var next = { condition: ast.condition, rules: ast.rules.filter(function (_x, i) { return i !== idx; }) };
      isComplexAst = !isSimpleBasicAst(next);
      if (!isComplexAst) writeBasicFormFromAst(next);
      renderAll(next, true);
      atlasLog("chip removed: " + label);
    }).appendTo($c);
    $chips.append($c);
  });

  dt.clear().rows.add(matched).draw();
  if (syncUrl) {
    try {
      var url = new URL(window.location.href);
      if (ast.rules && ast.rules.length) url.searchParams.set("q", encodeURIComponent(JSON.stringify(ast)));
      else url.searchParams.delete("q");
      window.history.replaceState(null, "", url.toString());
    } catch (e) {}
  }
  atlasLog("search executed -> " + matched.length + " hits (" + astPreview(ast) + ")");
}

// QueryBuilder setup
$("#query-builder").queryBuilder({
  filters: [
    { id: "text", label: "本文キーワード", type: "string", operators: ["contains", "not_contains"] },
    { id: "hashtag", label: "ハッシュタグ", type: "string", operators: ["equal"] },
    { id: "lang", label: "言語", type: "string", input: "select", values: { ja: "日本語", en: "English", ko: "한국어" }, operators: ["equal"] },
    { id: "minLikes", label: "いいね数下限", type: "integer", operators: ["greater_or_equal"] }
  ],
  rules: {
    condition: "OR",
    rules: [
      { id: "text", operator: "contains", value: "Select2" },
      { condition: "AND", rules: [{ id: "lang", operator: "equal", value: "en" }, { id: "minLikes", operator: "greater_or_equal", value: 200 }] }
    ]
  }
});

function qbToAst(node) {
  return {
    condition: node.condition,
    rules: (node.rules || []).map(function (r) {
      if (r.condition) return qbToAst(r);
      var op = r.operator === "not_contains" ? "not_contains" : r.operator === "greater_or_equal" ? "gte" : r.operator === "equal" ? "equals" : "contains";
      return { field: r.id, operator: op, value: r.value };
    })
  };
}

$("#btn-open-modal").on("click", function () {
  $("#modal-complex-warn").prop("hidden", !isComplexAst);
  $("#x-modal-backdrop").prop("hidden", false);
  $("#f-all").trigger("focus");
});
$("#btn-close-modal").on("click", function () { $("#x-modal-backdrop").prop("hidden", true); });
$(document).on("keydown", function (e) { if (e.key === "Escape") $("#x-modal-backdrop").prop("hidden", true); });

$("#btn-run-search").on("click", function () {
  var f = readBasicForm();
  var errs = [];
  if (f.dateFrom && f.dateTo && f.dateFrom > f.dateTo) errs.push("開始日は終了日以前を指定してください。");
  if (String(f.minLikes).trim() !== "" && (Number(f.minLikes) < 0 || !Number.isInteger(Number(f.minLikes)))) errs.push("いいね数下限は0以上の整数で入力してください。");
  if (errs.length) {
    $("#x-error").text(errs.join(" / ")).prop("hidden", false);
    return;
  }
  $("#x-error").prop("hidden", true);
  isComplexAst = false;
  $("#x-modal-backdrop").prop("hidden", true);
  renderAll(basicToAst(f), true);
});

$("#btn-toggle-qb").on("click", function () { $("#qb-panel").prop("hidden", !$("#qb-panel").prop("hidden")); });
$("#btn-apply-qb").on("click", function () {
  var qbRules = $("#query-builder").queryBuilder("getRules");
  if (!qbRules) return;
  isComplexAst = true;
  renderAll(qbToAst(qbRules), true);
});

$("#btn-save-preset").on("click", function () {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ast: currentAst, complex: isComplexAst }));
  $("#x-notice").text("現在の検索条件をブラウザへ保存しました。").prop("hidden", false);
});
$("#btn-load-preset").on("click", function () {
  var raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) { $("#x-notice").text("保存された条件がありません。").prop("hidden", false); return; }
  var saved = JSON.parse(raw);
  isComplexAst = Boolean(saved.complex);
  if (!isComplexAst) writeBasicFormFromAst(saved.ast);
  renderAll(saved.ast, true);
  $("#x-notice").text("保存済み条件を復元しました。").prop("hidden", false);
});
$("#btn-share-url").on("click", function () {
  navigator.clipboard.writeText(window.location.href).then(function () {
    $("#x-notice").text("現在の検索条件URLをクリップボードへコピーしました。").prop("hidden", false);
  }).catch(function () {});
});
$("#btn-clear-all").on("click", function () {
  isComplexAst = false;
  writeBasicFormFromAst({ condition: "AND", rules: [] });
  $("#x-error, #x-notice").prop("hidden", true);
  renderAll({ condition: "AND", rules: [] }, true);
});

function isSimpleBasicAst(ast) {
  if (!ast || ast.condition !== "AND" || !Array.isArray(ast.rules)) return false;
  var orTextGroups = 0;
  var seen = {};
  var singleOps = {
    exactPhrase: "contains",
    lang: "equals",
    author: "equals",
    mention: "equals",
    dateFrom: "gte",
    dateTo: "lte",
    isReply: "equals",
    hasLink: "equals",
    minLikes: "gte"
  };
  var selectIds = { lang: "#f-lang", author: "#f-author", mention: "#f-mention" };
  for (var i = 0; i < ast.rules.length; i++) {
    var r = ast.rules[i];
    if (!r) return false;
    if (r.condition) {
      if (r.condition === "OR" && Array.isArray(r.rules) && r.rules.length >= 2 && r.rules.every(function (c) {
        var v = c && c.value != null ? String(c.value) : "";
        return c && !c.condition && c.field === "text" && c.operator === "contains" && v.length > 0 && !/[\\s\\u3000]/.test(v);
      })) {
        orTextGroups++;
        if (orTextGroups > 1) return false;
      } else {
        return false;
      }
    } else if (r.field === "text") {
      var tv = r.value != null ? String(r.value) : "";
      if ((r.operator !== "contains" && r.operator !== "not_contains") || !tv || /[\\s\\u3000]/.test(tv)) return false;
    } else if (r.field === "hashtag") {
      var hv = r.value != null ? String(r.value) : "";
      if (r.operator !== "equals" || !hv || /^#/.test(hv) || /[\\s\\u3000]/.test(hv)) return false;
    } else if (singleOps[r.field]) {
      if (r.operator !== singleOps[r.field] || seen[r.field]) return false;
      seen[r.field] = true;
      if (selectIds[r.field]) {
        var matchedOpt = $(selectIds[r.field] + " option").filter(function () { return this.value === String(r.value); }).length > 0;
        if (!matchedOpt) return false;
      }
    } else {
      return false;
    }
  }
  return true;
}

// Restore from URL if present
(function () {
  try {
    var q = new URLSearchParams(window.location.search).get("q");
    if (q) {
      var restored = JSON.parse(decodeURIComponent(q));
      isComplexAst = !isSimpleBasicAst(restored);
      if (!isComplexAst) writeBasicFormFromAst(restored);
      renderAll(restored, false);
      return;
    }
  } catch (e) {}
  renderAll({ condition: "AND", rules: [] }, false);
})();`,
  },
  {
    meta: {
      id: "recipe-spreadsheet",
      title: "最重要レシピB：Google Sheets風の売上計画表",
      subtitle:
        "Jspreadsheet CE v5（MIT・キー不要）＋ Chart.js連動 ＋ PapaParse安全CSV ＋ Undo/Redo ＋ localStorage",
      height: 820,
      vendorCss: ["/vendor/jsuites/jsuites.css", "/vendor/jspreadsheet/jspreadsheet.css"],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/jsuites/jsuites.js",
        "/vendor/jspreadsheet/index.js",
        "/vendor/papaparse/papaparse.min.js",
        "/vendor/chartjs/chart.umd.min.js",
      ],
      dependencies: [
        { name: "Jspreadsheet CE", version: "5.0.4", role: "表計算・範囲コピペ・数式・Undo/Redo" },
        { name: "Chart.js", version: "4.6.2", role: "カテゴリ別売上グラフ連動" },
        { name: "PapaParse", version: "5.7.1", role: "安全なCSV往復" },
        { name: "jQuery", version: "3.8.0", role: "ツールバー・保存・フィルタ制御" },
      ],
      isRecipe: true,
    },
    html: `<div class="sp-app">
  <div class="sp-bar">
    <button type="button" id="sp-add-row" class="btn">＋ 行を追加</button>
    <button type="button" id="sp-del-row" class="btn">－ 末尾行を削除</button>
    <button type="button" id="sp-undo" class="btn">↶ Undo</button>
    <button type="button" id="sp-redo" class="btn">↷ Redo</button>
    <button type="button" id="sp-save" class="btn primary">ローカル保存 (JSON)</button>
    <button type="button" id="sp-export-csv" class="btn">CSV出力 (値のみ)</button>
    <label class="btn" style="cursor:pointer;">CSV取込<input id="sp-import-csv" type="file" accept=".csv,text/csv" hidden /></label>
    <button type="button" id="sp-reset" class="btn danger">サンプルへリセット</button>
  </div>

  <div id="sp-msg" class="sp-msg" hidden></div>

  <div class="sp-kpis">
    <div class="kpi"><small>総数量</small><strong id="kpi-qty">0</strong></div>
    <div class="kpi"><small>総売上（数式集計）</small><strong id="kpi-rev">¥0</strong></div>
    <div class="kpi"><small>登録行数</small><strong id="kpi-rows">0</strong></div>
  </div>

  <div style="overflow-x:auto;border:1px solid #e5e7eb;border-radius:8px;margin-bottom:14px;">
    <div id="spreadsheet"></div>
  </div>

  <div class="sp-chart-card">
    <strong style="font-size:13px;">カテゴリ別売上計画（セル編集にリアルタイム連動・Chart.js）</strong>
    <div style="height:210px;margin-top:8px;"><canvas id="sales-chart"></canvas></div>
  </div>

  <details style="margin-top:10px;font-size:12px;color:#4b5563;">
    <summary>CSV入出力プレビュー（引用符・カンマ・改行・日本語・数式無害化確認用）</summary>
    <textarea id="csv-preview" rows="4" style="width:100%;margin-top:6px;font-family:monospace;font-size:11px;"></textarea>
    <button type="button" id="sp-import-text" class="btn" style="margin-top:4px;">このCSVテキストを取り込む</button>
  </details>
</div>`,
    css: `.sp-app{max-width:1060px;margin:0 auto}
.sp-bar{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}
.btn{padding:6px 11px;border-radius:7px;border:1px solid #d1d5db;background:#fff;color:#111827;font-size:12px;font-weight:600;cursor:pointer}
.btn.primary{background:#0066e6;color:#fff;border-color:#0066e6}
.btn.danger{border-color:#fca5a5;color:#b91c1c}
.sp-msg{padding:7px 10px;border-radius:7px;background:#ecfdf5;color:#065f46;font-size:12px;margin-bottom:10px}
.sp-kpis{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-bottom:12px}
.kpi{padding:10px 12px;border:1px solid #e5e7eb;border-radius:8px;background:#f9fafb}
.kpi small{display:block;font-size:11px;color:#6b7280}
.kpi strong{font-size:18px;color:#111827}
.sp-chart-card{padding:12px;border:1px solid #e5e7eb;border-radius:10px;background:#fff}`,
    js: `var STORE_KEY = "jquery-atlas-sales-sheet-v1";
var INITIAL_DATA = [
  ["SKU-01", "抽出器具", "ドリップケトルPro（架空）", 12, 12800, "=D1*E1", "2026-12-01", "販売中"],
  ["SKU-02", "抽出器具", "電動グラインダー（架空）", 8, 19000, "=D2*E2", "2026-12-05", "販売中"],
  ["SKU-03", "サーバー", "耐熱ガラスサーバー（架空）", 25, 3800, "=D3*E3", "2026-12-10", "予約受付"],
  ["SKU-04", "計測", "タイマー付きスケール（架空）", 15, 6500, "=D4*E4", "2026-12-12", "販売中"],
  ["SKU-05", "消耗品", "無漂白フィルター100枚（架空）", 60, 980, "=D5*E5", "2026-12-15", "準備中"]
];

function cloneData(d) { return JSON.parse(JSON.stringify(d)); }
function loadInitial() {
  try {
    var raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      var parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length) return parsed;
    }
  } catch (e) {}
  return cloneData(INITIAL_DATA);
}

var sheet = null;
var chart = null;

function sanitizeCsvCell(v) {
  var s = String(v == null ? "" : v);
  return /^[=+\\-@\\t\\r]/.test(s) ? "'" + s : s;
}

// Safe recursive-descent formula evaluator (no eval / no new Function)
window.formula = function (expr, vars, _x, _y, obj) {
  var src = String(expr || "").trim();
  var tokens = [];
  var i = 0;
  while (i < src.length) {
    var ch = src[i];
    if (/\\s/.test(ch)) { i++; continue; }
    if (/[0-9.]/.test(ch)) {
      var num = "";
      while (i < src.length && /[0-9.]/.test(src[i])) num += src[i++];
      var n = Number(num);
      if (!Number.isFinite(n)) throw new Error("Invalid number");
      tokens.push({ t: "num", v: n });
      continue;
    }
    if (/[A-Za-z_]/.test(ch)) {
      var id = "";
      while (i < src.length && /[A-Za-z0-9_]/.test(src[i])) id += src[i++];
      tokens.push({ t: "id", v: id.toUpperCase() });
      continue;
    }
    var two = src.slice(i, i + 2);
    if (two === "<=" || two === ">=" || two === "<>" || two === "!=" || two === "==") {
      tokens.push({ t: "cmp", v: two });
      i += 2;
      continue;
    }
    if (ch === "=" || ch === "<" || ch === ">") {
      tokens.push({ t: "cmp", v: ch });
      i++;
      continue;
    }
    if ("+-*/^(),:".indexOf(ch) !== -1) {
      tokens.push({ t: ch, v: ch });
      i++;
      continue;
    }
    throw new Error("Unsupported token: " + ch);
  }
  var pos = 0;
  function peek() { return tokens[pos]; }
  function next() { return tokens[pos++]; }
  function colToNum(col) {
    var n = 0;
    for (var k = 0; k < col.length; k++) n = n * 26 + (col.charCodeAt(k) - 64);
    return n;
  }
  function numToCol(n) {
    var s = "";
    while (n > 0) { var m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
    return s;
  }
  function rawCell(ref) {
    if (vars && Object.prototype.hasOwnProperty.call(vars, ref)) return vars[ref];
    var m = /^([A-Z]+)([0-9]+)$/.exec(ref);
    if (m && obj && typeof obj.getValueFromCoords === "function") {
      return obj.getValueFromCoords(colToNum(m[1]) - 1, Number(m[2]) - 1, true);
    }
    return undefined;
  }
  function cellNumOrNull(ref) {
    var raw = rawCell(ref);
    if (raw === undefined || raw === null) return null;
    if (typeof raw === "number") return Number.isFinite(raw) ? raw : null;
    var s = String(raw).trim();
    if (!s) return null;
    var v = Number(s);
    return Number.isFinite(v) ? v : null;
  }
  function cellVal(ref) {
    var v = cellNumOrNull(ref);
    return v === null ? 0 : v;
  }
  function expandRange(a, b) {
    var m1 = /^([A-Z]+)([0-9]+)$/.exec(a);
    var m2 = /^([A-Z]+)([0-9]+)$/.exec(b);
    if (!m1 || !m2) throw new Error("Invalid range");
    var c1 = colToNum(m1[1]), c2 = colToNum(m2[1]);
    var r1 = Number(m1[2]), r2 = Number(m2[2]);
    var out = [];
    for (var c = Math.min(c1, c2); c <= Math.max(c1, c2); c++) {
      for (var r = Math.min(r1, r2); r <= Math.max(r1, r2); r++) {
        var v = cellNumOrNull(numToCol(c) + r);
        if (v !== null) out.push(v);
      }
    }
    return out;
  }
  function roundHalfAway(val, digits) {
    var d = Math.trunc(Number(digits) || 0);
    var sign = val < 0 ? -1 : 1;
    var abs = Math.abs(val);
    var shifted = Number(Math.round(Number(abs + "e" + d)) + "e" + (-d));
    return sign * (Number.isFinite(shifted) ? shifted : abs);
  }
  function parseComparison() {
    var left = parseAdd();
    while (peek() && peek().t === "cmp") {
      var op = next().v;
      var right = parseAdd();
      if (op === "=" || op === "==") left = left === right ? 1 : 0;
      else if (op === "<>" || op === "!=") left = left !== right ? 1 : 0;
      else if (op === "<") left = left < right ? 1 : 0;
      else if (op === "<=") left = left <= right ? 1 : 0;
      else if (op === ">") left = left > right ? 1 : 0;
      else if (op === ">=") left = left >= right ? 1 : 0;
    }
    return left;
  }
  function parseAdd() {
    var left = parseTerm();
    while (peek() && (peek().t === "+" || peek().t === "-")) {
      var op = next().t;
      var right = parseTerm();
      left = op === "+" ? left + right : left - right;
    }
    return left;
  }
  function parseTerm() {
    var left = parsePower();
    while (peek() && (peek().t === "*" || peek().t === "/")) {
      var op = next().t;
      var right = parsePower();
      if (op === "/") {
        if (right === 0) throw new Error("Division by zero");
        left = left / right;
      } else {
        left = left * right;
      }
    }
    return left;
  }
  function parsePower() {
    var base = parseUnary();
    if (peek() && peek().t === "^") {
      next();
      return Math.pow(base, parsePower());
    }
    return base;
  }
  function parseUnary() {
    if (peek() && peek().t === "+") { next(); return parseUnary(); }
    if (peek() && peek().t === "-") { next(); return -parseUnary(); }
    return parsePrimary();
  }
  function parsePrimary() {
    var tok = peek();
    if (!tok) throw new Error("Unexpected end");
    if (tok.t === "num") { next(); return tok.v; }
    if (tok.t === "(") {
      next();
      var val = parseComparison();
      if (!peek() || peek().t !== ")") throw new Error("Missing )");
      next();
      return val;
    }
    if (tok.t === "id") {
      next();
      if (peek() && peek().t === "(") {
        next();
        var fn = tok.v;
        var args = [];
        if (peek() && peek().t !== ")") {
          while (true) {
            if (peek() && peek().t === "id" && tokens[pos + 1] && tokens[pos + 1].t === ":" && tokens[pos + 2] && tokens[pos + 2].t === "id") {
              var startRef = next().v; next(); var endRef = next().v;
              args = args.concat(expandRange(startRef, endRef));
            } else if (
              (fn === "SUM" || fn === "AVERAGE" || fn === "AVG" || fn === "MIN" || fn === "MAX" || fn === "COUNT") &&
              peek() && peek().t === "id" &&
              (!tokens[pos + 1] || tokens[pos + 1].t === "," || tokens[pos + 1].t === ")")
            ) {
              var singleRef = next().v;
              var singleVal = cellNumOrNull(singleRef);
              if (singleVal !== null) args.push(singleVal);
            } else {
              args.push(parseComparison());
            }
            if (peek() && peek().t === ",") { next(); continue; }
            break;
          }
        }
        if (!peek() || peek().t !== ")") throw new Error("Missing )");
        next();
        if (fn === "IF") return args[0] ? (args[1] != null ? args[1] : 0) : (args[2] != null ? args[2] : 0);
        if (fn === "SUM") return args.reduce(function (a, b) { return a + b; }, 0);
        if (fn === "AVERAGE" || fn === "AVG") return args.length ? args.reduce(function (a, b) { return a + b; }, 0) / args.length : 0;
        if (fn === "MIN") return args.length ? Math.min.apply(null, args) : 0;
        if (fn === "MAX") return args.length ? Math.max.apply(null, args) : 0;
        if (fn === "COUNT") return args.length;
        if (fn === "ABS") return Math.abs(args[0] || 0);
        if (fn === "ROUND") return roundHalfAway(args[0] || 0, args[1] || 0);
        throw new Error("Unsupported function: " + fn);
      }
      if (tok.v === "TRUE") return 1;
      if (tok.v === "FALSE") return 0;
      return cellVal(tok.v);
    }
    throw new Error("Unexpected token");
  }
  var result = parseComparison();
  if (pos !== tokens.length) throw new Error("Trailing tokens");
  return result;
};

function updateStatsAndChart() {
  if (!sheet) return;
  var raw = sheet.getData(false);
  var totalQty = 0, totalRev = 0;
  var byCat = {};
  raw.forEach(function (r, idx) {
    var cat = String(r[1] || "未分類");
    var qty = Number(r[3]) || 0;
    var price = Number(r[4]) || 0;
    var computed = Number(sheet.getValueFromCoords(5, idx, true));
    var amount = Number.isFinite(computed) ? computed : qty * price;
    totalQty += qty;
    totalRev += amount;
    byCat[cat] = (byCat[cat] || 0) + amount;
  });

  $("#kpi-qty").text(totalQty.toLocaleString());
  $("#kpi-rev").text("¥" + Math.round(totalRev).toLocaleString());
  $("#kpi-rows").text(String(raw.length));

  var labels = Object.keys(byCat);
  var values = labels.map(function (k) { return byCat[k]; });
  if (!chart) {
    chart = new Chart(document.getElementById("sales-chart"), {
      type: "bar",
      data: {
        labels: labels,
        datasets: [{ label: "カテゴリ別売上計画 (円)", data: values, backgroundColor: "#0066e6", borderRadius: 6 }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });
  } else {
    chart.data.labels = labels;
    chart.data.datasets[0].data = values;
    chart.update();
  }
}

function mountSheet(data) {
  var container = document.getElementById("spreadsheet");
  if (sheet && typeof jspreadsheet.destroy === "function") {
    jspreadsheet.destroy(container);
    sheet = null;
  }
  container.innerHTML = "";
  var instances = jspreadsheet(container, {
    worksheets: [{
      data: data,
      minDimensions: [8, 5],
      allowInsertColumn: false,
      allowDeleteColumn: false,
      search: true,
      filters: true,
      columns: [
        { type: "text", title: "コード", width: 90 },
        { type: "dropdown", title: "カテゴリ", width: 110, source: ["抽出器具", "サーバー", "計測", "消耗品", "その他"] },
        { type: "text", title: "商品名", width: 210 },
        { type: "numeric", title: "数量", width: 80 },
        { type: "numeric", title: "単価(円)", width: 100 },
        { type: "numeric", title: "小計(数式)", width: 110 },
        { type: "calendar", title: "発売予定日", width: 110, options: { format: "YYYY-MM-DD" } },
        { type: "dropdown", title: "ステータス", width: 100, source: ["販売中", "予約受付", "準備中", "停止"] }
      ]
    }],
    onchange: function () { updateStatsAndChart(); atlasLog("spreadsheet onchange -> recalculated"); },
    oninsertrow: function () { updateStatsAndChart(); atlasLog("row inserted"); },
    ondeleterow: function () { updateStatsAndChart(); atlasLog("row deleted"); },
    onundo: function () { updateStatsAndChart(); atlasLog("undo executed"); },
    onredo: function () { updateStatsAndChart(); atlasLog("redo executed"); }
  });
  sheet = instances[0];
  updateStatsAndChart();
}

mountSheet(loadInitial());

function flash(msg) {
  $("#sp-msg").text(msg).prop("hidden", false);
  atlasLog(msg);
}

$("#sp-add-row").on("click", function () {
  var nextRow = sheet.getData(false).length + 1;
  sheet.insertRow(["SKU-0" + nextRow, "その他", "新規商品（架空）", 1, 1000, "=D" + nextRow + "*E" + nextRow, "2026-12-20", "準備中"]);
  updateStatsAndChart();
});
$("#sp-del-row").on("click", function () {
  var len = sheet.getData(false).length;
  if (len > 1) { sheet.deleteRow(len - 1); updateStatsAndChart(); }
});
$("#sp-undo").on("click", function () { sheet.undo(); updateStatsAndChart(); });
$("#sp-redo").on("click", function () { sheet.redo(); updateStatsAndChart(); });

$("#sp-save").on("click", function () {
  localStorage.setItem(STORE_KEY, JSON.stringify(sheet.getData(false)));
  flash("数式を含めて localStorage へJSON保存しました（再読み込みで復元されます）。");
});

$("#sp-reset").on("click", function () {
  localStorage.removeItem(STORE_KEY);
  mountSheet(cloneData(INITIAL_DATA));
  flash("サンプルデータへリセットしました。");
});

$("#sp-export-csv").on("click", function () {
  var headers = ["コード", "カテゴリ", "商品名", "数量", "単価", "小計(値)", "発売予定日", "ステータス"];
  var raw = sheet.getData(false);
  var valueRows = raw.map(function (r, idx) {
    var computed = sheet.getValueFromCoords(5, idx, true);
    return [
      sanitizeCsvCell(r[0]), sanitizeCsvCell(r[1]), sanitizeCsvCell(r[2]),
      Number(r[3]) || 0, Number(r[4]) || 0, Number(computed) || 0,
      sanitizeCsvCell(r[6]), sanitizeCsvCell(r[7])
    ];
  });
  var csv = Papa.unparse({ fields: headers, data: valueRows }, { newline: "\\n" });
  $("#csv-preview").val(csv);
  var blob = new Blob(["\\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  var a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "sales-plan.csv";
  a.click();
  flash("計算済みの値としてCSVを出力しました（数式・書式はJSON保存を使用）。");
});

function importCsvText(text) {
  var res = Papa.parse(String(text || "").trim(), { skipEmptyLines: true });
  if (!res.data || res.data.length < 2) return;
  var imported = res.data.slice(1).map(function (r, i) {
    var rowNum = i + 1;
    var qty = Number(r[3]) || 0;
    var price = Number(r[4]) || 0;
    var rawSub = r[5] == null ? "" : String(r[5]).trim();
    var parsedSub = Number(rawSub);
    var subtotalCell =
      rawSub === "" || (Number.isFinite(parsedSub) && parsedSub === qty * price)
        ? "=D" + rowNum + "*E" + rowNum
        : Number.isFinite(parsedSub)
          ? parsedSub
          : sanitizeCsvCell(rawSub);
    return [
      sanitizeCsvCell(r[0]), sanitizeCsvCell(r[1] || "その他"), sanitizeCsvCell(r[2]),
      qty, price, subtotalCell,
      sanitizeCsvCell(r[6] || "2026-12-01"), sanitizeCsvCell(r[7] || "準備中")
    ];
  });
  mountSheet(imported);
  flash("CSVを取り込みました（先頭数式文字は安全に無害化済み）。");
}

$("#sp-import-csv").on("change", function (e) {
  var file = e.target.files && e.target.files[0];
  if (!file) return;
  var reader = new FileReader();
  reader.onload = function () { $("#csv-preview").val(reader.result); importCsvText(reader.result); };
  reader.readAsText(file);
});
$("#sp-import-text").on("click", function () { importCsvText($("#csv-preview").val()); });`,
  },
];
