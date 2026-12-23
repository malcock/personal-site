// Runs after `nuxt generate`. Reads the generated pages and writes sitemap.xml, robots.txt, llms.txt
// and a share image per page, so they always match what was built.
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { Resvg } from "@resvg/resvg-js";
import satori from "satori";

if (process.env.STORYBLOK_VERSION === "draft") process.exit(0);

const dir = ["dist", ".output/public"].find((d) => existsSync(join(d, "index.html")));
if (!dir) throw new Error("No index.html found in dist/ or .output/public/");

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (s = "") =>
  s
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&(\w+);/g, (m, n) => entities[n] ?? m);
const escapeXml = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const pages = readdirSync(dir, { recursive: true })
  .map((f) => f.replaceAll("\\", "/"))
  .filter((f) => f.endsWith(".html") && !["200.html", "404.html"].includes(f) && !f.startsWith("x/"))
  .map((file) => {
    const html = readFileSync(join(dir, file), "utf8");
    const pick = (re) => decode(html.match(re)?.[1]);
    const schema = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s)?.[1];
    if (!schema) throw new Error(`${file} has no structured data`);
    const url = pick(/<link rel="canonical" href="([^"]*)"/);
    return {
      url,
      path: new URL(url).pathname,
      title: pick(/<title>([^<]*)<\/title>/).replace(/ · Martin Alcock$/, ""),
      description: pick(/<meta name="description" content="([^"]*)"/),
      heading: decode((html.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? "").replace(/<br[^>]*>/g, " ").replace(/<[^>]+>/g, "")).trim(),
      graph: JSON.parse(schema)["@graph"],
    };
  })
  .sort((a, b) => a.path.localeCompare(b.path));

const home = pages.find((p) => p.path === "/");
if (new Set(pages.map((p) => p.url)).size !== pages.length) throw new Error("Two pages share a canonical URL");
const origin = new URL(home.url).origin;
const find = (page, key) => page.graph.find((n) => n[key])?.[key];

// Sitemap and robots
const urls = pages.map((p) => {
  const modified = find(p, "dateModified");
  return `  <url><loc>${escapeXml(p.url)}</loc>${modified ? `<lastmod>${modified}</lastmod>` : ""}</url>`;
});
writeFileSync(
  join(dir, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
writeFileSync(join(dir, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap.xml\n`);

// llms.txt: a plain summary for AI assistants
const person = home.graph.find((n) => n["@type"] === "Person");
const list = (prefix) =>
  pages
    .filter((p) => p.path.startsWith(prefix))
    .map((p) => `- [${p.title}](${p.url}): ${p.description}`)
    .join("\n");
writeFileSync(
  join(dir, "llms.txt"),
  `# ${person.name}

> ${person.description}

- Current role: ${person.jobTitle}, ${person.worksFor.name}
- Based in: ${person.homeLocation.name}
- Works across: ${person.knowsAbout.join(", ")}
- Work history: ${(pages.find((p) => p.path === "/cv") ?? home).url}
- Contact details: ${home.url}#contact
${person.sameAs.map((href) => `- Profile: ${href}`).join("\n")}

## Case studies

${list("/work/")}

## Writing

${list("/writing/")}

## Experiments

${list("/lab/")}
`,
);

// Share images, 1200 x 630
const fonts = dirname(createRequire(import.meta.url).resolve("@fontsource/inter/package.json"));
const font = (weight) => ({
  name: "Inter",
  weight,
  data: readFileSync(join(fonts, `files/inter-latin-${weight}-normal.woff`)),
});
const box = (style, children) => ({ type: "div", props: { style: { display: "flex", ...style }, children } });

// The homepage image carries the hero artwork. It is a browser render of the SVG in Storyblok, because resvg
// can't draw the WebP photo. The "Tough crowd." lettering is left off and the edge of the image crops the dog,
// because neither makes sense away from the homepage. Render it again if the hero artwork changes.
const sofa = `data:image/png;base64,${readFileSync(new URL("./assets/og-sofa.png", import.meta.url)).toString("base64")}`;
const sofaArt = box({ position: "absolute", left: 660, top: 0, width: 540, height: 518, overflow: "hidden" }, [
  { type: "img", props: { src: sofa, width: 739, height: 566, style: { position: "absolute", left: 25, top: 11 } } },
]);

for (const page of pages) {
  const isHome = page === home;
  // The homepage headline needs the intro beside it, so a shared link says what Martin does instead.
  const heading = isHome ? "Product leader,\nservice designer\nand engineer" : page.heading || page.title;
  const label = page.title.startsWith(heading) ? (page.path.startsWith("/work/") ? "Case study" : "") : page.title;
  const size = isHome ? 74 : heading.length > 70 ? 60 : heading.length > 40 ? 76 : 92;
  const svg = await satori(
    box(
      {
        width: "100%",
        height: "100%",
        boxSizing: "border-box",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 64px",
        background: "#f8f8f3",
        color: "#181816",
        fontFamily: "Inter",
        fontSize: 28,
      },
      [
        ...(isHome ? [sofaArt] : []),
        box({ justifyContent: "space-between" }, [
          box({ fontWeight: 700, ...(isHome && { fontSize: 40, letterSpacing: "-0.03em" }) }, "Martin Alcock"),
          box({ color: "#56564f" }, isHome ? "" : label),
        ]),
        box({ flexDirection: "column", gap: 28, ...(isHome && { width: 620 }) }, [
          box({ fontSize: size, fontWeight: 700, lineHeight: 1.04, letterSpacing: "-0.04em", whiteSpace: "pre-wrap" }, heading),
          ...(isHome ? [] : [box({ color: "#56564f", lineHeight: 1.45 }, page.description)]),
        ]),
        box({ borderTop: "4px solid #fc4918", paddingTop: 22, justifyContent: "space-between", ...(isHome && { marginRight: -64, paddingRight: 64 }) }, [
          box({}, isHome ? new URL(home.url).host : "Product, service design and engineering"),
          box({ color: "#56564f" }, "Sheffield, Yorkshire"),
        ]),
      ],
    ),
    { width: 1200, height: 630, fonts: [font(400), font(700)] },
  );
  const out = join(dir, "og", `${isHome ? "home" : page.path.slice(1)}.png`);
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, new Resvg(svg).render().asPng());
}

console.log(`SEO files: ${pages.length} pages in sitemap.xml, llms.txt and og/.`);
