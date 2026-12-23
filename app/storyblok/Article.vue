<script setup>
defineProps({ blok: Object, story: Object });
</script>

<template>
	<main v-editable="blok" class="wrap post">
		<PageHero
			:back="{ to: '/writing', label: 'Writing' }"
			:current="formatDate(blok.date)"
			:heading="blok.hero_heading || blok.title || story?.name"
			:intro="blok.intro"
			:image="blok.hero_image"
			:image-style="blok.hero_style"
			:size="blok.hero_size || 'long'"
		>
			<template #current><time :datetime="blok.date?.slice(0, 10)">{{ formatDate(blok.date) }}</time></template>
			<ul v-if="story?.tag_list?.length" class="chips post__tags">
				<li v-for="t in story.tag_list" :key="t" class="chip">{{ t }}</li>
			</ul>
		</PageHero>
		<div v-if="blok.body" class="prose post__body"><StoryblokRichText :doc="blok.body" /></div>
		<RelatedLinks :items="blok.related" />
	</main>
</template>

<style scoped>
.post__tags {
	margin-top: 24px;
}
.post__body {
	font-size: var(--text-lg);
	line-height: 1.7;
	gap: 1.15em;
}
.post__body :deep(figure) {
	margin-block: 1em;
}
</style>
