<script setup>
const props = defineProps({ blok: Object, story: Object });
const name = computed(() => props.blok.title || props.blok.client || props.story?.name);
</script>

<template>
	<main class="wrap case-page">
		<PageHero
			:back="{ to: '/#work', label: 'All work' }"
			:current="name"
			:heading="blok.hero_heading || blok.question || name"
			:intro="blok.hero_intro"
			:image="blok.hero_image"
			:image-style="blok.hero_style"
			:size="blok.hero_size"
		/>
		<CaseCard :story="{ ...story, content: blok }" standalone />
		<RelatedLinks :items="blok.related" />
	</main>
</template>
