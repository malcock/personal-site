<script setup>
const props = defineProps({
	blok: Object,
	/** Inside a feed_pair: stacked entries with a thumbnail, no section padding. */
	compact: Boolean,
});
const api = useStoryblokApi();
const config = useRuntimeConfig();
const route = useRoute();
const folder = computed(() => props.blok.source || 'writing');
const count = computed(() => Number(props.blok.count) || 3);
const onFolderPage = computed(() => route.path.replace(/\/$/, '') === `/${folder.value}`);

/** The first picture in an entry's body, for entries without a thumbnail of their own. */
function firstFigure(doc) {
	for (const node of doc?.content ?? []) {
		const fig = node.type === 'blok' && node.attrs?.body?.find((b) => b.component === 'figure');
		if (fig) return fig.image;
	}
	return undefined;
}

const { data: items } = await useAsyncData(
	`feed:${folder.value}:${count.value}`,
	async () => {
		const res = await api.get('cdn/stories', {
			starts_with: `${folder.value}/`,
			is_startpage: false,
			sort_by: 'content.date:desc',
			per_page: count.value,
			version: config.public.sbVersion,
		});
		return res.data.stories.map((s) => ({
			uuid: s.uuid,
			path: storyPath(s),
			title: s.content.title || s.name,
			date: s.content.date,
			intro: s.content.intro,
			status: s.content.status,
			cover: folder.value !== 'lab' ? undefined : s.content.cover?.filename ? s.content.cover : firstFigure(s.content.body),
		}));
	},
	{ default: () => [] },
);
</script>

<template>
	<section v-editable="blok" class="feed-sec" :class="compact ? 'feed-sec--compact' : 'sec wrap'" :id="blok.anchor || undefined">
		<SectionHead :label="blok.label" :heading="blok.heading" />
		<ol v-if="items.length" class="feed">
			<li v-for="it in items" :key="it.uuid" class="feed__item" :class="{ 'feed__item--thumb': compact && assetImg(it.cover) }">
				<NuxtLink v-if="compact && assetImg(it.cover)" :to="it.path" class="feed__thumb" tabindex="-1" aria-hidden="true">
					<img v-bind="assetImg(it.cover, [320, 480])" sizes="180px" alt="" loading="lazy" decoding="async" />
				</NuxtLink>
				<time class="feed__date" :datetime="it.date?.slice(0, 10)">{{ formatDate(it.date) }}</time>
				<div class="feed__main">
					<h3 class="feed__title display">
						<NuxtLink :to="it.path">{{ it.title }}</NuxtLink>
					</h3>
					<p v-if="it.intro" class="feed__intro">{{ it.intro }}</p>
				</div>
				<span v-if="it.status === 'wip'" class="chip feed__status">In progress</span>
			</li>
		</ol>
		<p v-else class="feed__empty">{{ blok.empty_text || 'Nothing here yet.' }}</p>
		<p v-if="blok.more_label && !onFolderPage" class="feed__more">
			<NuxtLink :to="`/${folder}`" class="more">{{ blok.more_label }}</NuxtLink>
		</p>
	</section>
</template>

<style scoped>
.feed {
	list-style: none;
	margin: 0;
	padding: 0;
}
.feed__item {
	display: grid;
	grid-template-columns: minmax(0, 1fr) minmax(0, 3fr);
	gap: 8px var(--col-gap);
	align-items: baseline;
	padding-block: 20px;
	border-top: 1px solid var(--rule);
}
.feed__date {
	color: var(--ink-2);
	font-variant-numeric: tabular-nums;
}
/* The status tag sits under the entry, in the content column, so the column keeps its edge. */
.feed__status {
	grid-column: 2;
	justify-self: start;
}
.feed__main {
	display: grid;
	gap: 4px;
}
.feed__title {
	font-size: var(--text-lg);
}
.feed__title a {
	text-decoration: none;
}
.feed__title a:hover {
	color: var(--red-ink);
}
.feed__intro {
	max-width: var(--measure);
	color: var(--ink-2);
}
.feed__empty {
	color: var(--ink-2);
	border-top: 1px solid var(--rule);
	padding-top: 16px;
}
.feed__more {
	margin-top: 20px;
}
/* Compact: title, date, intro in one column, with the thumbnail beside them. */
.feed-sec--compact .feed__item {
	grid-template-columns: minmax(0, 1fr);
	gap: 6px 24px;
}
.feed-sec--compact .feed__item--thumb {
	grid-template-columns: minmax(96px, 34%) minmax(0, 1fr);
	grid-template-rows: auto 1fr;
	align-items: start;
}
.feed-sec--compact .feed__thumb {
	grid-row: 1 / span 2;
}
.feed-sec--compact .feed__item--thumb > :not(.feed__thumb) {
	grid-column: 2;
}
.feed__thumb img {
	display: block;
	width: 100%;
	height: auto;
	aspect-ratio: 3 / 2;
	object-fit: cover;
}
.feed-sec--compact .feed__date {
	font-size: var(--step--1);
}
.feed-sec--compact .feed__title {
	font-size: var(--step-1);
}
.feed-sec--compact .feed__intro {
	font-size: var(--text-dense);
}
@media (max-width: 820px) {
	.feed__item {
		grid-template-columns: 1fr;
	}
	.feed__status {
		grid-column: auto;
	}
}
</style>
