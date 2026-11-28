import type { DemoMeta } from "../data/types";

export interface DemoBundle {
  meta: DemoMeta;
  html: string;
  css: string;
  js: string;
}

export const STANDALONE_DEMOS_A: DemoBundle[] = [
  {
    meta: {
      id: "select2-basic",
      title: "Select2: 検索付きセレクト＆標準select比較",
      subtitle: "標準<select>とSelect2の操作性・タグ入力・検索無効化オプションを比較",
      height: 360,
      vendorCss: ["/vendor/select2/select2.min.css"],
      vendorJs: ["/vendor/jquery/jquery.min.js", "/vendor/select2/select2.full.min.js"],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "Select2", version: "4.2.0", role: "検索付きセレクト" },
      ],
      hasNativeComparison: true,
    },
    html: `<div class="grid">
  <div class="box">
    <h4>標準 &lt;select&gt;（プラグインなし）</h4>
    <select id="native-select" style="width:100%;padding:7px;">
      <option value="">都道府県を選択...</option>
      <option value="hokkaido">北海道（札幌営業所）</option>
      <option value="tokyo">東京都（渋谷本社）</option>
      <option value="aichi">愛知県（名古屋支店）</option>
      <option value="osaka">大阪府（梅田支店）</option>
      <option value="fukuoka">福岡県（博多営業所）</option>
    </select>
  </div>
  <div class="box">
    <h4>Select2（検索＋クリア＋タグ複数選択）</h4>
    <label for="s2-single" class="lbl">担当拠点（単一・検索付き）</label>
    <select id="s2-single" style="width:100%;">
      <option value=""></option>
      <option value="hokkaido">北海道（札幌営業所 — 法人営業部）</option>
      <option value="tokyo">東京都（渋谷本社 — エンタープライズ営業・サポート窓口）</option>
      <option value="aichi">愛知県（名古屋支店 — 中部エリア担当）</option>
      <option value="osaka">大阪府（梅田支店 — 関西エリア担当）</option>
      <option value="fukuoka">福岡県（博多営業所 — 九州エリア担当）</option>
    </select>
    <label for="s2-tags" class="lbl" style="margin-top:12px;">案件タグ（複数＋自由追加）</label>
    <select id="s2-tags" multiple style="width:100%;">
      <option value="ec" selected>ECサイト</option>
      <option value="admin">管理画面</option>
      <option value="search">高度検索</option>
      <option value="migration">jQuery移行</option>
    </select>
    <div class="opts">
      <label><input type="checkbox" id="toggle-search" /> 検索欄を無効化（minimumResultsForSearch: Infinity）</label>
    </div>
    <div id="s2-out" class="out">選択値: 未選択 / タグ: ec</div>
  </div>
</div>`,
    css: `.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:14px}
.box{border:1px solid #e5e7eb;border-radius:10px;padding:14px;background:#f9fafb}
.box h4{margin:0 0 10px;font-size:14px}
.lbl{display:block;font-size:12px;color:#4b5563;margin-bottom:4px}
.opts{margin-top:10px;font-size:12px;color:#374151}
.out{margin-top:10px;padding:8px 10px;border-radius:6px;background:#fff;border:1px solid #d1d5db;font-size:12px}`,
    js: `function initSelect2(disableSearch) {
  var $single = $("#s2-single");
  if ($single.hasClass("select2-hidden-accessible")) {
    $single.select2("destroy");
  }
  $single.select2({
    placeholder: "拠点名で検索...",
    allowClear: true,
    width: "100%",
    minimumResultsForSearch: disableSearch ? Infinity : 0
  });
}

initSelect2(false);
$("#s2-tags").select2({
  placeholder: "タグを選択または入力...",
  tags: true,
  width: "100%"
});

function renderOut() {
  var single = $("#s2-single").val() || "未選択";
  var tags = ($("#s2-tags").val() || []).join(", ") || "なし";
  $("#s2-out").text("選択値: " + single + " / タグ: " + tags);
}

$("#s2-single, #s2-tags").on("change.demo", function (e) {
  renderOut();
  atlasLog(e.target.id + " changed -> " + JSON.stringify($(e.target).val()));
});

$("#toggle-search").on("change", function () {
  var disabled = $(this).is(":checked");
  initSelect2(disabled);
  atlasLog("minimumResultsForSearch -> " + (disabled ? "Infinity" : "0"));
});`,
  },
  {
    meta: {
      id: "datatables-basic",
      title: "DataTables: 検索・ソート・ページング・イベント委譲",
      subtitle:
        "架空の法人受注データを日本語UIで検索・ソートし、2ページ目でも動くイベント委譲を確認",
      height: 430,
      vendorCss: ["/vendor/datatables/dataTables.dataTables.min.css"],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/datatables/dataTables.min.js",
        "/vendor/datatables/dataTables.dataTables.min.js",
      ],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "DataTables", version: "3.1.6", role: "データテーブル" },
      ],
    },
    html: `<div class="bar">
  <span>※架空のサンプル受注データです。</span>
  <span id="dt-summary" class="pill">表示中合計: ¥0</span>
</div>
<table id="orders-tbl" class="display" style="width:100%">
  <thead>
    <tr><th>受注ID</th><th>顧客名（架空）</th><th>商品</th><th>金額</th><th>状態</th><th>操作</th></tr>
  </thead>
  <tbody></tbody>
</table>`,
    css: `.bar{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;font-size:12px;color:#4b5563}
.pill{background:#eff6ff;color:#1d4ed8;padding:4px 10px;border-radius:999px;font-weight:600}
.btn-sm{padding:3px 8px;border:1px solid #d1d5db;border-radius:6px;background:#fff;cursor:pointer;font-size:12px}`,
    js: `var rows = [
  ["ORD-101", "青空商事株式会社", "ドリップケトルPro × 10", 128000, "発送済"],
  ["ORD-102", "みなと珈琲ロースタリー", "電動グラインダー × 5", 95000, "処理中"],
  ["ORD-103", "北風カフェ企画", "サーモサーバー × 20", 64000, "確認待ち"],
  ["ORD-104", "星見デザイン事務所", "抽出スケール × 8", 52000, "発送済"],
  ["ORD-105", "緑ヶ丘ベーカリー", "ドリップケトルPro × 4", 51200, "処理中"],
  ["ORD-106", "海辺ホテルズ合同会社", "業務用エスプレッソ備品", 240000, "発送済"],
  ["ORD-107", "山手ワークスペース", "サーモサーバー × 12", 38400, "確認待ち"]
];

var table = $("#orders-tbl").DataTable({
  data: rows,
  pageLength: 4,
  lengthMenu: [4, 7, 10],
  language: {
    search: "絞り込み:",
    lengthMenu: "_MENU_ 件表示",
    info: "_TOTAL_ 件中 _START_〜_END_ 件を表示",
    zeroRecords: "該当する受注がありません",
    paginate: { previous: "前へ", next: "次へ" }
  },
  columns: [
    { title: "受注ID" },
    { title: "顧客名（架空）" },
    { title: "商品" },
    { title: "金額", render: function (d) { return "¥" + Number(d).toLocaleString(); } },
    { title: "状態" },
    {
      title: "操作",
      orderable: false,
      render: function (_d, _t, row) {
        return '<button type="button" class="btn-sm btn-inspect" data-id="' + row[0] + '">詳細ログ</button>';
      }
    }
  ]
});

function updateTotal() {
  var sum = 0;
  table.rows({ search: "applied" }).every(function () {
    sum += Number(this.data()[3]) || 0;
  });
  $("#dt-summary").text("該当合計: ¥" + sum.toLocaleString());
}
table.on("draw.dt", updateTotal);
updateTotal();

// 2ページ目でも動作するイベント委譲
$("#orders-tbl tbody").on("click", ".btn-inspect", function () {
  var id = $(this).data("id");
  atlasLog("行操作クリック（イベント委譲）: " + id);
});`,
  },
  {
    meta: {
      id: "daterangepicker-basic",
      title: "Date Range Picker: 期間範囲選択とプリセット",
      subtitle: "autoUpdateInput: false で未指定状態を保ちつつ、プリセットとクリアを扱う実装",
      height: 350,
      vendorCss: ["/vendor/daterangepicker/daterangepicker.css"],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/moment/moment.min.js",
        "/vendor/daterangepicker/daterangepicker.js",
      ],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "Moment.js", version: "2.30.1", role: "日付計算" },
        { name: "Date Range Picker", version: "4.0.2", role: "期間ピッカー" },
      ],
    },
    html: `<div class="card">
  <label for="drp" class="lbl">集計対象期間（クリックしてカレンダーを開く）</label>
  <input type="text" id="drp" placeholder="未指定（すべての期間）" readonly />
  <div id="drp-result" class="res">現在の条件: 未指定</div>
</div>`,
    css: `.card{max-width:460px;padding:14px;border:1px solid #e5e7eb;border-radius:10px;background:#f9fafb}
.lbl{display:block;font-size:12px;color:#4b5563;margin-bottom:6px}
#drp{width:100%;padding:9px 12px;border:1px solid #d1d5db;border-radius:8px;background:#fff;cursor:pointer}
.res{margin-top:10px;font-size:13px;color:#111827}`,
    js: `$("#drp").daterangepicker({
  autoUpdateInput: false,
  opens: "right",
  locale: {
    format: "YYYY-MM-DD",
    applyLabel: "適用",
    cancelLabel: "クリア",
    customRangeLabel: "カスタム期間",
    daysOfWeek: ["日", "月", "火", "水", "木", "金", "土"],
    monthNames: ["1月","2月","3月","4月","5月","6月","7月","8月","9月","10月","11月","12月"]
  },
  ranges: {
    "過去7日間": [moment().subtract(6, "days"), moment()],
    "過去30日間": [moment().subtract(29, "days"), moment()],
    "今月": [moment().startOf("month"), moment().endOf("month")]
  }
});

$("#drp").on("apply.daterangepicker", function (_ev, picker) {
  var s = picker.startDate.format("YYYY-MM-DD");
  var e = picker.endDate.format("YYYY-MM-DD");
  $(this).val(s + " 〜 " + e);
  $("#drp-result").text("現在の条件: " + s + " 00:00 〜 " + e + " 23:59（終了日包含）");
  atlasLog("apply.daterangepicker: " + s + " .. " + e);
});

$("#drp").on("cancel.daterangepicker", function () {
  $(this).val("");
  $("#drp-result").text("現在の条件: 未指定");
  atlasLog("cancel.daterangepicker: cleared");
});`,
  },
  {
    meta: {
      id: "flatpickr-basic",
      title: "flatpickr: 日本語ロケール・土日無効・範囲モード切替",
      subtitle: "Moment.js不要の軽量ピッカーで単一／範囲モードと曜日制限を比較",
      height: 360,
      vendorCss: ["/vendor/flatpickr/flatpickr.min.css"],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/flatpickr/flatpickr.min.js",
        "/vendor/flatpickr/ja.js",
      ],
      dependencies: [
        { name: "flatpickr", version: "4.6.13", role: "日付・時刻ピッカー" },
        { name: "jQuery", version: "3.8.0", role: "設定UI制御" },
      ],
    },
    html: `<div class="wrap">
  <div class="opts">
    <label><input type="checkbox" id="fp-weekends" checked /> 土日を休業日として無効化</label>
    <label><input type="checkbox" id="fp-range" /> 範囲選択モード（mode: range）</label>
  </div>
  <input id="fp-input" type="text" placeholder="配送希望日を選択..." />
  <div id="fp-out" class="out">選択日: 未選択</div>
</div>`,
    css: `.wrap{max-width:460px;padding:14px;border:1px solid #e5e7eb;border-radius:10px;background:#f9fafb}
.opts{display:flex;flex-wrap:wrap;gap:12px;margin-bottom:10px;font-size:12px}
#fp-input{width:100%;padding:9px 12px;border:1px solid #d1d5db;border-radius:8px;background:#fff}
.out{margin-top:10px;font-size:13px}`,
    js: `var fp = null;
function mountPicker() {
  if (fp) fp.destroy();
  var noWeekends = $("#fp-weekends").is(":checked");
  var isRange = $("#fp-range").is(":checked");
  fp = flatpickr("#fp-input", {
    locale: "ja",
    mode: isRange ? "range" : "single",
    dateFormat: "Y-m-d",
    disable: noWeekends ? [function (date) { return date.getDay() === 0 || date.getDay() === 6; }] : [],
    onChange: function (_dates, dateStr) {
      $("#fp-out").text("選択日: " + (dateStr || "未選択"));
      atlasLog("flatpickr onChange: " + dateStr);
    }
  });
}
mountPicker();
$("#fp-weekends, #fp-range").on("change", function () {
  mountPicker();
  atlasLog("flatpickr re-initialized");
});`,
  },
  {
    meta: {
      id: "slick-carousel",
      title: "Slick Carousel: 停止操作＆reduced-motion配慮付きスライダー",
      subtitle: "自動再生の停止ボタンとスライド番号イベントログを備えたレスポンシブカルーセル",
      height: 300,
      vendorCss: ["/vendor/slick/slick.css", "/vendor/slick/slick-theme.css"],
      vendorJs: ["/vendor/jquery/jquery.min.js", "/vendor/slick/slick.min.js"],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "Slick Carousel", version: "1.8.1", role: "カルーセル" },
      ],
    },
    html: `<div class="ctrl">
  <button type="button" id="btn-play-toggle">自動再生を一時停止</button>
  <span id="slide-pos">スライド: 1 / 4</span>
</div>
<div class="my-slider">
  <div class="slide s1"><strong>01. 業務管理ダッシュボード</strong><span>DataTables + Select2</span></div>
  <div class="slide s2"><strong>02. X風 高度検索フォーム</strong><span>共通AST + QueryBuilder</span></div>
  <div class="slide s3"><strong>03. 売上計画スプレッドシート</strong><span>Jspreadsheet CE + Chart.js</span></div>
  <div class="slide s4"><strong>04. 会議室予約カレンダー</strong><span>FullCalendar + flatpickr</span></div>
</div>`,
    css: `.ctrl{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;font-size:13px}
#btn-play-toggle{padding:6px 12px;border-radius:8px;border:1px solid #d1d5db;background:#fff;cursor:pointer}
.my-slider{margin:0 28px}
.slide{height:150px;border-radius:12px;padding:20px;color:#fff;display:flex !important;flex-direction:column;justify-content:center;gap:6px;margin:0 6px}
.slide strong{font-size:17px}.slide span{font-size:13px;opacity:.9}
.s1{background:linear-gradient(135deg,#1d4ed8,#0ea5e9)}
.s2{background:linear-gradient(135deg,#0f172a,#334155)}
.s3{background:linear-gradient(135deg,#047857,#10b981)}
.s4{background:linear-gradient(135deg,#7c3aed,#ec4899)}
.slick-prev:before,.slick-next:before{color:#111827}`,
    js: `var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var playing = !reduced;
var $slider = $(".my-slider");

$slider.on("afterChange", function (_e, _slick, idx) {
  $("#slide-pos").text("スライド: " + (idx + 1) + " / 4");
  atlasLog("afterChange -> slide #" + (idx + 1));
});

$slider.slick({
  dots: true,
  arrows: true,
  infinite: true,
  speed: reduced ? 0 : 320,
  slidesToShow: 2,
  autoplay: playing,
  autoplaySpeed: 2800,
  responsive: [{ breakpoint: 600, settings: { slidesToShow: 1 } }]
});

function syncBtn() {
  $("#btn-play-toggle").text(playing ? "自動再生を一時停止" : "自動再生を再開");
}
syncBtn();

$("#btn-play-toggle").on("click", function () {
  playing = !playing;
  $slider.slick(playing ? "slickPlay" : "slickPause");
  syncBtn();
  atlasLog("autoplay -> " + (playing ? "play" : "pause"));
});`,
  },
  {
    meta: {
      id: "magnific-popup-basic",
      title: "Magnific Popup: ギャラリー拡大＆キーボード操作",
      subtitle: "クリックで拡大、←/→キーで前後送り、Escで閉じてフォーカス復帰",
      height: 290,
      vendorCss: ["/vendor/magnific-popup/magnific-popup.css"],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/magnific-popup/jquery.magnific-popup.min.js",
      ],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "Magnific Popup", version: "1.2.0", role: "ライトボックス" },
      ],
    },
    html: `<p style="margin:0 0 10px;font-size:12px;color:#4b5563;">サムネイルをクリックすると拡大表示（← / → / Escキー対応）。</p>
<div class="gallery" id="mfp-gallery"></div>`,
    css: `.gallery{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}
.thumb{display:block;border:1px solid #e5e7eb;border-radius:10px;overflow:hidden;text-decoration:none;color:#111827;background:#f9fafb}
.thumb img{display:block;width:100%;height:110px;object-fit:cover}
.thumb span{display:block;padding:6px 8px;font-size:12px;font-weight:600}`,
    js: `function makeSvgDataUri(title, bg1, bg2) {
  var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500">' +
    '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + bg1 + '"/><stop offset="100%" stop-color="' + bg2 + '"/></linearGradient></defs>' +
    '<rect width="800" height="500" fill="url(#g)"/>' +
    '<text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-size="38" font-family="sans-serif">' + title + '</text></svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

var items = [
  { title: "ドリップケトル 正面（架空商品）", c1: "#1e3a8a", c2: "#0284c7" },
  { title: "注ぎ口クローズアップ（架空商品）", c1: "#065f46", c2: "#10b981" },
  { title: "温度表示パネル（架空商品）", c1: "#581c87", c2: "#ec4899" }
];

var $g = $("#mfp-gallery");
items.forEach(function (it) {
  var uri = makeSvgDataUri(it.title, it.c1, it.c2);
  var $a = $('<a class="thumb"></a>').attr("href", uri).attr("title", it.title);
  $a.append($("<img>").attr("src", uri).attr("alt", it.title));
  $a.append($("<span></span>").text(it.title));
  $g.append($a);
});

$g.magnificPopup({
  delegate: "a",
  type: "image",
  gallery: { enabled: true },
  callbacks: {
    open: function () { atlasLog("Magnific Popup opened"); },
    close: function () { atlasLog("Magnific Popup closed"); }
  }
});`,
  },
  {
    meta: {
      id: "toastr-basic",
      title: "Toastr: 通知種別・表示位置・escapeHtml安全設定",
      subtitle: "ユーザー入力を含む通知でもescapeHtml: trueでXSSを防ぎ、位置を切り替える",
      height: 260,
      vendorCss: ["/vendor/toastr/toastr.min.css"],
      vendorJs: ["/vendor/jquery/jquery.min.js", "/vendor/toastr/toastr.min.js"],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "Toastr", version: "2.1.4", role: "トースト通知" },
      ],
    },
    html: `<div class="row">
  <select id="t-pos">
    <option value="toast-top-right">右上（toast-top-right）</option>
    <option value="toast-bottom-right">右下（toast-bottom-right）</option>
    <option value="toast-top-full-width">上部全幅（toast-top-full-width）</option>
  </select>
  <label><input type="checkbox" id="t-bar" checked /> プログレスバー表示</label>
</div>
<div class="row">
  <button type="button" class="b ok" data-kind="success">保存完了 (success)</button>
  <button type="button" class="b info" data-kind="info">情報通知 (info)</button>
  <button type="button" class="b warn" data-kind="warning">注意 (warning)</button>
  <button type="button" class="b err" data-kind="error">エラー (error)</button>
</div>`,
    css: `.row{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:12px}
select{padding:6px 10px;border:1px solid #d1d5db;border-radius:8px}
.b{padding:8px 12px;border:0;border-radius:8px;color:#fff;font-weight:600;cursor:pointer;font-size:13px}
.ok{background:#059669}.info{background:#0284c7}.warn{background:#d97706}.err{background:#dc2626}`,
    js: `var msgs = {
  success: ["受注データを保存しました（<script>はエスケープ表示）", "保存完了"],
  info: ["検索条件をブラウザに記憶しました", "お知らせ"],
  warning: ["在庫が残り3点です", "在庫注意"],
  error: ["通信に失敗しました。再試行してください", "エラー"]
};

$("[data-kind]").on("click", function () {
  var kind = $(this).data("kind");
  toastr.options = {
    escapeHtml: true,
    closeButton: true,
    progressBar: $("#t-bar").is(":checked"),
    positionClass: $("#t-pos").val(),
    timeOut: 3000
  };
  toastr[kind](msgs[kind][0], msgs[kind][1]);
  atlasLog("toastr." + kind + " (" + toastr.options.positionClass + ")");
});`,
  },
  {
    meta: {
      id: "jquery-validation-basic",
      title: "jQuery Validation: 日本語エラー＆開始日≦終了日の相関検証",
      subtitle: "カスタムメソッド（$.validator.addMethod）で日付の前後関係を検証する実務例",
      height: 360,
      vendorCss: [],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/jquery-validation/jquery.validate.min.js",
      ],
      dependencies: [
        { name: "jQuery", version: "3.8.0", role: "コア" },
        { name: "jQuery Validation", version: "1.22.1", role: "フォーム検証" },
      ],
    },
    html: `<form id="sample-form" novalidate>
  <div class="f"><label>案件名（必須）</label><input name="project" type="text" placeholder="例: 秋のECリニューアル" /></div>
  <div class="f"><label>担当者メール（必須）</label><input name="email" type="email" placeholder="tanaka@example.jp" /></div>
  <div class="grid2">
    <div class="f"><label>開始日</label><input name="startDate" id="startDate" type="date" value="2026-12-10" /></div>
    <div class="f"><label>終了日（開始日以降）</label><input name="endDate" id="endDate" type="date" value="2026-12-05" /></div>
  </div>
  <div class="actions">
    <button type="submit" class="primary">検証して登録</button>
    <button type="button" id="btn-reset">エラー解除</button>
  </div>
  <div id="form-ok" class="ok" hidden>すべての検証を通過しました（学習用ローカル送信）。</div>
</form>`,
    css: `form{max-width:480px}
.f{margin-bottom:10px}
.f label{display:block;font-size:12px;color:#374151;margin-bottom:3px}
.f input{width:100%;padding:8px 10px;border:1px solid #d1d5db;border-radius:8px;box-sizing:border-box}
.f label.error{color:#dc2626;font-size:12px;margin-top:4px}
.f input.error{border-color:#dc2626;background:#fef2f2}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.actions{display:flex;gap:8px;margin-top:10px}
button{padding:8px 14px;border-radius:8px;border:1px solid #d1d5db;background:#fff;cursor:pointer}
.primary{background:#0066e6;color:#fff;border-color:#0066e6}
.ok{margin-top:10px;padding:8px 12px;border-radius:8px;background:#ecfdf5;color:#065f46;font-size:13px}`,
    js: `$.validator.addMethod("afterOrEqual", function (value, _el, param) {
  var start = $(param).val();
  if (!start || !value) return true;
  return value >= start;
}, "終了日は開始日以降を指定してください。");

var validator = $("#sample-form").validate({
  rules: {
    project: { required: true, minlength: 2 },
    email: { required: true, email: true },
    startDate: { required: true },
    endDate: { required: true, afterOrEqual: "#startDate" }
  },
  messages: {
    project: { required: "案件名を入力してください。", minlength: "2文字以上で入力してください。" },
    email: { required: "メールアドレスを入力してください。", email: "正しいメール形式で入力してください。" },
    startDate: { required: "開始日を入力してください。" },
    endDate: { required: "終了日を入力してください。" }
  },
  submitHandler: function () {
    $("#form-ok").prop("hidden", false);
    atlasLog("validation passed -> submitHandler executed");
  },
  invalidHandler: function (_e, v) {
    $("#form-ok").prop("hidden", true);
    atlasLog("validation failed: " + v.numberOfInvalids() + " errors");
  }
});

$("#btn-reset").on("click", function () {
  validator.resetForm();
  $("#sample-form .error").removeClass("error");
  $("#form-ok").prop("hidden", true);
  atlasLog("validator.resetForm()");
});`,
  },
  {
    meta: {
      id: "fullcalendar-basic",
      title: "FullCalendar: 月・週・リストビュー切替と予定クリック",
      subtitle: "架空の会議室予約を月/週/リストで閲覧し、ドラッグ移動できるカレンダー",
      height: 520,
      vendorCss: [],
      vendorJs: ["/vendor/jquery/jquery.min.js", "/vendor/fullcalendar/index.global.min.js"],
      dependencies: [
        { name: "FullCalendar", version: "6.1.17", role: "カレンダーUI" },
        { name: "jQuery", version: "3.8.0", role: "選択詳細表示" },
      ],
    },
    html: `<div id="fc-status" class="status">予定をクリックまたはドラッグして移動できます（架空データ）。</div>
<div id="calendar"></div>`,
    css: `.status{margin-bottom:10px;padding:8px 12px;border-radius:8px;background:#eff6ff;color:#1e40af;font-size:13px}`,
    js: `var today = new Date();
var yyyy = today.getFullYear();
var mm = String(today.getMonth() + 1).padStart(2, "0");
var dd = String(today.getDate()).padStart(2, "0");
var base = yyyy + "-" + mm + "-" + dd;

var cal = new FullCalendar.Calendar(document.getElementById("calendar"), {
  initialView: "dayGridMonth",
  locale: "ja",
  height: 440,
  editable: true,
  headerToolbar: {
    left: "prev,next today",
    center: "title",
    right: "dayGridMonth,timeGridWeek,listWeek"
  },
  events: [
    { id: "1", title: "会議室A: 設計レビュー", start: base + "T10:00:00", end: base + "T11:30:00", color: "#0066e6" },
    { id: "2", title: "スタジオB: 商品撮影", start: base + "T14:00:00", end: base + "T16:00:00", color: "#059669" }
  ],
  eventClick: function (info) {
    $("#fc-status").text("選択: " + info.event.title + " (" + info.event.startStr + ")");
    atlasLog("eventClick: " + info.event.title);
  },
  eventDrop: function (info) {
    $("#fc-status").text("移動完了: " + info.event.title + " → " + info.event.startStr);
    atlasLog("eventDrop: " + info.event.title + " -> " + info.event.startStr);
  }
});
cal.render();`,
  },
  {
    meta: {
      id: "modal-comparison",
      title: "Modal比較: HTML標準 <dialog> vs SweetAlert2",
      subtitle: "依存ゼロの標準<dialog>とPromiseベースのSweetAlert2を操作比較",
      height: 250,
      vendorCss: [],
      vendorJs: ["/vendor/jquery/jquery.min.js", "/vendor/sweetalert2/sweetalert2.all.min.js"],
      dependencies: [
        { name: "HTML <dialog>", version: "標準", role: "ネイティブモーダル" },
        { name: "SweetAlert2", version: "11.26.26", role: "Promise確認ダイアログ" },
      ],
      hasNativeComparison: true,
    },
    html: `<div class="btns">
  <button type="button" id="open-native" class="btn">標準 &lt;dialog&gt; を開く</button>
  <button type="button" id="open-swal" class="btn primary">SweetAlert2 削除確認を開く</button>
</div>
<div id="modal-out" class="out">操作結果がここに表示されます。</div>
<dialog id="native-dlg">
  <h3 style="margin:0 0 8px;">標準 &lt;dialog&gt; モーダル</h3>
  <p style="margin:0 0 12px;font-size:13px;">showModal() だけで背景ロック・Esc終了・フォーカス復帰が動作します。</p>
  <form method="dialog" style="display:flex;gap:8px;justify-content:flex-end;">
    <button value="cancel">キャンセル</button>
    <button value="ok" style="background:#0066e6;color:#fff;border:0;padding:6px 12px;border-radius:6px;">確定</button>
  </form>
</dialog>`,
    css: `.btns{display:flex;flex-wrap:wrap;gap:10px;margin-bottom:12px}
.btn{padding:9px 14px;border-radius:8px;border:1px solid #d1d5db;background:#fff;cursor:pointer;font-weight:600}
.btn.primary{background:#dc2626;border-color:#dc2626;color:#fff}
.out{padding:10px 12px;border-radius:8px;background:#f9fafb;border:1px solid #e5e7eb;font-size:13px}
dialog{border:1px solid #d1d5db;border-radius:12px;padding:18px;max-width:380px}
dialog::backdrop{background:rgba(0,0,0,0.45)}`,
    js: `var dlg = document.getElementById("native-dlg");
$("#open-native").on("click", function () {
  dlg.showModal();
  atlasLog("native <dialog>.showModal()");
});
dlg.addEventListener("close", function () {
  $("#modal-out").text("標準 <dialog> 結果: " + (dlg.returnValue || "dismissed"));
  atlasLog("native <dialog> closed: " + dlg.returnValue);
});

$("#open-swal").on("click", async function () {
  var res = await Swal.fire({
    title: "架空データを削除しますか？",
    text: "この操作は取り消せません。",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "削除する",
    cancelButtonText: "キャンセル",
    confirmButtonColor: "#dc2626"
  });
  var label = res.isConfirmed ? "削除を確定" : "キャンセル";
  $("#modal-out").text("SweetAlert2 結果: " + label);
  atlasLog("Swal.fire -> " + label);
});`,
  },
];
