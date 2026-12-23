import { en, type Content } from "./en";

/**
 * Hindi is not added yet. To add it later:
 *  1. create content/hi.ts exporting an object of type `Content`
 *  2. return it from getContent("hi") below and add a language toggle.
 */
export type Locale = "en";

export function getContent(locale: Locale = "en"): Content {
  void locale;
  return en;
}

export const t: Content = getContent();
