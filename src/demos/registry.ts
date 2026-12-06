import { STANDALONE_DEMOS_A, type DemoBundle } from "./standalone-a";
import { STANDALONE_DEMOS_B } from "./standalone-b";
import { FLAGSHIP_RECIPE_DEMOS } from "./recipes-flagship";
import { EXTRA_RECIPE_DEMOS } from "./recipes-extra";

export type { DemoBundle };

export const ALL_DEMOS: DemoBundle[] = [
  ...STANDALONE_DEMOS_A,
  ...STANDALONE_DEMOS_B,
  ...FLAGSHIP_RECIPE_DEMOS,
  ...EXTRA_RECIPE_DEMOS,
];

export function getDemoById(id: string): DemoBundle | undefined {
  return ALL_DEMOS.find((d) => d.meta.id === id);
}
