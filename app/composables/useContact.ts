/** The contact block from the home story. The layout repeats it on every other page, so it's edited in one place. */
export function useContact() {
  const api = useStoryblokApi();
  const config = useRuntimeConfig();
  const { data } = useAsyncData("contact", async () => {
    const res = await api.get("cdn/stories/home", { version: config.public.sbVersion });
    const body: Record<string, any>[] = res.data.story.content.body ?? [];
    return body.find((b) => b.component === "contact") ?? null;
  });
  return data;
}
