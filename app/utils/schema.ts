import { PERSON } from "~/data/person";

type Story = {
  full_slug: string;
  name: string;
  first_published_at?: string;
  published_at?: string;
  tag_list?: string[];
  content: Record<string, any>;
};

const iso = (value?: string) => {
  const d = value ? new Date(value.replace(" ", "T")) : undefined;
  return d && !Number.isNaN(d.getTime()) ? d.toISOString() : undefined;
};

/** Profile links come from the contact block, so adding one in Storyblok adds it here too. */
function profileLinks(content: Story["content"]): string[] {
  return (content.body ?? [])
    .filter((b: any) => b.component === "contact")
    .flatMap((b: any) => b.links ?? [])
    .map((l: any) => linkHref(l.link))
    .filter((href?: string) => isExternal(href));
}

/** The contact block on the home story, which also holds the email address. */
function contactBlock(content: Story["content"]): Record<string, any> | undefined {
  return (content.body ?? []).find((b: any) => b.component === "contact");
}

/** schema.org graph for a page. The full Person lives on the home page; other pages point to it by @id. */
export function pageSchema(opts: {
  story: Story;
  siteUrl: string;
  path: string;
  description: string;
  image: string;
  labels: string[];
}) {
  const { story, siteUrl, path, description, image, labels } = opts;
  const c = story.content;
  const url = `${siteUrl}${path}`;
  const personId = `${siteUrl}/#martin`;
  const siteId = `${siteUrl}/#website`;
  const author = { "@type": "Person", "@id": personId, name: PERSON.name, url: `${siteUrl}/` };
  const website = { "@type": "WebSite", "@id": siteId, url: `${siteUrl}/`, name: PERSON.name, inLanguage: "en-GB" };
  const dateModified = iso(story.published_at);

  if (path === "/") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        { ...website, publisher: { "@id": personId } },
        {
          "@type": "ProfilePage",
          "@id": url,
          url,
          name: c.seo_title || story.name,
          description,
          isPartOf: { "@id": siteId },
          mainEntity: { "@id": personId },
          dateCreated: iso(story.first_published_at),
          dateModified,
        },
        {
          ...author,
          jobTitle: PERSON.jobTitle,
          description: PERSON.description,
          ...(contactBlock(c)?.email ? { email: `mailto:${contactBlock(c).email}` } : {}),
          worksFor: { "@type": "Organization", name: PERSON.worksFor },
          alumniOf: { "@type": "CollegeOrUniversity", name: PERSON.alumniOf },
          knowsAbout: PERSON.knowsAbout,
          homeLocation: {
            "@type": "Place",
            name: "Sheffield, South Yorkshire",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Sheffield",
              addressRegion: "South Yorkshire",
              addressCountry: "GB",
            },
          },
          areaServed: PERSON.areaServed,
          award: PERSON.awards,
          sameAs: profileLinks(c),
        },
      ],
    };
  }

  const types: Record<string, string> = {
    case_study: "Article",
    article: "BlogPosting",
    experiment: "CreativeWork",
    page: "CollectionPage",
  };
  const name = c.title || story.name;
  // Match what the page shows: the <title> text for name, the visible H1 for headline (as CaseStudy.vue renders it).
  const pageName = c.seo_title || name;
  const heading: string = c.component === "case_study" ? c.hero_heading || c.question || name : name;
  // Hero headings carry line breaks and *emphasis* markers for display; strip them for plain text.
  const headline = heading.replace(/\*/g, "").replace(/\s+/g, " ").trim();
  const sections: Record<string, string> = { "/writing/": "Writing", "/lab/": "Lab", "/work/": "Work" };
  const prefix = Object.keys(sections).find((p) => path.startsWith(p));
  const crumbs = [
    { name: PERSON.name, item: `${siteUrl}/` },
    ...(prefix ? [{ name: sections[prefix], item: `${siteUrl}${prefix.slice(0, -1)}` }] : []),
    { name, item: url },
  ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      website,
      {
        "@type": types[c.component] ?? "WebPage",
        "@id": url,
        url,
        name: pageName,
        ...(c.component === "page" ? {} : { headline }),
        description,
        image,
        author,
        isPartOf: { "@id": siteId },
        datePublished: iso(c.date) ?? iso(story.first_published_at),
        dateModified,
        keywords: labels.length ? labels.join(", ") : undefined,
        inLanguage: "en-GB",
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
      },
    ],
  };
}
