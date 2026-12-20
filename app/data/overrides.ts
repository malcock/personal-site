/**
 * Home page changes that belong in Storyblok but can't be saved there while the space's trial has expired.
 * Each override is a no-op once the CMS content matches, so delete entries as they move into the CMS.
 */
type Blok = { _uid: string; component: string; anchor?: string; heading?: string; cases?: unknown[] } & Record<
  string,
  unknown
>;

/** Cases listed in this order at the top of any case list; the rest keep their CMS order. */
const CASE_PRIORITY = ["tubr", "doxzoo"];

/** Section headings and anchors renamed by anchor. */
const RENAME: Record<string, { heading: string; anchor: string }> = {
  record: { heading: "CV", anchor: "cv" },
};

const slugOf = (c: unknown) => (c && typeof c === "object" ? ((c as { slug?: string }).slug ?? "") : "");
const rank = (c: unknown) => {
  const i = CASE_PRIORITY.indexOf(slugOf(c));
  return i === -1 ? CASE_PRIORITY.length : i;
};

export function applyHomeOverrides<T extends Blok>(body: T[]): T[] {
  return body.map((b) => {
    let next: T = b;
    const rename = b.anchor ? RENAME[b.anchor] : undefined;
    if (rename) next = { ...next, ...rename };
    if (b.component === "case_list" && Array.isArray(b.cases)) {
      // Array.prototype.sort is stable, so unranked cases keep their order.
      next = { ...next, cases: [...b.cases].sort((x, y) => rank(x) - rank(y)) };
    }
    return next;
  });
}

/** Index after which the lifecycle table goes: after "Also", else after the last list of work. */
export function lifecycleSlot(body: Blok[]): number {
  const also = body.findIndex((b) => b.anchor === "also");
  if (also !== -1) return also;
  return body.map((b) => b.component).lastIndexOf("case_list");
}
