// These addresses serve a copy of the whole site, so send them to the real domain.
// Exact matches only: branch previews (preview.martinalcock.pages.dev) are used by Storyblok's Visual Editor.
const DUPLICATE_HOSTS = ["www.martinalcock.co.uk", "martinalcock.pages.dev"];
const SITE_HOST = "martinalcock.co.uk";

export function onRequest({ request, next }) {
  const url = new URL(request.url);
  if (!DUPLICATE_HOSTS.includes(url.hostname)) return next();
  url.protocol = "https:";
  url.hostname = SITE_HOST;
  return Response.redirect(url.href, 301);
}
