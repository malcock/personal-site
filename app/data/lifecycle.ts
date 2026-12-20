/**
 * Lifecycle table content, shaped like the `lifecycle` Storyblok block so it can move into the CMS.
 * Used on the home page while the home story has no lifecycle block of its own.
 * Leave a phase empty where Martin wasn't involved.
 */
export const lifecycle = {
  _uid: "local-lifecycle",
  component: "lifecycle",
  anchor: "lifecycle",
  heading: "Across the lifecycle",
  label: "Which parts of each project were mine, from finding the problem to running the product",
  caption: "Which parts of the product lifecycle I worked on, by project",
  note: "Where it’s blank, that part wasn’t mine.",
  phases: [
    { _uid: "p1", name: "Understand", description: "Find out what the problem is, where it happens" },
    { _uid: "p2", name: "Shape", description: "Agree a direction with the people who’ll live with it" },
    { _uid: "p3", name: "Build", description: "Design it and write the code" },
    { _uid: "p4", name: "Run", description: "Lead the team, watch the usage, keep improving" },
  ],
  rows: [
    {
      _uid: "tubr",
      project: "Tubr",
      years: "2026 to now",
      link: "/#case-tubr",
      understand: "Talked to people in hospitality about how they work",
      shape: "Moved the app from chat to a dashboard feed",
      build: "Rebuilt the customer experience in six weeks",
      run: "Lead a small data team, and still ship code",
    },
    {
      _uid: "doxzoo",
      project: "Doxzoo",
      years: "2026 to now",
      link: "/#case-doxzoo",
      understand: "Full-day workshop with eight senior leaders",
      shape: "Four information architectures, one signed off",
      build: "Front-end delivery, AI-assisted",
    },
    {
      _uid: "koala",
      project: "Koala",
      years: "2025–2026",
      understand: "Discovery with the founders",
      shape: "Brand and design system",
      build: "Public website and first product UI",
    },
    {
      _uid: "homeserve",
      project: "HomeServe",
      years: "At Razor",
      link: "/#case-homeserve",
      understand: "Booked a boiler quote at my own home",
      shape: "Guided survey and a customer choice screen",
      build: "Designed and built the front end",
    },
    {
      _uid: "forgemasters",
      project: "Sheffield Forgemasters",
      years: "At Razor",
      link: "/#case-forgemasters",
      understand: "200+ people, shop floor to C‑suite",
      shape: "Future-state vision for the board",
    },
    {
      _uid: "fixie",
      project: "Fixie",
      years: "At Razor",
      link: "/#case-fixie",
      understand: "Found that customers were waiting for a price",
      shape: "Redesigned quoting around time to quote",
    },
    {
      _uid: "patient",
      project: "Patient.info",
      years: "2011–2018",
      understand: "Research with patients and clinicians",
      shape: "Several redesigns of the site and community",
      build: "Led the front end",
      run: "Seven years on a site with 18m monthly users",
    },
  ],
};
