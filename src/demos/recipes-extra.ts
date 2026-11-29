import type { DemoBundle } from "./standalone-a";

export const EXTRA_RECIPE_DEMOS: DemoBundle[] = [
  {
    meta: {
      id: "recipe-order-admin",
      title: "実践レシピ：受注・顧客管理画面",
      subtitle:
        "DataTables + Select2 + flatpickr + jQuery Validation + Toastr + 一括操作・localStorage保存",
      height: 660,
      vendorCss: [
        "/vendor/datatables/dataTables.dataTables.min.css",
        "/vendor/select2/select2.min.css",
        "/vendor/flatpickr/flatpickr.min.css",
        "/vendor/toastr/toastr.min.css",
      ],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/datatables/dataTables.min.js",
        "/vendor/datatables/dataTables.dataTables.min.js",
        "/vendor/select2/select2.full.min.js",
        "/vendor/flatpickr/flatpickr.min.js",
        "/vendor/flatpickr/ja.js",
        "/vendor/jquery-validation/jquery.validate.min.js",
        "/vendor/toastr/toastr.min.js",
      ],
      dependencies: [
        { name: "DataTables", version: "3.1.6", role: "一覧・検索・ページング" },
        { name: "Select2", version: "4.2.0", role: "顧客・ステータス選択" },
        { name: "flatpickr", version: "4.6.13", role: "受注日入力" },
        { name: "jQuery Validation", version: "1.22.1", role: "入力検証" },
        { name: "Toastr", version: "2.1.4", role: "操作結果通知" },
      ],
      isRecipe: true,
    },
    html: `<div class="adm">
  <div class="bar">
    <select id="flt-status"><option value="">すべてのステータス</option><option value="確認待ち">確認待ち</option><option value="処理中">処理中</option><option value="発送済">発送済</option></select>
    <button type="button" id="btn-bulk-ship" class="btn">選択行を「発送済」に一括変更</button>
    <button type="button" id="btn-reset-orders" class="btn">初期データへ戻す</button>
    <span id="adm-total" class="kpi">該当合計: ¥0</span>
  </div>

  <form id="order-form" class="oform" novalidate>
    <div><label>顧客名（架空）</label><select name="customer" id="f-cust" style="width:100%"><option value="青空商事株式会社">青空商事株式会社</option><option value="みなと珈琲ロースタリー">みなと珈琲ロースタリー</option><option value="星見デザイン事務所">星見デザイン事務所</option><option value="海辺ホテルズ合同会社">海辺ホテルズ合同会社</option></select></div>
    <div><label>受注日</label><input name="orderDate" id="f-odate" type="text" placeholder="YYYY-MM-DD" /></div>
    <div><label>金額(円)</label><input name="amount" id="f-amt" type="number" min="1" placeholder="50000" /></div>
    <div><label>状態</label><select name="status" id="f-stat"><option value="確認待ち">確認待ち</option><option value="処理中">処理中</option><option value="発送済">発送済</option></select></div>
    <div style="align-self:end;"><button type="submit" class="btn primary">受注を登録</button></div>
  </form>

  <table id="adm-table" class="display" style="width:100%">
    <thead><tr><th>選択</th><th>ID</th><th>顧客名</th><th>受注日</th><th>金額</th><th>状態</th></tr></thead>
    <tbody></tbody>
  </table>
</div>`,
    css: `.bar{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}
.kpi{margin-left:auto;background:#eff6ff;color:#1d4ed8;padding:4px 10px;border-radius:999px;font-weight:700;font-size:12px}
.btn{padding:6px 11px;border-radius:7px;border:1px solid #d1d5db;background:#fff;cursor:pointer;font-size:12px}
.btn.primary{background:#0066e6;color:#fff;border-color:#0066e6}
.oform{display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;padding:10px;border:1px solid #e5e7eb;border-radius:8px;background:#f9fafb;margin-bottom:12px}
.oform label{display:block;font-size:11px;color:#4b5563;margin-bottom:3px}
.oform input,.oform select{width:100%;padding:6px 8px;border:1px solid #d1d5db;border-radius:6px;box-sizing:border-box}
.oform label.error{color:#dc2626;font-size:11px;margin-top:2px}`,
    js: `var KEY = "jquery-atlas-orders-v1";
var SEED = [
  { id: "ORD-201", customer: "青空商事株式会社", orderDate: "2026-11-24", amount: 128000, status: "確認待ち" },
  { id: "ORD-202", customer: "みなと珈琲ロースタリー", orderDate: "2026-11-25", amount: 95000, status: "処理中" },
  { id: "ORD-203", customer: "星見デザイン事務所", orderDate: "2026-11-26", amount: 52000, status: "発送済" },
  { id: "ORD-204", customer: "海辺ホテルズ合同会社", orderDate: "2026-11-27", amount: 240000, status: "確認待ち" }
];
var orders = JSON.parse(localStorage.getItem(KEY) || "null") || JSON.parse(JSON.stringify(SEED));
toastr.options = { escapeHtml: true, positionClass: "toast-top-right", timeOut: 2200 };

$("#f-cust").select2({ width: "100%" });
flatpickr("#f-odate", { locale: "ja", dateFormat: "Y-m-d", defaultDate: "2026-11-29" });

var table = $("#adm-table").DataTable({
  data: orders,
  pageLength: 5,
  language: { search: "検索:", info: "_TOTAL_件中 _START_〜_END_件", zeroRecords: "該当なし" },
  columns: [
    { data: "id", orderable: false, render: function (id) { return '<input type="checkbox" class="row-chk" value="' + id + '" />'; } },
    { data: "id" },
    { data: "customer" },
    { data: "orderDate" },
    { data: "amount", render: function (v) { return "¥" + Number(v).toLocaleString(); } },
    { data: "status" }
  ]
});

function refresh() {
  localStorage.setItem(KEY, JSON.stringify(orders));
  var st = $("#flt-status").val();
  var filtered = st ? orders.filter(function (o) { return o.status === st; }) : orders;
  table.clear().rows.add(filtered).draw();
  var sum = filtered.reduce(function (a, b) { return a + Number(b.amount || 0); }, 0);
  $("#adm-total").text("該当合計: ¥" + sum.toLocaleString());
}
refresh();

$("#flt-status").on("change", refresh);

$("#order-form").validate({
  rules: { orderDate: { required: true }, amount: { required: true, min: 1 } },
  messages: { orderDate: "受注日を入力してください", amount: "1円以上で入力してください" },
  submitHandler: function () {
    var nextId = "ORD-" + (201 + orders.length);
    orders.unshift({
      id: nextId,
      customer: $("#f-cust").val(),
      orderDate: $("#f-odate").val(),
      amount: Number($("#f-amt").val()),
      status: $("#f-stat").val()
    });
    $("#f-amt").val("");
    refresh();
    toastr.success(nextId + " を登録しました");
    atlasLog("order added: " + nextId);
  }
});

$("#btn-bulk-ship").on("click", function () {
  var ids = table.$(".row-chk:checked", { search: "applied" }).map(function () { return $(this).val(); }).get();
  if (!ids.length) { toastr.warning("行を選択してください"); return; }
  orders.forEach(function (o) { if (ids.indexOf(o.id) !== -1) o.status = "発送済"; });
  refresh();
  toastr.info(ids.length + "件を「発送済」へ一括更新しました");
  atlasLog("bulk shipped: " + ids.join(", "));
});

$("#btn-reset-orders").on("click", function () {
  localStorage.removeItem(KEY);
  orders = JSON.parse(JSON.stringify(SEED));
  $("#flt-status").val("");
  refresh();
  toastr.info("初期サンプルへ戻しました");
});`,
  },
  {
    meta: {
      id: "recipe-booking-calendar",
      title: "実践レシピ：会議室・スタジオ予約カレンダー",
      subtitle: "FullCalendar + flatpickr + Select2 + 同一会議室の重複判定 + localStorage",
      height: 680,
      vendorCss: ["/vendor/select2/select2.min.css", "/vendor/flatpickr/flatpickr.min.css"],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/fullcalendar/index.global.min.js",
        "/vendor/select2/select2.full.min.js",
        "/vendor/flatpickr/flatpickr.min.js",
        "/vendor/flatpickr/ja.js",
      ],
      dependencies: [
        { name: "FullCalendar", version: "6.1.17", role: "月/週カレンダー" },
        { name: "flatpickr", version: "4.6.13", role: "日時入力" },
        { name: "Select2", version: "4.2.0", role: "会議室選択" },
      ],
      isRecipe: true,
    },
    html: `<div class="bk-wrap">
  <div class="bk-note">※ブラウザ内ローカル重複判定の学習用実装です（本番の複数ユーザー排他制御はサーバー側で行います）。</div>
  <form id="bk-form" class="bk-form">
    <input id="bk-title" type="text" placeholder="予約件名（例: デザイン定例）" required />
    <select id="bk-room" style="width:160px;"><option value="会議室A">会議室A</option><option value="スタジオB">スタジオB</option></select>
    <input id="bk-date" type="text" placeholder="日付" style="width:120px;" />
    <input id="bk-start" type="time" value="10:00" />
    <input id="bk-end" type="time" value="11:00" />
    <button type="submit" class="btn primary">予約を追加</button>
  </form>
  <div id="bk-err" class="err" hidden role="alert"></div>
  <div id="bk-cal"></div>
</div>`,
    css: `.bk-note{font-size:11px;color:#4b5563;margin-bottom:8px}
.bk-form{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;padding:10px;border:1px solid #e5e7eb;border-radius:8px;background:#f9fafb;align-items:center}
.bk-form input{padding:6px 8px;border:1px solid #d1d5db;border-radius:6px}
.btn.primary{padding:7px 12px;border-radius:7px;border:0;background:#0066e6;color:#fff;font-weight:600;cursor:pointer}
.err{padding:8px 10px;border-radius:7px;background:#fef2f2;color:#b91c1c;font-size:12px;margin-bottom:8px}`,
    js: `var KEY = "jquery-atlas-bookings-v1";
var todayStr = new Date().toISOString().slice(0, 10);
var SEED = [
  { id: "B1", title: "[会議室A] キックオフ", room: "会議室A", start: todayStr + "T10:00:00", end: todayStr + "T11:30:00", color: "#0066e6" },
  { id: "B2", title: "[スタジオB] 商品撮影", room: "スタジオB", start: todayStr + "T13:00:00", end: todayStr + "T15:00:00", color: "#059669" }
];
var bookings = JSON.parse(localStorage.getItem(KEY) || "null") || JSON.parse(JSON.stringify(SEED));

$("#bk-room").select2({ width: "150px", minimumResultsForSearch: Infinity });
flatpickr("#bk-date", { locale: "ja", dateFormat: "Y-m-d", defaultDate: todayStr });

function hasConflict(room, startIso, endIso, excludeId) {
  return bookings.some(function (b) {
    if (b.id === excludeId || b.room !== room) return false;
    return startIso < b.end && b.start < endIso;
  });
}

function handleMoveOrResize(info, actionLabel) {
  var b = bookings.find(function (x) { return x.id === info.event.id; });
  if (!b) return;
  if (info.event.allDay || !info.event.endStr) {
    info.revert();
    $("#bk-err").text("終日枠への移動や終了時刻なしの変更はできません。").prop("hidden", false);
    atlasLog("booking " + actionLabel + " all-day rejected");
    return;
  }
  var s = info.event.startStr.slice(0, 19);
  var e = info.event.endStr.slice(0, 19);
  if (s >= e || hasConflict(b.room, s, e, b.id)) {
    info.revert();
    $("#bk-err").text("同じ会議室で時間帯が重複しているため変更できません。").prop("hidden", false);
    atlasLog("booking " + actionLabel + " conflict reverted");
    return;
  }
  b.start = s; b.end = e;
  localStorage.setItem(KEY, JSON.stringify(bookings));
  $("#bk-err").prop("hidden", true);
  atlasLog("booking " + actionLabel + ": " + b.title);
}

var cal = new FullCalendar.Calendar(document.getElementById("bk-cal"), {
  initialView: "timeGridWeek",
  locale: "ja",
  height: 500,
  editable: true,
  allDaySlot: false,
  headerToolbar: { left: "prev,next today", center: "title", right: "dayGridMonth,timeGridWeek,listWeek" },
  events: bookings,
  eventDrop: function (info) { handleMoveOrResize(info, "moved"); },
  eventResize: function (info) { handleMoveOrResize(info, "resized"); },
  eventClick: function (info) {
    if (confirm(info.event.title + " を削除しますか？")) {
      bookings = bookings.filter(function (x) { return x.id !== info.event.id; });
      localStorage.setItem(KEY, JSON.stringify(bookings));
      info.event.remove();
      atlasLog("booking deleted: " + info.event.id);
    }
  }
});
cal.render();

$("#bk-form").on("submit", function (e) {
  e.preventDefault();
  var title = $("#bk-title").val().trim();
  var room = $("#bk-room").val();
  var d = $("#bk-date").val();
  var s = $("#bk-start").val();
  var en = $("#bk-end").val();
  if (!title || !d || !s || !en || s >= en) {
    $("#bk-err").text("件名・日付・開始＜終了時刻を正しく入力してください。").prop("hidden", false);
    return;
  }
  var startIso = d + "T" + s + ":00";
  var endIso = d + "T" + en + ":00";
  if (hasConflict(room, startIso, endIso, null)) {
    $("#bk-err").text(room + " の該当時間帯にはすでに別の予約があります。").prop("hidden", false);
    atlasLog("booking conflict blocked: " + room);
    return;
  }
  var item = {
    id: "B" + Date.now(),
    title: "[" + room + "] " + title,
    room: room,
    start: startIso,
    end: endIso,
    color: room === "会議室A" ? "#0066e6" : "#059669"
  };
  bookings.push(item);
  localStorage.setItem(KEY, JSON.stringify(bookings));
  cal.addEvent(item);
  $("#bk-title").val("");
  $("#bk-err").prop("hidden", true);
  atlasLog("booking created: " + item.title);
});`,
  },
  {
    meta: {
      id: "recipe-ec-product",
      title: "実践レシピ：EC商品詳細（Slick + Magnific Popup + Select2 + Toastr）",
      subtitle: "メイン画像とサムネイル同期、クローン除外のLightbox拡大、SKU在庫連動とカート通知",
      height: 500,
      vendorCss: [
        "/vendor/slick/slick.css",
        "/vendor/slick/slick-theme.css",
        "/vendor/magnific-popup/magnific-popup.css",
        "/vendor/select2/select2.min.css",
        "/vendor/toastr/toastr.min.css",
      ],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/slick/slick.min.js",
        "/vendor/magnific-popup/jquery.magnific-popup.min.js",
        "/vendor/select2/select2.full.min.js",
        "/vendor/toastr/toastr.min.js",
      ],
      dependencies: [
        { name: "Slick Carousel", version: "1.8.1", role: "メイン＋サムネイル同期" },
        { name: "Magnific Popup", version: "1.2.0", role: "Lightbox拡大" },
        { name: "Select2", version: "4.2.0", role: "SKUバリエーション選択" },
        { name: "Toastr", version: "2.1.4", role: "カート追加通知" },
      ],
      isRecipe: true,
    },
    html: `<div class="ec">
  <div class="ec-left">
    <div id="ec-main" class="ec-main"></div>
    <div id="ec-thumbs" class="ec-thumbs"></div>
  </div>
  <div class="ec-right">
    <span class="tag">架空ECサンプル商品</span>
    <h3 style="margin:6px 0;">Atlas 温度制御ドリップケトル Pro</h3>
    <div id="ec-price" class="price">¥12,800</div>
    <div id="ec-stock" class="stock">在庫あり（残り 6 点）</div>

    <label class="lbl">カラー／容量バリエーション</label>
    <select id="ec-sku" style="width:100%;">
      <option value="bk-600" data-price="12800" data-stock="6">マットブラック / 600ml（在庫6）</option>
      <option value="wh-600" data-price="12800" data-stock="3">セラミックホワイト / 600ml（在庫3）</option>
      <option value="cu-900" data-price="15400" data-stock="0">限定カッパー / 900ml（在庫切れ）</option>
    </select>

    <div class="qty-row">
      <button type="button" id="qty-dec">−</button>
      <input id="qty-val" type="number" value="1" min="1" max="6" />
      <button type="button" id="qty-inc">＋</button>
      <button type="button" id="btn-add-cart" class="add-btn">カートに入れる</button>
    </div>
    <div id="cart-box" class="cart-box">カート: 0点 / 小計 ¥0</div>
  </div>
</div>`,
    css: `.ec{display:grid;grid-template-columns:repeat(auto-fit,minmax(270px,1fr));gap:20px;align-items:start}
.ec-main img{width:100%;height:230px;object-fit:cover;border-radius:10px;cursor:zoom-in}
.ec-thumbs{margin-top:10px}.ec-thumbs img{width:100%;height:60px;object-fit:cover;border-radius:6px;padding:2px;cursor:pointer}
.tag{font-size:11px;background:#eef2ff;color:#3730a3;padding:2px 8px;border-radius:999px;font-weight:600}
.price{font-size:22px;font-weight:700;margin:4px 0}
.stock{font-size:12px;color:#059669;margin-bottom:10px}
.stock.out{color:#dc2626}
.lbl{display:block;font-size:12px;color:#4b5563;margin-bottom:4px}
.qty-row{display:flex;gap:6px;margin-top:12px;align-items:center}
.qty-row button{padding:7px 11px;border:1px solid #d1d5db;border-radius:7px;background:#fff;cursor:pointer}
.qty-row input{width:54px;text-align:center;padding:7px;border:1px solid #d1d5db;border-radius:7px}
.add-btn{flex:1;background:#0066e6 !important;color:#fff !important;border-color:#0066e6 !important;font-weight:700}
.add-btn:disabled{opacity:.45;cursor:not-allowed}
.cart-box{margin-top:12px;padding:10px;border-radius:8px;background:#f9fafb;border:1px solid #e5e7eb;font-size:13px;font-weight:600}`,
    js: `function svgImg(label, c1, c2) {
  var s = '<svg xmlns="http://www.w3.org/2000/svg" width="720" height="460"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + c1 + '"/><stop offset="100%" stop-color="' + c2 + '"/></linearGradient></defs><rect width="720" height="460" fill="url(#g)"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#fff" font-size="32" font-family="sans-serif">' + label + '</text></svg>';
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
}
var photos = [
  { label: "ケトル正面（クリックで拡大）", c1: "#0f172a", c2: "#334155" },
  { label: "細口ノズル断面", c1: "#1e3a8a", c2: "#0284c7" },
  { label: "1℃単位温度パネル", c1: "#065f46", c2: "#10b981" },
  { label: "ベースとコード収納", c1: "#581c87", c2: "#a855f7" }
];
photos.forEach(function (p) {
  var u = svgImg(p.label, p.c1, p.c2);
  $("#ec-main").append($("<div>").append($('<a class="ec-zoom">').attr("href", u).attr("title", p.label).append($("<img>").attr("src", u).attr("alt", p.label))));
  $("#ec-thumbs").append($("<div>").append($("<img>").attr("src", u).attr("alt", p.label)));
});

$("#ec-main").slick({ slidesToShow: 1, arrows: true, asNavFor: "#ec-thumbs", infinite: false });
$("#ec-thumbs").slick({ slidesToShow: 4, asNavFor: "#ec-main", focusOnSelect: true, arrows: false, infinite: false });
$("#ec-main").magnificPopup({ delegate: "a.ec-zoom", type: "image", gallery: { enabled: true } });

toastr.options = { escapeHtml: true, timeOut: 2200, positionClass: "toast-bottom-right" };
$("#ec-sku").select2({ width: "100%", minimumResultsForSearch: Infinity });

var cartQty = 0, cartTotal = 0;
function syncSku() {
  var $opt = $("#ec-sku option:selected");
  var price = Number($opt.data("price"));
  var stock = Number($opt.data("stock"));
  $("#ec-price").text("¥" + price.toLocaleString());
  $("#ec-stock").text(stock > 0 ? "在庫あり（残り " + stock + " 点）" : "現在在庫切れ").toggleClass("out", stock === 0);
  $("#btn-add-cart").prop("disabled", stock === 0);
  $("#qty-val").attr("max", Math.max(stock, 1)).val(1);
}
syncSku();
$("#ec-sku").on("change", syncSku);
$("#qty-dec").on("click", function () { var v = Math.max(1, Number($("#qty-val").val()) - 1); $("#qty-val").val(v); });
$("#qty-inc").on("click", function () { var max = Number($("#qty-val").attr("max")); var v = Math.min(max, Number($("#qty-val").val()) + 1); $("#qty-val").val(v); });

$("#btn-add-cart").on("click", function () {
  var $opt = $("#ec-sku option:selected");
  var price = Number($opt.data("price"));
  var stock = Number($opt.data("stock"));
  var rawQ = Number($("#qty-val").val());
  if (stock <= 0) { toastr.warning("在庫切れのため追加できません"); return; }
  if (!Number.isInteger(rawQ) || rawQ < 1 || rawQ > stock) {
    var clamped = Math.min(stock, Math.max(1, Math.floor(Number.isFinite(rawQ) ? rawQ : 1)));
    $("#qty-val").val(clamped);
    toastr.warning("数量は 1〜" + stock + " の整数で指定してください");
    return;
  }
  cartQty += rawQ;
  cartTotal += price * rawQ;
  $("#cart-box").text("カート: " + cartQty + "点 / 小計 ¥" + cartTotal.toLocaleString());
  toastr.success($opt.text() + " × " + rawQ + " をカートへ追加しました");
  atlasLog("cart add: qty=" + rawQ + " subtotal=" + cartTotal);
});`,
  },
  {
    meta: {
      id: "recipe-cookie-consent",
      title: "実践レシピ：Cookie同意バナーとカテゴリ別機能制御",
      subtitle:
        "vanilla-cookieconsent + js-cookie で同意前・拒否後に任意機能が発火しないことを検証",
      height: 460,
      vendorCss: ["/vendor/cookieconsent/cookieconsent.css"],
      vendorJs: [
        "/vendor/jquery/jquery.min.js",
        "/vendor/js-cookie/js.cookie.min.js",
        "/vendor/cookieconsent/cookieconsent.umd.js",
      ],
      dependencies: [
        { name: "vanilla-cookieconsent", version: "3.3.0", role: "同意バナー・詳細設定・判定" },
        { name: "js-cookie", version: "3.0.8", role: "Cookie読み書き・拒否時削除" },
        { name: "jQuery", version: "3.8.0", role: "ダミー機能テストUI" },
      ],
      isRecipe: true,
    },
    html: `<div class="cc-wrap">
  <div class="cc-status" id="cc-state">同意状態: 読み込み中...</div>
  <div class="cc-btns">
    <button type="button" id="btn-show-prefs" class="btn primary">Cookie設定を再表示</button>
    <button type="button" id="btn-fire-analytics" class="btn">ダミー解析イベント送信テスト</button>
    <button type="button" id="btn-fire-ads" class="btn">ダミー広告リターゲティングテスト</button>
    <button type="button" id="btn-reset-cc" class="btn danger">同意を初期化してバナー再表示</button>
  </div>
  <div class="cc-log-box">
    <strong>機能実行ゲートログ（外部送信は行いません）</strong>
    <ul id="cc-log"></ul>
  </div>
</div>`,
    css: `.cc-status{padding:10px 12px;border-radius:8px;background:#f3f4f6;border:1px solid #d1d5db;font-size:13px;font-weight:600;margin-bottom:10px}
.cc-btns{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px}
.btn{padding:7px 11px;border-radius:7px;border:1px solid #d1d5db;background:#fff;cursor:pointer;font-size:12px;font-weight:600}
.btn.primary{background:#0066e6;color:#fff;border-color:#0066e6}
.btn.danger{border-color:#fca5a5;color:#b91c1c}
.cc-log-box{padding:10px 12px;border:1px solid #e5e7eb;border-radius:8px;background:#fff;font-size:12px}
#cc-log{margin:6px 0 0;padding-left:18px;max-height:170px;overflow-y:auto}`,
    js: `function addLog(msg) {
  $("#cc-log").prepend($("<li>").text("[" + new Date().toLocaleTimeString() + "] " + msg));
  atlasLog(msg);
}

function syncConsentState() {
  var ana = CookieConsent.acceptedCategory("analytics");
  var mkt = CookieConsent.acceptedCategory("marketing");
  if (!ana) Cookies.remove("atlas_demo_analytics");
  if (!mkt) Cookies.remove("atlas_demo_marketing");
  Cookies.set("atlas_demo_necessary", "1", { sameSite: "Lax" });
  $("#cc-state").text(
    "必須: 有効(固定) / 解析(analytics): " + (ana ? "許可" : "ブロック") +
    " / マーケティング(marketing): " + (mkt ? "許可" : "ブロック")
  );
}

CookieConsent.run({
  guiOptions: { consentModal: { layout: "box inline", position: "bottom right" } },
  categories: {
    necessary: { enabled: true, readOnly: true },
    analytics: { enabled: false },
    marketing: { enabled: false }
  },
  language: {
    default: "ja",
    translations: {
      ja: {
        consentModal: {
          title: "Cookieの利用設定（学習用デモ）",
          description: "必須以外の解析・マーケティング機能は同意後にのみ有効化されます。",
          acceptAllBtn: "すべて許可",
          acceptNecessaryBtn: "すべて拒否",
          showPreferencesBtn: "詳細設定"
        },
        preferencesModal: {
          title: "Cookieカテゴリ個別設定",
          acceptAllBtn: "すべて許可",
          acceptNecessaryBtn: "すべて拒否",
          savePreferencesBtn: "この設定を保存",
          sections: [
            { title: "必須Cookie", description: "サイト動作に不可欠な機能です。", linkedCategory: "necessary" },
            { title: "解析Cookie（任意）", description: "ダミー計測イベントの実行を許可します。", linkedCategory: "analytics" },
            { title: "マーケティングCookie（任意）", description: "ダミー広告タグの実行を許可します。", linkedCategory: "marketing" }
          ]
        }
      }
    }
  },
  onConsent: function () { syncConsentState(); addLog("onConsent: 同意状態を反映"); },
  onChange: function () { syncConsentState(); addLog("onChange: カテゴリ設定を更新"); }
});

syncConsentState();

$("#btn-show-prefs").on("click", function () { CookieConsent.showPreferences(); });
$("#btn-fire-analytics").on("click", function () {
  if (!CookieConsent.acceptedCategory("analytics")) {
    addLog("BLOCKED: 解析Cookieが未同意/拒否のためダミー解析を実行しませんでした。");
    return;
  }
  Cookies.set("atlas_demo_analytics", "pageview_1", { sameSite: "Lax" });
  addLog("EXECUTED: 同意済みのためダミー解析イベントを記録（Cookie: atlas_demo_analytics）");
});
$("#btn-fire-ads").on("click", function () {
  if (!CookieConsent.acceptedCategory("marketing")) {
    addLog("BLOCKED: マーケティングCookieが未同意/拒否のためダミー広告を実行しませんでした。");
    return;
  }
  Cookies.set("atlas_demo_marketing", "campaign_demo", { sameSite: "Lax" });
  addLog("EXECUTED: 同意済みのためダミー広告タグを実行（Cookie: atlas_demo_marketing）");
});
$("#btn-reset-cc").on("click", function () {
  CookieConsent.reset(true);
  location.reload();
});`,
  },
];
