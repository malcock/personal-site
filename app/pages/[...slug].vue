<script setup>
const route = useRoute();
const config = useRuntimeConfig();
const parts = route.params.slug || [];
const path = parts.filter(Boolean).join('/') || 'home';

// Role stories feed the record timeline; they are not pages.
if (path.startsWith('record/')) {
	throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true });
}

const api = {
	version: config.public.sbVersion,
	resolve_relations: RESOLVE_RELATIONS,
	resolve_links: 'url',
};

let story;
try {
	({ story } = await useAsyncStoryblok(path, { api, bridge: { resolveRelations: RESOLVE_RELATIONS } }));
} catch {
	story = ref(null);
}

// Folder start pages (writing/, lab/) are requested by folder path.
if (!story.value && !path.endsWith('/') && path !== 'home') {
	try {
		({ story } = await useAsyncStoryblok(`${path}/`, { api, bridge: { resolveRelations: RESOLVE_RELATIONS } }));
	} catch {
		story = ref(null);
	}
}

if (!story.value) {
	throw createError({ statusCode: 404, statusMessage: 'Not found', fatal: true });
}

const content = computed(() => story.value?.content ?? {});
const title = computed(() => {
	const c = content.value;
	const own = c.seo_title || c.title;
	if (path === 'home') return own || 'Martin Alcock';
	const suffix = c.component === 'case_study' && !c.seo_title ? ' case study' : '';
	return `${own || story.value?.name}${suffix} · Martin Alcock`;
});
const description = computed(
	() => content.value.seo_description || content.value.summary || content.value.intro || '',
);
const pagePath = computed(() => storyPath(story.value) ?? '/');
const url = computed(() => `${config.public.siteUrl}${pagePath.value}`);
/** Share images are drawn after the build by scripts/seo-files.mjs, one per page. */
const image = computed(
	() => `${config.public.siteUrl}/og${pagePath.value === '/' ? '/home' : pagePath.value}.png`,
);
const discipline = useDisciplines();
const schema = computed(() =>
	pageSchema({
		story: story.value,
		siteUrl: config.public.siteUrl,
		path: pagePath.value,
		description: description.value,
		image: image.value,
		labels: [...(content.value.disciplines ?? []).map(discipline), ...(story.value.tag_list ?? [])],
	}),
);

useSeoMeta({
	title,
	description,
	author: 'Martin Alcock',
	ogTitle: title,
	ogDescription: description,
	ogType: path === 'home' ? 'website' : 'article',
	ogUrl: url,
	ogSiteName: 'Martin Alcock',
	ogLocale: 'en_GB',
	ogImage: image,
	ogImageWidth: 1200,
	ogImageHeight: 630,
	ogImageAlt: title,
	twitterCard: 'summary_large_image',
	robots: config.public.sbVersion === 'draft' ? 'noindex' : 'index, follow, max-image-preview:large, max-snippet:-1',
});
useHead({
	link: [{ rel: 'canonical', href: url }],
	script: [
		{
			key: 'schema',
			type: 'application/ld+json',
			innerHTML: () => JSON.stringify(schema.value).replace(/</g, '\\u003c'),
		},
	],
});
</script>

<template>
	<StoryblokComponent v-if="story" :blok="story.content" :story="story" />
</template>
