import type { ComparisonGuide } from "./types";

export const COMPARISONS: ComparisonGuide[] = [
  {
    id: "modal-vs-toast",
    slug: "modal-vs-toast",
    title: "Modal と Toast の使い分け",
    summary: "ユーザー操作を中断して判断を求めるか、操作を妨げず結果だけ知らせるかの違い。",
    columns: ["観点", "Modal / Dialog", "Toast / Snackbar"],
    rows: [
      {
        label: "操作の中断",
        values: ["中断する（背景操作をロック）", "中断しない（画面端に数秒表示）"],
      },
      {
        label: "主な用途",
        values: ["削除確認、フォーム入力、重要警告", "保存完了、コピー完了、カート追加"],
      },
      {
        label: "見逃しリスク",
        values: ["操作しないと閉じないため低い", "自動消去されるため重要エラーには不向き"],
      },
      {
        label: "代表実装",
        values: ["標準 <dialog> / SweetAlert2 / Bootstrap Modal", "Toastr / Notyf / aria-live通知"],
      },
    ],
    decisionRule: [
      "取り消せない破壊的操作（削除・確定）は必ずModalで確認する",
      "成功フィードバックはToast、フォーム入力エラーは該当入力欄の直下インライン表示にする",
    ],
  },
  {
    id: "tooltip-vs-popover",
    slug: "tooltip-vs-popover",
    title: "Tooltip と Popover の使い分け",
    summary: "短いラベル補足か、操作や複数行を含む浮動パネルかの境界。",
    columns: ["観点", "Tooltip", "Popover"],
    rows: [
      { label: "情報量", values: ["1〜2行の短いテキスト補足", "見出し・説明文・リンク・ボタン等"] },
      {
        label: "トリガー",
        values: ["ホバー / キーボードフォーカス", "クリック（タップ）で開閉が基本"],
      },
      {
        label: "内部操作",
        values: ["原則なし（読み取り専用）", "あり（ボタン・フォーム・リンク可）"],
      },
      {
        label: "モバイル適性",
        values: ["ホバーがないため重要な情報は入れない", "タップ開閉できるためモバイルでも機能"],
      },
    ],
    decisionRule: [
      "画面上で常に知っておくべき必須情報（パスワード条件など）はTooltipに隠さず本文へ出す",
      "位置計算・画面端反転は Tippy.js や Floating UI に任せる",
    ],
  },
  {
    id: "datepicker-vs-calendar",
    slug: "datepicker-vs-calendar",
    title: "Datepicker と Calendar の違い",
    summary: "フォームの日付値入力（Datepicker）と、予定の可視化・配置（Calendar）は別カテゴリ。",
    columns: ["観点", "Datepicker / Date Range Picker", "Calendar / Scheduler"],
    rows: [
      {
        label: "目的",
        values: [
          "日付・時刻・期間をフォーム値として入力",
          "複数の予定・予約を月/週/日で一覧・編集",
        ],
      },
      {
        label: "データ構造",
        values: [
          "単一の日付または開始〜終了の2値",
          "イベント配列（開始・終了・タイトル・リソース）",
        ],
      },
      {
        label: "代表ライブラリ",
        values: [
          "Date Range Picker / flatpickr / <input type='date'>",
          "FullCalendar / TOAST UI Calendar",
        ],
      },
    ],
    decisionRule: [
      "検索の期間フィルタならDate Range Pickerやflatpickr、会議室予約表ならFullCalendarを採用する",
      "予約アプリでは両方を併用する（一覧表示＝FullCalendar、モーダル内入力＝flatpickr）",
    ],
  },
  {
    id: "ui-css-frameworks",
    slug: "ui-css-frameworks",
    title: "Bootstrap 4/5・Materialize・Bulma・jQuery UI・Fomantic UI の比較",
    summary: "jQuery依存の有無・世代差・コミュニティforkを混同せずに選び分ける。",
    columns: ["フレームワーク", "jQuery依存", "特徴・世代注意点", "向く用途"],
    rows: [
      {
        label: "Bootstrap 4.6",
        values: [
          "必須",
          "既存案件に多い旧世代。Popper v1とjQueryが必要",
          "既存Bootstrap 4案件の保守",
        ],
      },
      {
        label: "Bootstrap 5.3",
        values: [
          "不要（非依存）",
          "5.xでjQuery依存を廃止。素のJS APIで動作",
          "管理画面・業務アプリの新規構築",
        ],
      },
      {
        label: "Materialize (Dogfalo 1.0)",
        values: [
          "任意（1.0で非依存化）",
          "0.100系はjQuery必須、1.0.0で不要化。Dogfalo版は2018年以降停止",
          "既存Dogfalo 1.0案件の保守・調査",
        ],
      },
      {
        label: "Materialize fork (@materializecss/materialize 2.x)",
        values: [
          "不要（非依存）",
          "コミュニティ継続版（2.4.0）。npmパッケージ名とURLが別",
          "Material Design系を継続保守したい場合",
        ],
      },
      {
        label: "Bulma 1.0",
        values: [
          "不要（CSS専用）",
          "JSを含まない純CSSフレームワーク。jQueryプラグインではない",
          "軽量CSS基盤＋必要なJSだけ自前/jQueryで組む場合",
        ],
      },
      {
        label: "jQuery UI 1.14",
        values: [
          "必須",
          "jQuery公式系ウィジェット集。歴史的定番で保守継続中",
          "レガシー業務画面の保守・Datepicker/Sortable利用",
        ],
      },
      {
        label: "Fomantic UI 2.9",
        values: [
          "必須",
          "Semantic UIの活発なコミュニティfork。Toast等も内蔵",
          "Semantic UI資産の継続・jQuery統一UI",
        ],
      },
    ],
    decisionRule: [
      "BulmaをjQueryプラグインとして扱わない（開閉JSは別実装）",
      "Materializeは Dogfalo/materialize (1.0.0) と @materializecss/materialize (2.4.0) を明確に区別する",
    ],
  },
  {
    id: "select-libraries",
    slug: "select-libraries",
    title: "Select2・Chosen・Tom Select・標準 <select> の比較",
    summary: "検索付きセレクトをいつ導入し、どの世代を選ぶかの判断基準。",
    columns: ["候補", "jQuery依存", "強み", "採用目安"],
    rows: [
      {
        label: "標準 <select>",
        values: ["不要", "最軽量・モバイルOSネイティブUI・A11y標準", "選択肢10件以下の単純選択"],
      },
      {
        label: "Select2 4.2",
        values: [
          "必須",
          "AJAX検索・タグ・カスタム描画・豊富な実務実績",
          "jQueryベース管理画面の第一候補",
        ],
      },
      {
        label: "Chosen 1.8",
        values: [
          "必須",
          "設定がシンプルで見た目が整いやすい",
          "既存サイト保守（新規は機能面でSelect2/Tom Select優勢）",
        ],
      },
      {
        label: "Tom Select 2.7",
        values: [
          "不要（非依存）",
          "Selectize系譜の軽量モダン実装・TypeScript対応",
          "脱jQuery構成・新規プロジェクトの有力候補",
        ],
      },
    ],
    decisionRule: [
      "選択肢が少ないフォームにSelect2を無条件適用すると、かえってモバイル入力が重くなる",
    ],
  },
  {
    id: "spreadsheet-libraries",
    slug: "spreadsheet-libraries",
    title: "Jspreadsheet CE・Handsontable・ParamQuery の比較（ライセンス重視）",
    summary:
      "スプレッドシートUIは「Community版とPro版」「数式エンジンのライセンス」を分けて確認する。",
    columns: ["候補", "確認済みライセンス", "数式エンジン", "キー不要での再現性"],
    rows: [
      {
        label: "Jspreadsheet CE 5.0",
        values: [
          "MIT（GitHub jspreadsheet/ce）",
          "@jspreadsheet/formula 内蔵",
          "高い（本サイト レシピBで採用）",
        ],
      },
      {
        label: "Handsontable 19.0",
        values: [
          "独自規約（非商用評価／商用有料）",
          "HyperFormula（GPL-3.0または商用）",
          "商用利用・完全OSS用途には契約が必要",
        ],
      },
      {
        label: "ParamQuery 11.3",
        values: ["EULA（商用／無料版の機能差あり）", "エディション依存", "Pro機能は契約が必要"],
      },
    ],
    decisionRule: [
      "追加契約や秘密のライセンスキーなしで読者が再現できる構成を優先する場合、Jspreadsheet CE + PapaParse + Chart.js が最も透明性が高い",
    ],
  },
];
