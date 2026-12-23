<script setup>
defineProps({ blok: Object, story: Object });
</script>

<template>
	<main class="wrap case-page">
		<p class="case-page__back"><NuxtLink to="/#work">All work</NuxtLink></p>
		<CaseCard :story="{ ...story, content: blok }" standalone />
		<RelatedLinks :items="blok.related" />
	</main>
</template>

<style scoped>
.case-page {
	padding-top: clamp(24px, 5vh, 48px);
}
.case-page__back {
	margin-bottom: 28px;
	font-size: var(--text-dense);
}
</style>
