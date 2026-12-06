import type { GlossaryTerm } from "./types";

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  {
    term: "ライトボックス",
    english: "Lightbox",
    category: "画像・メディア",
    definition:
      "サムネイル画像をクリックしたとき、画面全体を暗転して元画像を拡大表示するオーバーレイUI。",
    distinction:
      "汎用モーダル（Modal）とは異なり、画像の前後送り・キャプション・拡大鑑賞に特化している。",
    relatedHref: "/ui-parts/lightbox/",
  },
  {
    term: "カルーセル / スライダー",
    english: "Carousel / Slider",
    category: "表示切替",
    definition: "複数枚の画像やカードを横スライドやフェードで順に切り替えて表示するUI。",
    distinction:
      "数値範囲を入力する Range Slider（範囲スライダー）とは別物。英語でSliderと言うと文脈によって両方を指すので注意。",
    relatedHref: "/ui-parts/carousel/",
  },
  {
    term: "モーダル / ダイアログ",
    english: "Modal / Dialog",
    category: "確認・入力",
    definition:
      "背景コンテンツの操作を一時的に遮断し、ユーザーの確認や入力を求める前面ウィンドウ。",
    distinction:
      "自動で消える Toast と違い、ユーザーが閉じるまで操作を待つ。HTML標準の <dialog> 要素でも実装できる。",
    relatedHref: "/ui-parts/modal/",
  },
  {
    term: "トースト / スナックバー",
    english: "Toast / Snackbar",
    category: "通知",
    definition:
      "保存完了やエラーなどの非同期フィードバックを画面端に短時間表示し、自動で消える通知UI。",
    distinction:
      "操作を遮らない点が Modal と異なる。重要な警告や入力エラーは Toast だけに頼らない。",
    relatedHref: "/ui-parts/toast/",
  },
  {
    term: "ツールチップ",
    english: "Tooltip",
    category: "補足表示",
    definition: "要素へのホバーやフォーカス時に、短い補足テキストを吹き出し状に表示するUI。",
    distinction:
      "操作可能なリンクや複数行のパネルを含むものは Popover（ポップオーバー）と呼んで区別する。",
    relatedHref: "/ui-parts/tooltip-popover/",
  },
  {
    term: "ポップオーバー",
    english: "Popover",
    category: "補足・ミニ操作",
    definition:
      "クリックやタップを起点に、見出し・説明文・ボタン・フォームなどを含む浮動パネルを表示するUI。",
    distinction: "読み取り専用の短い説明である Tooltip よりも情報量が多く、内部操作を伴う。",
    relatedHref: "/ui-parts/tooltip-popover/",
  },
  {
    term: "検索付きセレクト",
    english: "Searchable Select / Combobox",
    category: "フォーム入力",
    definition:
      "多数の選択肢をキーワード絞り込み・複数タグ選択・非同期取得できるように拡張したセレクトUI。",
    distinction:
      "10件以下なら標準 <select> が軽快。自由入力補完中心の Autocomplete とは主目的がやや異なる。",
    relatedHref: "/ui-parts/select/",
  },
  {
    term: "デートピッカー / 期間ピッカー",
    english: "Datepicker / Date Range Picker",
    category: "日付入力",
    definition:
      "フォーム入力欄に連動してカレンダーから単一日付や開始〜終了期間を選択する入力部品。",
    distinction: "予定イベントを時間軸に配置する Calendar（FullCalendar等）とは役割が異なる。",
    relatedHref: "/ui-parts/datepicker/",
  },
  {
    term: "カレンダー / スケジューラ",
    english: "Calendar / Scheduler",
    category: "予定・予約",
    definition: "月・週・日の時間軸上で予定や予約枠を閲覧・作成・移動できるアプリケーション部品。",
    distinction: "フォームの日付値入力に使う Datepicker とは別カテゴリ。",
    relatedHref: "/ui-parts/calendar/",
  },
  {
    term: "データテーブル",
    english: "Data Table / Data Grid",
    category: "一覧表示",
    definition:
      "ソート・インクリメンタル検索・ページネーション・表示件数切替を備えた高機能一覧テーブル。",
    distinction: "セル編集と数式計算に特化した Spreadsheet（スプレッドシート）とは主用途が異なる。",
    relatedHref: "/ui-parts/datatable/",
  },
  {
    term: "スプレッドシート",
    english: "Spreadsheet",
    category: "表計算",
    definition:
      "行番号・列見出し・範囲選択・複数セルコピペ・数式再計算を備えたブラウザ上の表計算UI。",
    distinction: "閲覧・検索中心の DataTable に対し、連続入力・数式・Undo/Redoが中核。",
    relatedHref: "/ui-parts/spreadsheet/",
  },
  {
    term: "パンくずリスト",
    english: "Breadcrumb",
    category: "ナビゲーション",
    definition: "サイト階層における現在ページの位置を「ホーム > カテゴリ > 詳細」の形で示す導線。",
    distinction:
      "原則として専用JSプラグインは不要。<nav aria-label='パンくず'><ol> とCSSだけで十分に実装できる。",
    relatedHref: "/ui-parts/breadcrumb-tabs-accordion/",
  },
  {
    term: "アコーディオン",
    english: "Accordion",
    category: "ナビゲーション",
    definition: "見出しをクリックすると詳細パネルが縦方向に開閉する折りたたみUI。",
    distinction:
      "標準HTMLの <details><summary> でJSなし実装が可能。タブ（Tabs）は横並びの排他切替という点が異なる。",
    relatedHref: "/ui-parts/breadcrumb-tabs-accordion/",
  },
  {
    term: "Cookie同意バナー",
    english: "Cookie Consent Banner / CMP",
    category: "プライバシー",
    definition:
      "必須以外のCookie（解析・広告等）の利用についてユーザー同意を取得・保存し、機能実行を制御するUI。",
    distinction:
      "Cookieを読み書きする道具（js-cookie）と、同意UI・カテゴリ別制御（CookieConsent）は別物。",
    relatedHref: "/ui-parts/cookie-consent/",
  },
  {
    term: "イベント委譲",
    english: "Event Delegation",
    category: "jQuery基礎",
    definition:
      "動的に追加・再描画される子要素ではなく、安定した親要素でイベントを受け取る手法（$(parent).on('click', '.child', fn)）。",
    distinction: "DataTablesのページ切替後やAjax描画後でもイベントが失われず、メモリ効率も良い。",
    relatedHref: "/getting-started/",
  },
  {
    term: "名前空間付きイベント",
    english: "Namespaced Events",
    category: "jQuery基礎",
    definition:
      "`click.myModal` のようにドット区切りで識別子を付け、`.off('.myModal')` で自分のイベントだけを安全に解除するjQuery機能。",
    distinction: "他プラグインの `click` ハンドラを誤って消さずに破棄処理を書ける。",
    relatedHref: "/getting-started/",
  },
  {
    term: "二重初期化",
    english: "Double Initialization",
    category: "jQuery基礎",
    definition:
      "同じDOM要素にプラグインを2回以上適用してしまい、イベント重複やDOM増殖が起きる定番の不具合。",
    distinction:
      "破棄（destroy）してから再初期化するか、初期化済みフラグ／インスタンス取得APIで確認して防ぐ。",
    relatedHref: "/getting-started/",
  },
];
