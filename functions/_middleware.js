// The production pages.dev address serves a copy of the whole site, so send it to the real domain.
// Exact match only: branch previews (preview.martinalcock.pages.dev) are used by Storyblok's Visual Editor.
const DUPLICATE_HOST = "martinalcock.pages.dev";
const SITE_HOST = "martinalcock.co.uk";

export function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (url.hostname !== DUPLICATE_HOST) return next();
  url.protocol = "https:";
  url.hostname = SITE_HOST;
  return Response.redirect(url.href, 301);
}
