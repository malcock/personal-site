<script setup>
defineProps({ blok: Object });
</script>

<template>
	<aside v-editable="blok" class="refl">
		<h4 class="refl__heading display">{{ blok.heading || 'What happened next' }}</h4>
		<div v-if="blok.text" class="prose"><StoryblokRichText :doc="blok.text" /></div>
	</aside>
</template>

<style scoped>
.refl {
	display: grid;
	grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
	gap: 16px 32px;
	border-top: 4px solid var(--ink);
	padding-top: 12px;
}
.refl__heading {
	font-size: var(--step-1);
	align-self: start;
}
@media (max-width: 700px) {
	.refl {
		grid-template-columns: 1fr;
	}
}
</style>
