# martinalcock.co.uk

Personal site. Nuxt 4 + Storyblok, generated to flat HTML and served from Cloudflare Pages.

- **Home** (`/`) is a short page: hero, selected work (three picture cards, then a row per case), about, writing and lab side by side, a short work history, contact.
- **CV** (`/cv`) holds the full work history and the lifecycle table of what Martin did on each project.
- **Writing** (`/writing`) and **Lab** (`/lab`) list articles and experiments. Case studies live at `/work/[slug]`. Cases and articles end with their `related` links, then the CV. The contact block is edited on the home story and repeated at the foot of every other page.
- Design direction: Swiss editorial. Warm paper, ink and one vermilion accent, Inter in two weights, fine rules. Text on vermilion is always ink. Tokens are in `app/assets/css/main.css`.
- Cases and articles open with a shared hero (`app/components/PageHero.vue`), filled from the Hero fields on the story: heading, image, image style (`cutout`, `photo` or `sheets`) and heading size, plus an intro on cases. A new line in the heading breaks the line, and `*asterisks*` add the brush stroke. Left empty, the hero uses the case question or the article title.
- Section anchor fields can list several ids separated by spaces. The extra ones keep old links working, such as `/#approach`, `/#cv` and `/#lifecycle`.

## Content model

Every page is assembled in Storyblok from bloks. Each blok maps to a Vue component in `app/storyblok/` (`case_list` → `CaseList.vue`).

| Content type | Folder | Notes |
|-|-|-|
| `page` | root, `writing/`, `lab/` start pages | Body is a stack of sections |
| `case_study` | `work/` | Hook fields (asked / actually / outcome) plus a body of case blocks |
| `role` | `record/` | Data only, rendered inside the `timeline` section. Not routed |
| `article` | `writing/` | Rich text with embedded bloks |
| `experiment` | `lab/` | Links to a repo or a build hosted under `public/x/` |

Sections: `hero_statement`, `work_index`, `about`, `feed_pair`, `experience`, `lifecycle`, `case_list`, `case_index`, `approach`, `timeline`, `latest_feed`, `contact`, plus the free-form `section` / `grid` / `column` / `shape` layout bloks for anything else. Case blocks: `context_strip`, `finding`, `options_compare`, `diagram`, `metric`, `constraint_list`, `reflection`, `rich_text`, `code_block`.

References (`case_list.cases`, `timeline.roles`, `role.cases`, `move.proof`, `work_card.case`, `work_row.case`) are resolved at fetch time; see `RESOLVE_RELATIONS` in `app/utils/sb.ts`. The `disciplines` datasource supplies tag labels.

## Build modes

`STORYBLOK_VERSION` picks the mode:

- `published` (default): `nuxt generate` pre-renders every story from the Storyblok links API to static HTML. No runtime API calls, no bridge.
- `draft`: a client-rendered SPA that fetches drafts live and loads the Storyblok bridge. Used for the Visual Editor preview deployment.

```sh
cp .env.example .env   # add your token
npm install
npm run dev            # https://localhost:3000, draft content, bridge on
npm run build:pages    # what Cloudflare runs
npm run serve:static   # serve .output/public on :4173
```

Hosted experiments are plain static files under `public/x/<name>/` and are excluded from prerendering.

## Search and AI assistants

- Titles, descriptions, canonicals and schema.org data are set in `app/pages/[...slug].vue` and `app/utils/schema.ts`. Facts about Martin live in `app/data/person.ts`; profile links come from the home story's contact block.
- After a published build, `scripts/seo-files.mjs` reads the generated pages and writes `sitemap.xml`, `robots.txt`, `llms.txt` and a share image per page under `og/`.
- Draft builds are `noindex` and skip those files.

## Deployment

Cloudflare Pages, Git-connected to this repo.

- Build command `npm run build:pages`, output directory `dist` (Nitro's Cloudflare Pages preset; local builds write to `.output/public`), `NODE_VERSION` from `.node-version`.
- **Production** (`main`): `STORYBLOK_DELIVERY_API_TOKEN` = public token, `STORYBLOK_VERSION=published`.
- **Preview** (`preview` branch and PRs): `STORYBLOK_DELIVERY_API_TOKEN` = preview token, `STORYBLOK_VERSION=draft`. Point Storyblok's Visual Editor at the `preview` branch URL.
- **Redirects**: `functions/_middleware.js` sends `www.martinalcock.co.uk` and `martinalcock.pages.dev` to `martinalcock.co.uk`, path and query included. Branch previews are left alone. `public/_routes.json` keeps built assets out of the function.
- **Publish to rebuild**: a Pages deploy hook for `main` is registered as a Storyblok webhook on story published / unpublished / deleted, so publishing regenerates the site.
