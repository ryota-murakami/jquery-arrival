import type { UiPart } from "./types";

export const UI_PARTS: UiPart[] = [
  {
    id: "select",
    slug: "select",
    name: "検索付きセレクト・タグ選択",
    englishName: "Select / Tag Input",
    aliases: [
      "プルダウン",
      "ドロップダウン",
      "検索付きセレクト",
      "タグ入力",
      "Select2",
      "コンボボックス",
    ],
    summary: "多数の候補からキーワード検索・複数選択・タグ追加ができる選択フォーム部品。",
    whenToUse: "都道府県・言語・担当者・タグなど選択肢が15件以上ある検索フォームや管理画面。",
    nativeSufficientWhen:
      "選択肢が10件以下で単一選択のみの場合。標準 <select> はモバイルOSのネイティブUIがそのまま使え、軽量でアクセシビリティも高い。",
    pluginNeededWhen:
      "選択肢内のインクリメンタル検索、複数タグのチップ表示、AJAXによる非同期候補取得、選択肢内へのカスタムHTML表示が必要なとき。",
    similarPartsDiff:
      "Autocompleteは自由入力の補完が主目的、Select2等の検索付きSelectは定義済み候補からの選択が主目的。",
    representativeLibraries: ["select2", "tom-select", "chosen", "tagify"],
    relatedRecipeIds: ["advanced-search", "order-admin", "booking-calendar", "ec-product"],
    demoId: "select2-basic",
  },
  {
    id: "lightbox",
    slug: "lightbox",
    name: "ライトボックス・画像拡大",
    englishName: "Lightbox / Image Viewer",
    aliases: [
      "画像を拡大",
      "ライトボックス",
      "ギャラリー",
      "拡大表示",
      "Lightbox2",
      "Magnific Popup",
    ],
    summary: "サムネイルをクリックすると画面全体を暗転して高解像度画像を拡大表示するUI。",
    whenToUse: "EC商品写真、不動産・施工事例、写真ギャラリーで細部を確認させたい場面。",
    nativeSufficientWhen:
      "1枚の画像を単純にモーダル表示するだけなら、標準 <dialog> と数行のJSで実装可能。",
    pluginNeededWhen:
      "複数画像の前後送り、キャプション表示、キーボード（←/→/Esc）操作、ピンチズームやスワイプ操作が必要なとき。",
    similarPartsDiff:
      "Modalはフォームや確認文などの汎用ダイアログ、Lightboxは画像・動画メディアの鑑賞に特化したオーバーレイ。",
    representativeLibraries: ["lightbox2", "magnific-popup", "fancybox", "photoswipe"],
    relatedRecipeIds: ["ec-product"],
    demoId: "magnific-popup-basic",
  },
  {
    id: "carousel",
    slug: "carousel",
    name: "カルーセル・スライダー",
    englishName: "Carousel / Slider",
    aliases: ["スライダー", "カルーセル", "スライドショー", "横スクロール", "Slick", "Swiper"],
    summary: "複数の画像・カードを横スライドやフェードで切り替えて見せるUI。",
    whenToUse: "EC商品のメイン画像＋サムネイル同期、特集バナー、関連商品一覧。",
    nativeSufficientWhen:
      "単純な横スクロールカード一覧なら CSS Scroll Snap（scroll-snap-type: x mandatory）だけでJS不要に実装できる。",
    pluginNeededWhen:
      "メイン画像とサムネイルの双方向同期、無限ループ、レスポンシブごとの表示枚数切替、自動再生の停止制御が必要なとき。",
    similarPartsDiff:
      "Lightboxは拡大鑑賞用、Carouselはページ内スペースで複数コンテンツを切り替える表示部品。EC商品詳細では両方を組み合わせる。",
    representativeLibraries: ["slick", "swiper", "splide", "flickity"],
    relatedRecipeIds: ["ec-product"],
    demoId: "slick-carousel",
  },
  {
    id: "modal",
    slug: "modal",
    name: "モーダル・確認ダイアログ",
    englishName: "Modal / Dialog",
    aliases: ["モーダル", "ダイアログ", "ポップアップ", "確認画面", "SweetAlert2"],
    summary: "背景操作を一時ロックし、確認・入力・詳細表示を前面に出すウィンドウ。",
    whenToUse: "削除前の最終確認、高度検索フォームの展開、予約詳細の確認・編集。",
    nativeSufficientWhen:
      "単一の確認や入力モーダルなら HTML標準 <dialog> の showModal() でフォーカストラップ・Esc閉じる・::backdrop まで標準対応。",
    pluginNeededWhen:
      "Promiseベースの非同期確認フロー、アイコン演出、複数ステップの確認、古いブラウザ互換が必要なとき。",
    similarPartsDiff:
      "Modalはユーザーの明示的アクションを必須とする割り込みUI。Toastは操作を遮らず結果を知らせる非割り込み通知。",
    representativeLibraries: ["sweetalert2", "jquery-ui", "bootstrap"],
    relatedRecipeIds: ["advanced-search", "booking-calendar"],
    demoId: "modal-comparison",
  },
  {
    id: "toast",
    slug: "toast",
    name: "トースト・一時通知",
    englishName: "Toast / Snackbar",
    aliases: ["トースト", "通知", "スナックバー", "フラッシュメッセージ", "Toastr"],
    summary: "操作結果（保存完了・カート追加・エラーなど）を画面端に短時間表示して自動消去するUI。",
    whenToUse: "AJAX保存後の完了通知、カートへの商品追加通知、一括操作の結果表示。",
    nativeSufficientWhen:
      "1種類だけの単純通知なら position: fixed と CSS animation + aria-live で数十行で自作可能。",
    pluginNeededWhen:
      "複数通知のスタック表示、プログレスバー、ホバー時の一時停止、重要度別スタイル（success/info/warning/error）を揃えたいとき。",
    similarPartsDiff:
      "Toastは自動で消える軽い通知。読み逃すと困るエラーや確認事項にはModalまたはフォーム直下のインラインアラートを使う。",
    representativeLibraries: ["toastr", "notyf", "fomantic-ui"],
    relatedRecipeIds: ["order-admin", "ec-product"],
    demoId: "toastr-basic",
  },
  {
    id: "tooltip-popover",
    slug: "tooltip-popover",
    name: "ツールチップ・ポップオーバー",
    englishName: "Tooltip / Popover",
    aliases: ["ツールチップ", "ポップオーバー", "吹き出し", "ホバー説明", "Tippy.js"],
    summary: "要素へのホバーやフォーカスに連動して補足情報やミニメニューを浮動表示するUI。",
    whenToUse: "アイコンボタンのラベル補足、入力項目のヘルプ、ステータスバッジの詳細説明。",
    nativeSufficientWhen:
      "単純なテキスト補足だけならHTMLの title 属性や CSS ::after、または Popover API（popover属性）で足りる場合がある。",
    pluginNeededWhen:
      "画面端での自動位置反転（flip）、スクロール追従、リッチHTML表示、遅延表示・タッチ端末対応を安定させたいとき。",
    similarPartsDiff:
      "Tooltipは短い読み取り専用テキスト、Popoverは見出し・リンク・ボタンなど対話要素を含む浮動パネル。",
    representativeLibraries: ["tippy", "floating-ui", "tooltipster"],
    relatedRecipeIds: ["order-admin"],
    demoId: "tippy-tooltip",
  },
  {
    id: "datepicker",
    slug: "datepicker",
    name: "日付・期間ピッカー",
    englishName: "Date / Date Range Picker",
    aliases: ["日付入力", "カレンダー入力", "期間選択", "Datepicker", "flatpickr"],
    summary: "フォーム上で単一日付・時刻・開始〜終了期間をカレンダーから選択させる入力部品。",
    whenToUse: "検索フォームの期間絞り込み、予約日時指定、レポート出力の集計期間。",
    nativeSufficientWhen:
      "単一日付のみでOS標準UIの見た目の差を許容できるなら <input type='date'> が最も軽量。",
    pluginNeededWhen:
      "開始日〜終了日の範囲選択、プリセット（過去7日・今月など）、特定曜日の選択不可、全ブラウザ統一UIが必要なとき。",
    similarPartsDiff:
      "Datepickerはフォーム入力用の日付選択UI、Calendarは予定や予約枠を一覧・配置するスケジュール管理UI。",
    representativeLibraries: ["daterangepicker", "flatpickr", "jquery-ui"],
    relatedRecipeIds: ["advanced-search", "order-admin", "booking-calendar"],
    demoId: "daterangepicker-basic",
  },
  {
    id: "calendar",
    slug: "calendar",
    name: "カレンダー・予約スケジュール",
    englishName: "Calendar / Scheduler",
    aliases: ["カレンダー", "スケジュール", "予約表", "予定表", "FullCalendar"],
    summary: "月・週・日の時間軸上にイベントや予約枠を配置・編集するビュー。",
    whenToUse: "会議室・診療予約、イベント開催スケジュール、プロジェクト予定管理。",
    nativeSufficientWhen: "数件の予定を一覧するだけならHTMLテーブルやリストで十分。",
    pluginNeededWhen:
      "月/週/日ビュー切替、時間枠クリックでの新規予約、ドラッグによる日時変更、終日イベントの跨ぎ描画が必要なとき。",
    similarPartsDiff:
      "Datepickerは1つの日付・期間を入力する部品、Calendarは複数の予定イベントを時間軸上で管理するアプリ部品。",
    representativeLibraries: ["fullcalendar", "toast-ui-calendar"],
    relatedRecipeIds: ["booking-calendar"],
    demoId: "fullcalendar-basic",
  },
  {
    id: "datatable",
    slug: "datatable",
    name: "データテーブル・一覧グリッド",
    englishName: "Data Table / Grid",
    aliases: ["テーブル", "表", "一覧", "ソート", "ページネーション", "DataTables"],
    summary: "検索・ソート・ページング・件数切替を備えた構造化データ一覧表。",
    whenToUse: "受注一覧、顧客一覧、検索結果テーブル、監査ログ画面。",
    nativeSufficientWhen: "20件程度の静的比較表なら通常の <table> + CSS横スクロールで十分。",
    pluginNeededWhen:
      "複数列ソート、インクリメンタル検索、ページネーション、表示件数変更、CSV出力、行選択が必要なとき。",
    similarPartsDiff:
      "DataTableは閲覧・検索・絞り込み中心の一覧表、Spreadsheetはセル単位の連続編集と数式計算に特化した表計算UI。",
    representativeLibraries: ["datatables", "tabulator", "tablesorter"],
    relatedRecipeIds: ["advanced-search", "order-admin"],
    demoId: "datatables-basic",
  },
  {
    id: "spreadsheet",
    slug: "spreadsheet",
    name: "スプレッドシート・表計算",
    englishName: "Spreadsheet",
    aliases: ["スプレッドシート", "表計算", "Excel風", "Sheets風", "Jspreadsheet"],
    summary: "行番号・列見出し・キーボード移動・範囲コピペ・数式再計算を備えたブラウザ表計算。",
    whenToUse: "売上計画表、見積明細編集、予算入力、一括マスタ更新。",
    nativeSufficientWhen: "数行のフォーム入力なら通常の <input> 配列とイベント計算で十分。",
    pluginNeededWhen:
      "セル範囲選択、複数セルのコピー＆ペースト、SUM等の数式参照、Undo/Redo、行・列の追加削除が必要なとき。",
    similarPartsDiff:
      "DataTableは行単位の閲覧・検索向け、Spreadsheetはセル単位の連続編集・数式連動向け。",
    representativeLibraries: ["jspreadsheet-ce", "handsontable", "paramquery"],
    relatedRecipeIds: ["spreadsheet-app"],
    demoId: "recipe-spreadsheet",
  },
  {
    id: "breadcrumb-tabs-accordion",
    slug: "breadcrumb-tabs-accordion",
    name: "パンくず・タブ・アコーディオン",
    englishName: "Breadcrumb, Tabs & Accordion",
    aliases: [
      "パンくず",
      "パンくずリスト",
      "タブ",
      "アコーディオン",
      "折りたたみ",
      "ナビゲーション",
    ],
    summary: "階層位置の明示（パンくず）、同一領域の切替（タブ）、詳細の開閉（アコーディオン）。",
    whenToUse: "ECカテゴリ階層、FAQ一覧、商品仕様・レビュー切替、ドキュメントナビゲーション。",
    nativeSufficientWhen:
      "パンくずは <nav aria-label='パンくず'><ol> とCSSだけで完結。アコーディオンも <details><summary> でJS不要（name属性で排他開閉も可）。基本タブもWAI-ARIA属性と少量JSで十分。",
    pluginNeededWhen:
      "履歴URL連動、スライドアニメーション、ネストした複雑なタブ・ドロワー、既存UIフレームワークとのデザイン統一が必要なとき。",
    similarPartsDiff:
      "Tabsは並列コンテンツの排他切替、Accordionは縦方向の開閉展開、Breadcrumbは親階層への戻り導線。",
    representativeLibraries: ["bootstrap", "bulma", "materialize-css", "jquery-ui"],
    relatedRecipeIds: ["ec-product"],
    demoId: "nav-patterns",
  },
  {
    id: "cookie-consent",
    slug: "cookie-consent",
    name: "Cookie同意バナー・設定管理",
    englishName: "Cookie Consent Banner",
    aliases: ["Cookie同意", "クッキー", "プライバシー設定", "同意バナー", "CookieConsent"],
    summary:
      "必須／解析／マーケティング等のカテゴリ別にユーザー同意を取得し、任意機能の実行を制御するUI。",
    whenToUse: "解析タグや広告・外部埋め込みをユーザー同意に応じて出し分けるWebサイト。",
    nativeSufficientWhen:
      "機能Cookieのみ（同意対象外の必須Cookie）なら同意バナー自体が不要なケースが多い。",
    pluginNeededWhen:
      "カテゴリ別の同意保存、拒否・個別設定・フッターからの再設定モーダル、同意変更イベントに応じたスクリプト制御が必要なとき。",
    similarPartsDiff:
      "js-cookieはCookie文字列を読み書きする道具。CookieConsentは同意UIとカテゴリ別有効化制御を担う管理仕組み。",
    representativeLibraries: ["vanilla-cookieconsent", "js-cookie", "klaro"],
    relatedRecipeIds: ["cookie-consent"],
    demoId: "recipe-cookie-consent",
  },
  {
    id: "form-validation",
    slug: "form-validation",
    name: "フォーム検証・入力エラー表示",
    englishName: "Form Validation",
    aliases: ["バリデーション", "入力チェック", "エラー表示", "フォーム検証", "jQuery Validation"],
    summary:
      "必須・形式・範囲・相関チェックを行い、項目ごとに分かりやすいエラーメッセージを返す仕組み。",
    whenToUse: "問い合わせ・予約・受注登録・高度検索フォームの不正入力防止。",
    nativeSufficientWhen:
      "required・type='email'・min/max だけで足り、ブラウザ既定の吹き出し表示を許容できるとき。",
    pluginNeededWhen:
      "開始日≦終了日などの相関チェック、日本語メッセージの統一、エラー位置の制御、リアルタイム再検証が必要なとき。",
    similarPartsDiff: "Inputmaskは入力形式のガイド、Validationは送信前後の妥当性判定とエラー通知。",
    representativeLibraries: ["jquery-validation", "parsley"],
    relatedRecipeIds: ["advanced-search", "order-admin", "booking-calendar"],
    demoId: "jquery-validation-basic",
  },
  {
    id: "tree-dnd",
    slug: "tree-dnd",
    name: "ツリー表示・ドラッグ並べ替え",
    englishName: "Tree View & Drag-and-Drop",
    aliases: ["ツリー", "階層", "ドラッグ", "並べ替え", "DnD", "jsTree", "SortableJS"],
    summary: "親子階層の折りたたみツリーや、ドラッグ＆ドロップで順序・グループを入れ替えるUI。",
    whenToUse: "フォルダ・カテゴリツリー、カンバンボード、表示順の直感的な変更。",
    nativeSufficientWhen: "2階層程度の静的メニューならネストした <ul> + <details> で十分。",
    pluginNeededWhen:
      "チェックボックスの親子連動、ツリー内検索、タッチ端末を含む滑らかなドラッグ並べ替えが必要なとき。",
    similarPartsDiff:
      "jsTreeは階層データの閲覧・選択向け、SortableJSはリストやカード間の順序変更向け。",
    representativeLibraries: ["jstree", "sortablejs", "jquery-ui"],
    relatedRecipeIds: [],
    demoId: "jstree-sortable",
  },
  {
    id: "range-slider",
    slug: "range-slider",
    name: "範囲スライダー・数値入力",
    englishName: "Range Slider",
    aliases: ["スライダー", "範囲入力", "価格帯", "レンジ", "ion.rangeSlider"],
    summary: "下限〜上限の数値範囲や目盛りをドラッグで直感的に指定する入力部品。",
    whenToUse: "ECの価格帯フィルタ、宿泊予算指定、面積・スコアの範囲検索。",
    nativeSufficientWhen: "単一値の調整（音量・明るさなど）なら標準 <input type='range'> で十分。",
    pluginNeededWhen:
      "最小・最大の2ハンドル範囲指定、単位付きラベル（¥1,000〜¥50,000）、グリッド目盛りが必要なとき。",
    similarPartsDiff: "Carouselはコンテンツ切替、Range Sliderは数値範囲の入力フォーム部品。",
    representativeLibraries: ["ion-rangeslider", "nouislider"],
    relatedRecipeIds: ["advanced-search"],
    demoId: "ion-rangeslider-basic",
  },
  {
    id: "animation-effects",
    slug: "animation-effects",
    name: "アニメーション・ハイライト演出",
    englishName: "Animation & Highlight",
    aliases: [
      "アニメーション",
      "フェード",
      "スライド開閉",
      "ハイライト",
      "mark.js",
      "jQuery Effects",
    ],
    summary: "要素の開閉・フェード・検索語ハイライトなど、状態変化を視覚的に伝える演出。",
    whenToUse: "検索結果の一致箇所強調、アコーディオン開閉、フィードバック演出。",
    nativeSufficientWhen:
      "ホバーや単純なフェード・移動はCSS transition / @keyframes が最も高パフォーマンス。",
    pluginNeededWhen:
      "検索キーワードのDOM安全なハイライト（mark.js）や、複雑なタイムライン制御（GSAP）が必要なとき。",
    similarPartsDiff:
      "jQuery Effects（slideToggle等）は手軽だが、パフォーマンスと prefers-reduced-motion への配慮を必ず組み合わせる。",
    representativeLibraries: ["jquery", "markjs", "gsap", "animate-css"],
    relatedRecipeIds: ["advanced-search"],
    demoId: "jquery-effects-mark",
  },
];

export function getUiPartBySlug(slug: string): UiPart | undefined {
  return UI_PARTS.find((p) => p.slug === slug || p.id === slug);
}
