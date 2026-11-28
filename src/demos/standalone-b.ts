import type { DemoBundle } from "./standalone-a";

export const STANDALONE_DEMOS_B: DemoBundle[] = [
  {
    meta: {
      id: "tippy-tooltip",
      title: "Tippy.js: Tooltip（ホバー補足）vs Popover（クリック操作）",
      subtitle: "読み取り専用のTooltipと、内部ボタンを押せるインタラクティブPopoverの違い",
      height: 240,
      vendorCss: [],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/popper/popper.min.js",
        "/vendor/tippy/tippy-bundle.umd.min.js",
      ],
      dependencies: [
        { name: "Popper", version: "2.11.8", role: "位置計算" },
        { name: "Tippy.js", version: "6.3.7", role: "Tooltip / Popover" },
      ],
    },
    html: `<div class="row">
  <button type="button" id="btn-tip" class="btn">ホバー／フォーカスで Tooltip</button>
  <button type="button" id="btn-pop" class="btn primary">クリックで Popover（内部操作可）</button>
</div>
<div id="tip-out" class="out">ボタンにホバーまたはクリックしてください。</div>`,
    css: `.row{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:14px}
.btn{padding:9px 14px;border-radius:8px;border:1px solid #d1d5db;background:#fff;cursor:pointer}
.btn.primary{background:#0066e6;color:#fff;border-color:#0066e6}
.out{padding:10px;border-radius:8px;background:#f9fafb;border:1px solid #e5e7eb;font-size:13px}`,
    js: `tippy("#btn-tip", {
  content: "Tooltipは短い読み取り専用テキストの補足に使います。",
  placement: "top",
  onShow: function () { atlasLog("Tooltip shown"); }
});

var popEl = document.createElement("div");
popEl.innerHTML = '<div style="padding:4px 2px;"><strong>クイック操作（Popover）</strong><p style="margin:4px 0 8px;font-size:12px;">内部に操作ボタンを置けます。</p><button type="button" id="pop-act" style="padding:4px 8px;border-radius:6px;border:0;background:#38bdf8;color:#000;cursor:pointer;">実行する</button></div>';

tippy("#btn-pop", {
  content: popEl,
  interactive: true,
  trigger: "click",
  placement: "bottom",
  onShow: function () { atlasLog("Popover opened"); }
});

$(document).on("click", "#pop-act", function () {
  $("#tip-out").text("Popover内のアクションを実行しました。");
  atlasLog("Popover internal button clicked");
});`,
  },
  {
    meta: {
      id: "jstree-sortable",
      title: "jsTree（階層選択）＋ SortableJS（ドラッグ＆キーボード並べ替え）",
      subtitle: "ツリー検索・親子チェックボックスと、タッチ＆ボタン対応の順序並べ替え",
      height: 360,
      vendorCss: ["/vendor/jstree/themes/default/style.min.css"],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/jstree/jstree.min.js",
        "/vendor/sortablejs/Sortable.min.js",
      ],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "jsTree", version: "3.3.17", role: "階層ツリー" },
        { name: "SortableJS", version: "1.15.7", role: "並べ替えDnD" },
      ],
    },
    html: `<div class="split">
  <div class="panel">
    <h4>jsTree（検索＋親子チェック）</h4>
    <input id="tree-q" type="search" placeholder="ノードを検索（例: デモ）" />
    <div id="tree" style="margin-top:8px;"></div>
    <div id="tree-out" class="out">選択ノード: 0件</div>
  </div>
  <div class="panel">
    <h4>SortableJS（ドラッグ／↑↓ボタンで並べ替え）</h4>
    <ul id="sort-list" class="slist">
      <li data-id="hero"><span class="handle">⠿</span> 1. ヒーローセクション <span class="mv"><button type="button" class="up">↑</button><button type="button" class="dn">↓</button></span></li>
      <li data-id="search"><span class="handle">⠿</span> 2. クイック検索 <span class="mv"><button type="button" class="up">↑</button><button type="button" class="dn">↓</button></span></li>
      <li data-id="recipes"><span class="handle">⠿</span> 3. 実践レシピ一覧 <span class="mv"><button type="button" class="up">↑</button><button type="button" class="dn">↓</button></span></li>
      <li data-id="catalog"><span class="handle">⠿</span> 4. カテゴリ地図 <span class="mv"><button type="button" class="up">↑</button><button type="button" class="dn">↓</button></span></li>
    </ul>
    <div id="sort-out" class="out">順序: hero, search, recipes, catalog</div>
  </div>
</div>`,
    css: `.split{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.panel{border:1px solid #e5e7eb;border-radius:10px;padding:12px;background:#f9fafb}
.panel h4{margin:0 0 8px;font-size:14px}
#tree-q{width:100%;padding:6px 8px;border:1px solid #d1d5db;border-radius:6px;box-sizing:border-box}
.slist{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:6px}
.slist li{display:flex;align-items:center;gap:8px;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;background:#fff;font-size:13px}
.handle{cursor:grab;color:#6b7280;font-weight:700}
.mv{margin-left:auto;display:flex;gap:4px}
.mv button{padding:2px 6px;border:1px solid #d1d5db;border-radius:4px;background:#f9fafb;cursor:pointer}
.out{margin-top:8px;font-size:12px;color:#374151}`,
    js: `$("#tree").jstree({
  plugins: ["checkbox", "search", "wholerow"],
  core: {
    data: [
      { id: "ui", text: "UIパーツ図鑑", state: { opened: true }, children: [
        { id: "ui-select", text: "Select2（動作デモあり）" },
        { id: "ui-modal", text: "Modal / Dialog" }
      ]},
      { id: "recipes", text: "実践レシピ", state: { opened: true }, children: [
        { id: "rec-search", text: "X風高度検索デモ" },
        { id: "rec-sheet", text: "売上計画表デモ" }
      ]}
    ]
  }
}).on("changed.jstree", function (_e, data) {
  $("#tree-out").text("選択ノード(" + data.selected.length + "件): " + data.selected.join(", "));
  atlasLog("jsTree selected: " + data.selected.join(", "));
});

$("#tree-q").on("input", function () {
  $("#tree").jstree(true).search($(this).val());
});

function reportOrder() {
  var ids = $("#sort-list li").map(function () { return $(this).data("id"); }).get();
  $("#sort-out").text("順序: " + ids.join(", "));
  atlasLog("Sortable order: " + ids.join(" -> "));
}

Sortable.create(document.getElementById("sort-list"), {
  animation: 150,
  handle: ".handle",
  onEnd: reportOrder
});

$("#sort-list").on("click", ".up", function () {
  var $li = $(this).closest("li");
  $li.prev().before($li);
  reportOrder();
}).on("click", ".dn", function () {
  var $li = $(this).closest("li");
  $li.next().after($li);
  reportOrder();
});`,
  },
  {
    meta: {
      id: "ion-rangeslider-basic",
      title: "ion.rangeSlider: 価格帯2ハンドル絞り込み",
      subtitle: "最小〜最大価格をドラッグして架空商品をリアルタイム絞り込み",
      height: 310,
      vendorCss: ["/vendor/ion-rangeslider/ion.rangeSlider.min.css"],
      vendorJs: ["/vendor/jquery/jquery.min.js", "/vendor/ion-rangeslider/ion.rangeSlider.min.js"],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "ion.rangeSlider", version: "2.3.1", role: "2ハンドル範囲スライダー" },
      ],
    },
    html: `<div class="box">
  <input type="text" id="price-range" />
  <div id="prod-count" class="cnt">該当商品: 5件</div>
  <ul id="prod-list" class="plist"></ul>
</div>`,
    css: `.box{max-width:520px}
.cnt{margin:10px 0 6px;font-size:13px;font-weight:600}
.plist{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:8px}
.plist li{padding:8px 10px;border:1px solid #e5e7eb;border-radius:8px;background:#f9fafb;font-size:12px;display:flex;justify-content:space-between}`,
    js: `var products = [
  { name: "ペーパーフィルター（架空）", price: 1200 },
  { name: "ガラスサーバー（架空）", price: 3800 },
  { name: "抽出スケール（架空）", price: 6500 },
  { name: "ドリップケトルPro（架空）", price: 12800 },
  { name: "電動グラインダー（架空）", price: 19000 }
];

function render(min, max) {
  var hits = products.filter(function (p) { return p.price >= min && p.price <= max; });
  $("#prod-count").text("該当商品: " + hits.length + "件（¥" + min.toLocaleString() + " 〜 ¥" + max.toLocaleString() + "）");
  var $ul = $("#prod-list").empty();
  hits.forEach(function (p) {
    $ul.append($("<li></li>").append($("<span></span>").text(p.name)).append($("<strong></strong>").text("¥" + p.price.toLocaleString())));
  });
}

$("#price-range").ionRangeSlider({
  type: "double",
  min: 0,
  max: 25000,
  from: 2000,
  to: 15000,
  step: 500,
  prefix: "¥",
  grid: true,
  onChange: function (d) { render(d.from, d.to); },
  onFinish: function (d) { atlasLog("price range: ¥" + d.from + " - ¥" + d.to); }
});
render(2000, 15000);`,
  },
  {
    meta: {
      id: "jquery-effects-mark",
      title: "jQuery Effects + mark.js: 安全な検索語ハイライト＆開閉演出",
      subtitle: "prefers-reduced-motion対応トグルと、HTML構造を壊さないmark.jsハイライト",
      height: 290,
      vendorCss: [],
      vendorJs: ["/vendor/jquery/jquery.min.js", "/vendor/markjs/jquery.mark.min.js"],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "Effects / DOM操作" },
        { name: "mark.js", version: "8.11.1", role: "検索語ハイライト" },
      ],
    },
    html: `<div class="bar">
  <input id="mk-q" type="search" value="jQuery" placeholder="ハイライト語を入力..." />
  <button type="button" id="btn-toggle">解説パネルを開閉</button>
  <label><input type="checkbox" id="chk-reduce" /> 動きを減らす</label>
</div>
<div id="mk-body" class="panel">
  <p><strong>jQuery</strong> のイベント委譲や名前空間イベントを理解すると、Select2やDataTablesなどの既存プラグインを安全に保守できます。また、<strong>mark.js</strong> を使うとHTMLタグを壊さず一致語だけを安全に強調できます。</p>
</div>`,
    css: `.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}
#mk-q{padding:7px 10px;border:1px solid #d1d5db;border-radius:8px}
button{padding:7px 12px;border:1px solid #d1d5db;border-radius:8px;background:#fff;cursor:pointer}
.panel{padding:12px 14px;border:1px solid #e5e7eb;border-radius:10px;background:#f9fafb;font-size:13px}
mark{background:#fde047;padding:0 2px;border-radius:3px}`,
    js: `function runMark() {
  var q = $("#mk-q").val();
  $("#mk-body").unmark({
    done: function () {
      if (q) $("#mk-body").mark(q);
    }
  });
}
runMark();
$("#mk-q").on("input", function () {
  runMark();
  atlasLog("mark.js query: " + $(this).val());
});
$("#btn-toggle").on("click", function () {
  var reduce = $("#chk-reduce").is(":checked") || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  $("#mk-body").stop(true, true).slideToggle(reduce ? 0 : 220);
  atlasLog("slideToggle (duration=" + (reduce ? 0 : 220) + "ms)");
});`,
  },
  {
    meta: {
      id: "nav-patterns",
      title: "プラグイン不要の標準ナビゲーション（パンくず・<details>・ARIAタブ）",
      subtitle: "HTML/CSSと最小JSだけで十分なUIパターンの実例",
      height: 310,
      vendorCss: [],
      vendorJs: [],
      dependencies: [{ name: "HTML/CSS/JS標準", version: "ネイティブ", role: "プラグイン不要" }],
      hasNativeComparison: true,
    },
    html: `<nav aria-label="パンくず" class="bc"><ol><li><a href="#home">ホーム</a></li><li><a href="#ui">UIパーツ</a></li><li aria-current="page">ナビゲーション</li></ol></nav>
<div class="tabs" role="tablist">
  <button role="tab" aria-selected="true" data-t="p1">仕様</button>
  <button role="tab" aria-selected="false" data-t="p2">アクセシビリティ</button>
</div>
<div id="p1" class="tp">パンくずは &lt;nav&gt;&lt;ol&gt; とCSSのみで完結します。</div>
<div id="p2" class="tp" hidden>タブは role="tablist" / aria-selected を更新するだけでキーボード対応できます。</div>
<div style="margin-top:12px;">
  <details name="faq" open><summary>アコーディオンにjQueryは必要？</summary><p>HTML標準の &lt;details name="..."&gt; で排他開閉アコーディオンがJSゼロで動きます。</p></details>
  <details name="faq"><summary>プラグインを検討すべき条件は？</summary><p>多階層メガメニューやURL履歴同期・複雑なアニメーションが必要な場合のみ検討します。</p></details>
</div>`,
    css: `.bc ol{display:flex;gap:6px;list-style:none;margin:0 0 12px;padding:0;font-size:12px}
.bc li+li::before{content:"/";margin-right:6px;color:#9ca3af}
.tabs{display:flex;gap:6px;border-bottom:1px solid #e5e7eb;padding-bottom:6px}
.tabs button{padding:6px 12px;border:1px solid #d1d5db;border-radius:8px;background:#fff;cursor:pointer}
.tabs button[aria-selected="true"]{background:#0066e6;color:#fff;border-color:#0066e6}
.tp{padding:10px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:8px;margin-top:8px;font-size:13px}
details{border:1px solid #e5e7eb;border-radius:8px;padding:8px 12px;margin-bottom:6px;background:#fff;font-size:13px}
summary{cursor:pointer;font-weight:600}`,
    js: `document.querySelectorAll('[role="tab"]').forEach(function (btn) {
  btn.addEventListener("click", function () {
    var target = btn.getAttribute("data-t");
    document.querySelectorAll('[role="tab"]').forEach(function (b) {
      b.setAttribute("aria-selected", b === btn ? "true" : "false");
    });
    document.querySelectorAll(".tp").forEach(function (p) {
      p.hidden = p.id !== target;
    });
    atlasLog("Native ARIA tab -> " + target);
  });
});`,
  },
  {
    meta: {
      id: "framework-bootstrap",
      title: "Bootstrap 5.3（脱jQuery世代）: Modal・Tabs・Accordion",
      subtitle: "隔離iframeでBootstrap 5.3.9のJSコンポーネントをjQueryなしで実行",
      height: 330,
      vendorCss: ["/vendor/bootstrap/bootstrap.min.css"],
      vendorJs: ["/vendor/bootstrap/bootstrap.bundle.min.js"],
      dependencies: [
        { name: "Bootstrap", version: "5.3.9", role: "CSS + Bundle JS（jQuery非依存）" },
      ],
    },
    html: `<div class="d-flex gap-2 mb-3">
  <button type="button" class="btn btn-primary btn-sm" data-bs-toggle="modal" data-bs-target="#bsModal">Bootstrap 5 Modalを開く</button>
</div>
<ul class="nav nav-tabs mb-2" role="tablist">
  <li class="nav-item"><button class="nav-link active" data-bs-toggle="tab" data-bs-target="#t1" type="button">概要</button></li>
  <li class="nav-item"><button class="nav-link" data-bs-toggle="tab" data-bs-target="#t2" type="button">v4との違い</button></li>
</ul>
<div class="tab-content p-3 border border-top-0 rounded-bottom mb-3">
  <div class="tab-pane fade show active" id="t1">Bootstrap 5.3 は <code>bootstrap.bundle.min.js</code> のみで動作し、jQueryは不要です。</div>
  <div class="tab-pane fade" id="t2">v4の <code>data-toggle</code> は v5で <code>data-bs-toggle</code> へ変更されました。</div>
</div>
<div class="modal fade" id="bsModal" tabindex="-1" aria-hidden="true">
  <div class="modal-dialog"><div class="modal-content">
    <div class="modal-header"><h5 class="modal-title">Bootstrap 5 Modal</h5><button type="button" class="btn-close" data-bs-dismiss="modal"></button></div>
    <div class="modal-body">隔離iframe内なのでドキュメント本体のCSSと一切衝突しません。</div>
    <div class="modal-footer"><button type="button" class="btn btn-secondary btn-sm" data-bs-dismiss="modal">閉じる</button></div>
  </div></div>
</div>`,
    css: `body{background:#fff;}`,
    js: `document.getElementById("bsModal").addEventListener("shown.bs.modal", function () {
  atlasLog("Bootstrap 5 shown.bs.modal (no jQuery)");
});`,
  },
  {
    meta: {
      id: "framework-materialize",
      title: "Materialize (Dogfalo 1.0.0): Modal・Tabs・M.toast",
      subtitle: "Dogfalo公式1.0.0（jQuery不要のM.* API）。コミュニティfork(2.4.0)との違いも確認",
      height: 320,
      vendorCss: ["/vendor/materialize/materialize.min.css"],
      vendorJs: ["/vendor/materialize/materialize.min.js"],
      dependencies: [
        { name: "materialize-css (Dogfalo)", version: "1.0.0", role: "Material Design UI" },
      ],
    },
    html: `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:14px;">
  <a class="waves-effect waves-light btn modal-trigger" href="#mat-modal">Materialize Modal</a>
  <button type="button" id="mat-toast-btn" class="waves-effect waves-light btn teal">M.toast 通知</button>
</div>
<ul class="tabs" id="mat-tabs">
  <li class="tab col s6"><a class="active" href="#mt1">Dogfalo 1.0</a></li>
  <li class="tab col s6"><a href="#mt2">コミュニティfork</a></li>
</ul>
<div id="mt1" style="padding:12px 4px;">Dogfalo/materialize 1.0.0 では jQuery 依存が外れ <code>M.Modal.init()</code> で初期化できます。</div>
<div id="mt2" style="padding:12px 4px;">継続開発は <code>@materializecss/materialize</code>（2.4.0）で行われており、パッケージが別です。</div>
<div id="mat-modal" class="modal">
  <div class="modal-content"><h5>Dogfalo Materialize 1.0 Modal</h5><p>隔離iframe内で安全に動作確認できます。</p></div>
  <div class="modal-footer"><a href="#!" class="modal-close waves-effect btn-flat">閉じる</a></div>
</div>`,
    css: `body{background:#fff;}`,
    js: `M.Modal.init(document.querySelectorAll(".modal"), {
  onOpenEnd: function () { atlasLog("Materialize 1.0 modal opened"); }
});
M.Tabs.init(document.querySelectorAll("#mat-tabs"));
document.getElementById("mat-toast-btn").addEventListener("click", function () {
  M.toast({ html: "Materialize 1.0 トースト通知" });
  atlasLog("M.toast triggered");
});`,
  },
  {
    meta: {
      id: "framework-bulma",
      title: "Bulma 1.0.4（純CSSフレームワーク）＋ 少量jQuery連携",
      subtitle: "Bulma自体はJSを含まないため、.is-activeクラスの切替をjQueryで実装する実例",
      height: 310,
      vendorCss: ["/vendor/bulma/bulma.min.css"],
      vendorJs: ["/vendor/jquery/jquery.min.js"],
      dependencies: [
        { name: "Bulma", version: "1.0.4", role: "純CSSフレームワーク（JSなし）" },
        { name: "jQuery", version: "3.8.0", role: ".is-active開閉制御" },
      ],
    },
    html: `<div class="buttons mb-3">
  <button type="button" class="button is-link is-small" id="bulma-open">Bulma Modalを開く</button>
</div>
<div class="tabs is-boxed mb-2" id="bulma-tabs">
  <ul>
    <li class="is-active" data-pane="bp1"><a>Bulmaの特徴</a></li>
    <li data-pane="bp2"><a>jQueryとの分担</a></li>
  </ul>
</div>
<div class="box is-size-7" id="bp1">Bulma 1.0 は純CSSフレームワークであり、jQueryプラグインではありません。</div>
<div class="box is-size-7 is-hidden" id="bp2">jQueryは <code>.toggleClass('is-active')</code> のような最小限の状態切替だけを担当します。</div>
<div class="modal" id="bulma-modal">
  <div class="modal-background"></div>
  <div class="modal-card">
    <header class="modal-card-head"><p class="modal-card-title is-size-6">Bulma Modal</p><button class="delete" aria-label="close"></button></header>
    <section class="modal-card-body is-size-7">Escキー・背景クリック・×ボタンで閉じられます。</section>
  </div>
</div>`,
    css: `body{background:#fff;}`,
    js: `$("#bulma-tabs li").on("click", function () {
  var pane = $(this).data("pane");
  $("#bulma-tabs li").removeClass("is-active");
  $(this).addClass("is-active");
  $("#bp1, #bp2").addClass("is-hidden");
  $("#" + pane).removeClass("is-hidden");
  atlasLog("Bulma tab -> " + pane);
});

$("#bulma-open").on("click", function () {
  $("#bulma-modal").addClass("is-active");
  atlasLog("Bulma modal opened (.is-active)");
});
$("#bulma-modal .modal-background, #bulma-modal .delete").on("click", function () {
  $("#bulma-modal").removeClass("is-active");
});
$(document).on("keydown", function (e) {
  if (e.key === "Escape") $("#bulma-modal").removeClass("is-active");
});`,
  },
  {
    meta: {
      id: "jquery-ui-widgets",
      title: "jQuery UI 1.13: Dialog・Autocomplete・Sortable",
      subtitle: "既存業務システムで頻出するjQuery UIウィジェットの動作と破棄APIを確認",
      height: 330,
      vendorCss: ["/vendor/jquery-ui/jquery-ui.min.css"],
      vendorJs: ["/vendor/jquery/jquery.min.js", "/vendor/jquery-ui/jquery-ui.min.js"],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "jQuery UI", version: "1.13.3", role: "ウィジェット集" },
      ],
    },
    html: `<div class="grid">
  <div>
    <label for="jqui-ac" style="display:block;font-size:12px;margin-bottom:4px;">Autocomplete（例: Select, Data）</label>
    <input id="jqui-ac" style="width:100%;padding:7px;box-sizing:border-box;" placeholder="ライブラリ名を入力..." />
    <button type="button" id="jqui-dlg-btn" style="margin-top:10px;padding:7px 12px;cursor:pointer;">jQuery UI Dialogを開く</button>
  </div>
  <div>
    <div style="font-size:12px;margin-bottom:4px;">Sortable（ドラッグで順序変更）</div>
    <ul id="jqui-sort" class="ul">
      <li class="ui-state-default">項目A：要件定義</li>
      <li class="ui-state-default">項目B：設計・プロトタイプ</li>
      <li class="ui-state-default">項目C：実装・検証</li>
    </ul>
  </div>
</div>
<div id="jqui-dlg" title="jQuery UI Dialog">
  <p>既存システム保守でよく見かけるモーダルウィジェットです。</p>
</div>`,
    css: `.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:14px}
.ul{list-style:none;margin:0;padding:0}
.ul li{padding:7px 10px;margin-bottom:5px;cursor:move;border-radius:6px}`,
    js: `$("#jqui-ac").autocomplete({
  source: ["Select2", "DataTables", "Date Range Picker", "FullCalendar", "Jspreadsheet CE", "Magnific Popup", "Toastr"],
  select: function (_e, ui) { atlasLog("Autocomplete selected: " + ui.item.value); }
});

$("#jqui-dlg").dialog({
  autoOpen: false,
  modal: true,
  buttons: { "閉じる": function () { $(this).dialog("close"); } }
});
$("#jqui-dlg-btn").on("click", function () {
  $("#jqui-dlg").dialog("open");
  atlasLog("jQuery UI dialog opened");
});

$("#jqui-sort").sortable({
  update: function () {
    var order = $("#jqui-sort li").map(function () { return $(this).text(); }).get();
    atlasLog("jQuery UI sortable -> " + order.join(" | "));
  }
});`,
  },
];
