/**
 * Home page placement for blocks that still live in code rather than Storyblok.
 * The lifecycle table comes from ~/data/lifecycle until the home story has its own block.
 */
type Blok = { _uid: string; component: string; anchor?: string } & Record<string, unknown>;

/** Index after which the lifecycle table goes: after the last list of work. */
export function lifecycleSlot(body: Blok[]): number {
  return body.map((b) => b.component).lastIndexOf("case_list");
}
