import slugify from "slugify";

const slugifyFn = slugify as unknown as (value: string, options?: Record<string, unknown>) => string;

export function buildArticleSlug(title: string) {
  return slugifyFn(title, {
    lower: true,
    strict: true,
    trim: true
  });
}
