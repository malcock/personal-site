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

/** Rich text in Storyblok's document shape, from a list of headings and paragraphs. */
type Para = string | { h2: string };
const doc = (...parts: Para[]) => ({
  type: "doc",
  content: parts.map((p) =>
    typeof p === "string"
      ? { type: "paragraph", content: [{ type: "text", text: p }] }
      : { type: "heading", attrs: { level: 2 }, content: [{ type: "text", text: p.h2 }] },
  ),
});

/**
 * Case study edits by story slug: top-level fields, plus body blocks patched by _uid.
 * Tubr, December 2026: the Expo replatform as the key outcome, operator research,
 * re-alignment sessions and the Andorra trip.
 */
const STORY_PATCHES: Record<string, { fields?: Record<string, unknown>; blocks?: Record<string, Record<string, unknown>> }> = {
  tubr: {
    fields: {
      outcome_figure: "6 weeks",
      outcome_label: "to replatform the app onto a new front-end stack built on Expo",
    },
    blocks: {
      "76abe35f-ed1c-4daf-adff-6cbeaf4d5dce": {
        text: doc(
          { h2: "Chat-first to glance-first" },
          "The app started as a chat interface. Ask it about your week and it would tell you. I've talked to operator after operator to understand how they actually run a service, and the picture was consistent: a manager with one eye on the kitchen and one ear on the floor doesn't want to start a conversation with an app. They want to look at it and know.",
          "So I made the call to rebuild it around a dashboard fed by insights. They arrive, you scan them. People can comment on forecasts and come back later to see what actually happened, so the feed becomes a record of the business rather than a stream that scrolls away.",
          "A new shape needed a new front end. I replatformed the app onto a brand new stack built on Expo, and it took six weeks.",
        ),
      },
      "4fffe218-4795-4ef5-b93e-9c11d68aab7c": {
        text: doc(
          { h2: "Under the hood" },
          "I designed the data model for the insight feed. It's multi-tenant across companies and outlets, with visibility resolved by user, role, outlet and company. Each person's state lives apart from the generated content, so regenerating a forecast can't wipe out someone's comments.",
          { h2: "Making a small team faster" },
          "When I arrived, deploying infrastructure meant running Terraform from someone's laptop. The newer parts of the stack now build from pull requests, each with its own preview environment that tears itself down after seven days if it isn't merged.",
          "I've moved the team onto AI-native ways of working: agentic workflows for parallel development and bug fixing, Linear tickets raised from Slack, and PostHog usage stats asked for in plain English. Less context switching, more shipping.",
          { h2: "Keeping everyone pointed the same way" },
          "A small company drifts quickly. When priorities started pulling in different directions, I ran re-alignment sessions to get the options back on the table and agree which way we were going. I've run several so far, and I expect to run more.",
          { h2: "Beyond hospitality" },
          "I went to Andorra to see whether the same forecasting could work for ski resorts and spas. It's a different trade with the same question underneath: what's coming, and how busy will it be?",
        ),
      },
    },
  },
};

type Story = { slug?: string; content?: Record<string, unknown> & { body?: Blok[] } };

/** A story with its patch applied, or the same story when it has none. */
export function applyStoryOverrides<S extends Story | null | undefined>(story: S): S {
  const patch = story?.slug ? STORY_PATCHES[story.slug] : undefined;
  if (!story || !patch || !story.content) return story;
  const body = story.content.body?.map((b) => (patch.blocks?.[b._uid] ? { ...b, ...patch.blocks[b._uid] } : b));
  return { ...story, content: { ...story.content, ...patch.fields, ...(body ? { body } : {}) } };
}

export function applyHomeOverrides<T extends Blok>(body: T[]): T[] {
  return body.map((b) => {
    let next: T = b;
    const rename = b.anchor ? RENAME[b.anchor] : undefined;
    if (rename) next = { ...next, ...rename };
    if (b.component === "case_list" && Array.isArray(b.cases)) {
      // Array.prototype.sort is stable, so unranked cases keep their order.
      next = { ...next, cases: [...b.cases].sort((x, y) => rank(x) - rank(y)).map((c) => applyStoryOverrides(c as Story)) };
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
