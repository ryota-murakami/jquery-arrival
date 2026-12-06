export type JQueryRelation = "required" | "optional" | "independent" | "unverified";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export type LicenseCategory =
  | "oss-permissive"
  | "oss-copyleft"
  | "commercial-or-dual"
  | "unverified";

export type EditorialPosition =
  | "historical-standard"
  | "new-adoption-candidate"
  | "legacy-maintenance";

export type DemoVerificationStatus = "passed" | "failed" | "not-tested";

export interface Category {
  id: string;
  slug: string;
  name: string;
  englishName: string;
  shortDesc: string;
  whenNeeded: string;
  typicalChoices: string[];
  selectionCriteria: string[];
}

export interface LibraryDetailGuide {
  oneLiner: string;
  realWorldScenes: string[];
  installAndOrder: string[];
  keyOptions: { name: string; effect: string }[];
  keyEvents: { name: string; when: string }[];
  practicalNotes: string[];
  combinationExample: string;
  lifecycleAndPitfalls: string[];
  accessibilityAndMobile: string[];
  suitableFor: string[];
  notSuitableFor: string[];
  noPluginAlternative: string;
  tryItTasks: string[];
}

export interface LibraryEntry {
  id: string;
  slug: string;
  name: string;
  aliases: string[];
  shortDesc: string;
  category: string;
  useCases: string[];
  difficulty: Difficulty;
  kind:
    | "jquery-plugin"
    | "jquery-optional-lib"
    | "ui-css-framework"
    | "independent-lib"
    | "standard-web-pattern";
  jqueryRelation: JQueryRelation;
  officialUrl: string;
  docsUrl: string;
  repoUrl: string;
  npmPackage: string;
  lineage: string;
  version: string;
  edition: string;
  extraDeps: string[];
  requiredCss: string[];
  license: string;
  licenseCategory: LicenseCategory;
  freeScope: string;
  paidExtensions: string;
  licenseEvidenceUrl: string;
  maintenanceFact: string;
  verifiedDate: string;
  maintenanceEvidenceUrl: string;
  editorialPosition: EditorialPosition;
  adoptionReason?: string;
  demoVerification: {
    jqueryVersion: string;
    browser: string;
    date: string;
    status: DemoVerificationStatus;
  };
  hasDetailGuide: boolean;
  demoId?: string;
  relatedRecipeIds: string[];
  compareWith: string[];
  constraints: string[];
  detailGuide?: LibraryDetailGuide;
}

export interface UiPart {
  id: string;
  slug: string;
  name: string;
  englishName: string;
  aliases: string[];
  summary: string;
  whenToUse: string;
  nativeSufficientWhen: string;
  pluginNeededWhen: string;
  similarPartsDiff: string;
  representativeLibraries: string[];
  relatedRecipeIds: string[];
  demoId?: string;
}

export interface RecipeSummary {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  badge: "最重要レシピ" | "実践レシピ";
  summary: string;
  difficulty: Difficulty;
  demoId: string;
  librariesUsed: { name: string; role: string; version: string }[];
  sharedDataDescription: string;
  eventFlow: string[];
  pitfalls: string[];
  productionAdditions: string[];
  boundaryNote: string;
  acceptanceCriteria: string[];
  tryItTasks: string[];
}

export interface ComparisonGuide {
  id: string;
  slug: string;
  title: string;
  summary: string;
  columns: string[];
  rows: { label: string; values: string[] }[];
  decisionRule: string[];
}

export interface LearningPath {
  id: string;
  title: string;
  audience: string;
  goal: string;
  steps: { title: string; href: string; action: string }[];
}

export interface GlossaryTerm {
  term: string;
  english: string;
  category: string;
  definition: string;
  distinction: string;
  relatedHref?: string;
}

export interface DemoMeta {
  id: string;
  title: string;
  subtitle: string;
  height: number;
  vendorCss: string[];
  vendorJs: string[];
  dependencies: { name: string; version: string; role: string }[];
  hasNativeComparison?: boolean;
  isRecipe?: boolean;
  darkFrame?: boolean;
}
