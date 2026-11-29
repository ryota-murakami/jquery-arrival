import { DEEP_DIVE_LIBRARIES } from "./libraries-core";
import { CATALOG_LIBRARIES } from "./libraries-catalog";
import type { LibraryEntry } from "./types";

export const LIBRARIES: LibraryEntry[] = [...DEEP_DIVE_LIBRARIES, ...CATALOG_LIBRARIES];

export function getLibraryBySlug(slug: string): LibraryEntry | undefined {
  return LIBRARIES.find((l) => l.slug === slug || l.id === slug);
}

export function getLibrariesByCategory(categoryId: string): LibraryEntry[] {
  return LIBRARIES.filter((l) => l.category === categoryId);
}
