import type { RecipeSummary } from "./types";

export const RECIPES: RecipeSummary[] = [
  {
    id: "advanced-search",
    slug: "advanced-search",
    title: "X / Twitter風の高度検索",
    subtitle: "共通検索AST・ダークモーダル基本フォーム・jQuery QueryBuilder入れ子条件・URL復元",
    badge: "最重要レシピ",
    summary:
      "単語（AND / 完全一致フレーズ / OR / 除外）・ハッシュタグ・言語・投稿者/メンション・日付範囲・返信/リンク有無・反応数下限を組み合わせ、55件の多言語架空投稿を絞り込む高度検索ミニアプリです。",
    difficulty: "advanced",
    demoId: "recipe-advanced-search",
    librariesUsed: [
      { name: "jQuery", role: "モーダル開閉・イベント委譲・フォーム/URL同期", version: "3.8.0" },
      { name: "Select2", role: "言語・投稿者・ハッシュタグの検索付きセレクト", version: "4.2.0" },
      {
        name: "Date Range Picker",
        role: "開始日〜終了日の期間範囲選択とプリセット",
        version: "4.0.2",
      },
      {
        name: "DataTables",
        role: "検索結果テーブルのソート・ページング・件数表示",
        version: "3.1.6",
      },
      {
        name: "jQuery QueryBuilder",
        role: "応用モードでのAND/OR入れ子条件ビルダー",
        version: "3.0.0",
      },
    ],
    sharedDataDescription:
      "55件の固定架空投稿データ（日本語・英語・韓国語、投稿者、メンション、ハッシュタグ、ISO日付、返信/リンク有無、いいね/リポスト数）と、AND/OR/NOTを表現できる共通の検索条件AST（SearchQueryAST）。",
    eventFlow: [
      "基本フォーム（ダークモーダル）またはQueryBuilder応用画面の入力値を共通 SearchQueryAST へ正規化",
      "ASTから①クエリプレビュー文字列 ②条件チップ一覧 ③投稿配列のフィルタ結果 ④URLクエリ文字列（?q=...）を単一ロジックで生成",
      "条件チップの個別解除・全解除・保存プリセット復元・URL復元すべてがASTを更新し、フォーム・プレビュー・DataTables結果を再同期",
    ],
    pitfalls: [
      "基本フォームと応用画面で別々の検索ロジックを書くと、件数やクエリプレビューが食い違うため必ず共通ASTを経由する",
      "基本フォームで表現できない入れ子OR条件がある場合、基本モーダルへ戻しても条件を勝手に破棄せず応用画面での編集を案内する",
      "終了日の比較で 00:00:00 を使うと当日投稿が漏れるため、UTC/ローカル日付の YYYY-MM-DD 境界を終了日包含で統一する",
    ],
    productionAdditions: [
      "実運用では形態素解析（Kuromoji/MeCab等）や全文検索エンジン（Elasticsearch/OpenSearch/Meilisearch）とサーバー側ページングを併用する",
      "共有URLが長くなる場合はサーバー側で検索条件IDを発行し短縮URL化する",
    ],
    boundaryNote:
      "これはX風の学習用ローカル検索です。実際のX APIへの接続やX本体の検索構文への完全互換・日本語形態素解析は実装していません。単語区切りは空白分割、日本語フレーズ・単語は大小文字を区別しない部分一致として評価します。",
    acceptanceCriteria: [
      "AND・OR・除外・完全一致フレーズ・ハッシュタグ・言語・投稿者・メンション・日付範囲（終了日包含）・返信/リンク・反応数下限の各単体および組み合わせで期待する投稿IDと件数に一致すること",
      "0件結果・開始日>終了日の不正日付・負数入力のエラーが適切に表示されること",
      "保存/復元およびURLクエリからの復元後に、フォーム・クエリプレビュー・条件チップ・結果一覧が一致すること",
      "QueryBuilderの入れ子条件が基本フォームに戻っても失われず、応用画面へ案内されること",
    ],
    tryItTasks: [
      "「すべての単語」に `jQuery`、「含めない単語」に `旧版` を入れて除外件数の変化を確認する",
      "「条件を保存」してリセット後、保存済み条件または「URLコピー」のリンクから同じ結果が復元されるか試す",
      "「応用ビルダー（QueryBuilder）」タブで入れ子ORグループを作り、基本フォーム切替時の保護表示を確認する",
    ],
  },
  {
    id: "spreadsheet-app",
    slug: "spreadsheet-app",
    title: "Google Sheets風の売上計画表",
    subtitle: "Jspreadsheet CE + 数式再計算 + Chart.js連動 + 安全なCSV往復 + Undo/Redo + 永続化",
    badge: "最重要レシピ",
    summary:
      "行番号・列見出し・セル編集・範囲選択・複数セルコピペ・行/列追加削除・数式（=D1*E1, =SUM(...)）・グラフ連動・Undo/Redo・安全なCSV入出力・ローカル保存を備えた表計算ミニアプリです。",
    difficulty: "advanced",
    demoId: "recipe-spreadsheet",
    librariesUsed: [
      {
        name: "Jspreadsheet CE",
        role: "スプレッドシート本体・セル型・範囲選択・コピペ・Undo/Redo・@jspreadsheet/formula数式計算",
        version: "5.0.4",
      },
      {
        name: "Chart.js",
        role: "カテゴリ別売上合計の棒グラフをセル編集にリアルタイム連動",
        version: "4.6.2",
      },
      {
        name: "PapaParse",
        role: "引用符・カンマ・改行・日本語を含む安全なCSVインポート/エクスポート",
        version: "5.7.1",
      },
      {
        name: "jQuery",
        role: "ツールバー操作・フィルタ/ソートUI・localStorage保存/復元・通知連携",
        version: "3.8.0",
      },
    ],
    sharedDataDescription:
      "売上計画表（商品コード・カテゴリ・商品名・数量・単価・小計数式・発売予定日・ステータス）の2次元データ配列。JSON永続化は数式文字列を保持し、CSVは計算済みの値交換専用として分離。",
    eventFlow: [
      "ユーザーがセルを編集・コピペ・行追加/削除・Undo/Redoすると Jspreadsheet CE の onchange / oninsertrow / ondeleterow が発火",
      "@jspreadsheet/formula がセル参照・四則演算・SUMを再計算（eval/new Function不使用）",
      "jQueryイベントハンドラが集計KPI（総数量・総売上・平均単価）と Chart.js 棒グラフを更新し、自動または手動で localStorage へJSON保存",
    ],
    pitfalls: [
      "Handsontable（商用評価規約）やHyperFormula（GPLv3）・ParamQuery（EULA）と異なり、Jspreadsheet CEはMITでライセンスキー不要だが、Pro版専用機能（xlsx直接出力や複数シート高度装飾）は含まれない",
      "CSVインポート時に先頭が =, +, -, @ の文字列をそのまま数式評価するとCSVインジェクションになるため、値として無害化・エスケープして取り込む",
      "行追加・削除後は集計対象行の合計表示とグラフ再集計を同期させる",
    ],
    productionAdditions: [
      "共同編集（CRDT/OT）・ユーザー認証・クラウド同期・権限管理・監査ログはサーバー側基盤が必要",
      "Excel(.xlsx)の書式・数式付き出力が必要なら専用ライブラリ（ExcelJS等）を追加する",
    ],
    boundaryNote:
      "Google Sheetsへの接続、リアルタイム共同編集、認証、クラウド同期は含みません。CSVは値の交換用であり、数式・書式・Undo履歴の保持には「JSONローカル保存」を使用します。",
    acceptanceCriteria: [
      "数量・単価・参照セルを変更すると、小計・合計KPI・Chart.jsグラフが即座に連動すること",
      "Undo / Redo で直前の編集を戻せること",
      "ローカル保存後のリロードでデータと数式が復元され、「サンプルへリセット」で初期状態へ戻せること",
      "引用符・カンマ・改行・日本語を含むCSVの往復で仕様通りの値が一致し、CSV内文字列が自動数式実行されないこと",
      "行・列の追加/削除後も集計・グラフが破綻しないこと",
    ],
    tryItTasks: [
      "任意商品の「数量」や「単価」を書き換え、小計セル・総売上KPI・カテゴリ別グラフが同時に動くことを確認する",
      "Ctrl+Z（またはUndoボタン）で変更を戻し、Ctrl+Y（Redo）で再適用する",
      "「CSV出力」→ 出力テキストを編集して「CSV取込」し、カンマや日本語が崩れないか確認する",
    ],
  },
  {
    id: "order-admin",
    slug: "order-admin",
    title: "受注・顧客管理画面",
    subtitle: "DataTables + Select2 + flatpickr + jQuery Validation + Toastr",
    badge: "実践レシピ",
    summary:
      "複合フィルタ・新規受注の追加と編集・相関バリデーション・集計サマリー・複数選択による一括ステータス変更・localStorage保存を統合した業務管理画面です。",
    difficulty: "intermediate",
    demoId: "recipe-order-admin",
    librariesUsed: [
      { name: "DataTables", role: "受注一覧の検索・ソート・ページング", version: "3.1.6" },
      { name: "Select2", role: "顧客・ステータスの検索付き選択", version: "4.2.0" },
      { name: "flatpickr", role: "受注日の日本語日付ピッカー", version: "4.6.13" },
      { name: "jQuery Validation", role: "金額・必須項目・メール形式の検証", version: "1.22.1" },
      { name: "Toastr", role: "追加・更新・一括操作のフィードバック通知", version: "2.1.4" },
    ],
    sharedDataDescription:
      "架空の法人顧客・受注データ（受注ID、顧客名、担当者、受注日、金額、ステータス）。",
    eventFlow: [
      "上部フィルタ（ステータス・顧客・期間）変更 → DataTablesカスタム検索フィルタを再描画し集計カードを更新",
      "フォーム送信 → jQuery Validation で検証通過後に配列へ追加/更新 → localStorage保存 → DataTables再描画 → Toastr通知",
      "チェックボックス選択 → 一括「発送済みにする」等で複数行を一括更新",
    ],
    pitfalls: [
      "DataTables再描画時に行内ボタンのイベントを直接バインドすると2ページ目で効かなくなるため、テーブル親要素へのイベント委譲（.on('click', '.btn-edit', ...)）を使う",
      "DataTablesカスタム検索関数（$.fn.dataTable.ext.search）は再初期化時に重複登録しないよう管理する",
    ],
    productionAdditions: [
      "楽観ロック（更新日時チェック）、権限制御、サーバー側ページングと監査ログ",
    ],
    boundaryNote: "データはブラウザ内のlocalStorageへ保存される学習用フロントエンド実装です。",
    acceptanceCriteria: [
      "複合フィルタと集計数値が連動すること",
      "入力エラー時にバリデーションメッセージが表示され送信が阻止されること",
      "追加・編集・一括変更が保存されリロード後も維持されること",
    ],
    tryItTasks: [
      "金額に負数や空欄を入れて「登録」を押し、jQuery Validation のエラー表示を確認する",
      "複数行にチェックを入れて「選択行を発送済みに一括変更」を実行する",
    ],
  },
  {
    id: "booking-calendar",
    slug: "booking-calendar",
    title: "会議室・スタジオ予約カレンダー",
    subtitle: "FullCalendar + flatpickr + Select2 + Modal + jQuery Validation",
    badge: "実践レシピ",
    summary:
      "月/週ビューで予約枠を可視化し、新規予約の追加・詳細確認・日時変更・同一会議室の重複判定・localStorage保存を行う予約アプリです。",
    difficulty: "intermediate",
    demoId: "recipe-booking-calendar",
    librariesUsed: [
      {
        name: "FullCalendar",
        role: "月・週カレンダー描画、イベントクリック・ドラッグ移動",
        version: "6.1.17",
      },
      { name: "flatpickr", role: "予約日・開始/終了時刻の入力", version: "4.6.13" },
      { name: "Select2", role: "会議室・備品の選択", version: "4.2.0" },
      {
        name: "jQuery Validation",
        role: "開始時刻 < 終了時刻の相関チェックと必須検証",
        version: "1.22.1",
      },
    ],
    sharedDataDescription:
      "架空の会議室予約リスト（ID、件名、会議室、開始日時、終了日時、予約者）。",
    eventFlow: [
      "カレンダーの日付クリックまたは「新規予約」ボタンでモーダルを開き、Select2とflatpickrを初期化",
      "送信時に同一会議室の時間重複（startA < endB && startB < endA）をチェックし、重複時は警告を表示して登録を防止",
      "ドラッグによる日時移動（eventDrop）でも同じ重複判定関数を呼び、衝突時は info.revert() で元位置へ戻す",
    ],
    pitfalls: [
      "モーダルを開くたびにSelect2やflatpickrを再初期化するとDOMが二重化するため、初回のみ初期化して値だけ更新する",
      "ブラウザ内の重複判定は単一端末のUX補助であり、複数ユーザーが同時操作する本番環境ではサーバー側の排他制御（DBトランザクション/ユニーク制約）が必須",
    ],
    productionAdditions: [
      "サーバー側トランザクションによる排他制御、タイムゾーン正規化（UTC保存）、リマインダー通知",
    ],
    boundaryNote:
      "重複判定と予約保存はブラウザ内（localStorage）のみで完結する学習用実装です。複数ユーザー同時予約の排他保証は本番サーバー側で行う必要があります。",
    acceptanceCriteria: [
      "新規予約がカレンダーへ即時反映され、リロード後も復元されること",
      "同一会議室の重複時間帯を登録・ドラッグ移動した際にブロックされること",
      "予約クリックで詳細モーダルが開き、削除・変更できること",
    ],
    tryItTasks: [
      "既存予約と同じ会議室・重なる時間帯で新規登録を試し、重複エラーが出ることを確認する",
      "週ビュー（timeGridWeek）へ切り替え、予約枠をドラッグして別時間へ移動する",
    ],
  },
  {
    id: "ec-product",
    slug: "ec-product",
    title: "EC商品詳細ページ",
    subtitle: "Slick Carousel + Magnific Popup + Select2 + 数量ステッパー + Toastr",
    badge: "実践レシピ",
    summary:
      "メイン画像とサムネイルの双方向同期、クリックでのLightbox拡大、カラー/サイズ選択による価格・在庫連動、数量調整、カート状態と通知を備えたEC商品詳細UIです。",
    difficulty: "beginner",
    demoId: "recipe-ec-product",
    librariesUsed: [
      {
        name: "Slick Carousel",
        role: "メイン画像とサムネイルの asNavFor 双方向同期",
        version: "1.8.1",
      },
      {
        name: "Magnific Popup",
        role: "メイン画像クリック時のLightbox拡大と前後ギャラリー送り",
        version: "1.2.0",
      },
      {
        name: "Select2",
        role: "カラー・サイズバリエーション選択と在庫バッジ表示",
        version: "4.2.0",
      },
      { name: "Toastr", role: "カート追加・在庫上限エラーの即時通知", version: "2.1.4" },
    ],
    sharedDataDescription:
      "架空のドリップケトル商品（4枚のSVG製品ビジュアル、カラー×サイズ別SKU価格・在庫数、カート配列）。",
    eventFlow: [
      "サムネイルクリックまたはメインスライド操作でSlickの2インスタンスが同期",
      "メイン画像の拡大ボタンでMagnific Popupギャラリーを開き、Esc/矢印キーで操作",
      "バリエーション切替でSKU在庫・価格を更新し、在庫0時はカート追加ボタンを無効化。追加成功時にカートドロワー数値とToastrを更新",
    ],
    pitfalls: [
      "Slickの無限ループ（infinite: true）はクローン要素（.slick-cloned）を生成するため、Magnific Popupのdelegate対象から .slick-cloned を除外しないと画像枚数が重複する",
      "自動再生を使う場合は必ず一時停止ボタンと prefers-reduced-motion への配慮を入れる",
    ],
    productionAdditions: [
      "サーバー側でのリアルタイム在庫引当、決済フロー連携、構造化データ（Schema.org Product）出力",
    ],
    boundaryNote: "商品データ・在庫・カートはすべて架空のローカル状態です。",
    acceptanceCriteria: [
      "メイン画像とサムネイルが同期し、拡大モーダルで前後移動・Esc終了できること",
      "バリエーション変更で価格・在庫表示が切り替わり、在庫切れSKUでは追加できないこと",
      "カート追加で件数・小計・Toastr通知が更新されること",
    ],
    tryItTasks: [
      "サムネイルを切り替えたあと「画像を拡大」でMagnific Popupを開き、キーボードの ← / → / Esc で操作する",
      "在庫切れのバリエーションを選択してボタン状態の変化を確認する",
    ],
  },
  {
    id: "cookie-consent",
    slug: "cookie-consent",
    title: "Cookie同意バナーと機能制御",
    subtitle: "vanilla-cookieconsent + js-cookie + カテゴリ別ダミー機能実行ログ",
    badge: "実践レシピ",
    summary:
      "必須／解析／マーケティングを明確に分離し、同意前・拒否後・個別許可・再設定に応じて実際に任意機能が実行／停止されることをイベントログで確認できる同意管理レシピです。",
    difficulty: "intermediate",
    demoId: "recipe-cookie-consent",
    librariesUsed: [
      {
        name: "vanilla-cookieconsent",
        role: "同意バナー・詳細設定モーダル・カテゴリ別同意コールバック",
        version: "3.3.0",
      },
      {
        name: "js-cookie",
        role: "必須機能Cookieと任意機能Cookieの読み書き・削除",
        version: "3.0.8",
      },
      { name: "jQuery", role: "ダミー解析/広告発火テストUIと実行ログ表示", version: "3.8.0" },
    ],
    sharedDataDescription:
      "同意カテゴリ状態（necessary: 常時ON、analytics: 任意、marketing: 任意）とダミーイベント発火ログ。",
    eventFlow: [
      "初期表示時は analytics / marketing が未同意のため、ダミー計測ボタンを押しても「ブロック済み」と記録され送信・Cookie書込されない",
      "バナーで「すべて拒否」「すべて許可」「詳細設定」を選ぶと onConsent / onChange が発火し、許可されたカテゴリのみ機能が有効化",
      "拒否へ変更した場合は該当カテゴリの学習用Cookieを js-cookie で削除し、いつでも「Cookie設定を再表示」から再設定可能",
    ],
    pitfalls: [
      "バナーのDOMを非表示にするだけでは同意管理にならず、任意スクリプトやCookie書込が同意状態を参照してゲート制御される必要がある",
      "js-cookie（読み書き道具）と CookieConsent（同意UIと制御）の役割を混同しない",
    ],
    productionAdditions: [
      "法域（GDPR/電気通信事業法等）に応じた同意文言・証跡ログ保存・Google Consent Mode v2等との連携",
    ],
    boundaryNote:
      "外部の広告・解析サーバーへは一切送信しません。学習用のダミー計測関数とリアルタイムログで、同意前・拒否後に任意機能が実行されない挙動を可視化しています。",
    acceptanceCriteria: [
      "同意前および拒否後に、解析・マーケティングのダミー機能が実行されないことがログで確認できること",
      "個別設定で解析のみ許可した場合、解析のみ実行されマーケティングはブロックされること",
      "再設定ボタンから設定モーダルを再表示でき、設定がリロード後も保持されること",
    ],
    tryItTasks: [
      "バナーで「すべて拒否」を選んだ状態で「ダミー解析イベント送信」を押し、ブロックされることを確認する",
      "「Cookie設定を再表示」から「解析Cookie」だけONにして保存し、解析のみ許可・マーケティングは引き続きブロックされることを確認する",
    ],
  },
];

export function getRecipeBySlug(slug: string): RecipeSummary | undefined {
  return RECIPES.find((r) => r.slug === slug || r.id === slug);
}
