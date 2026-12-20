<script setup>
defineProps({ blok: Object });
</script>

<template>
	<section v-editable="blok" class="sec wrap" :id="blok.anchor || undefined">
		<SectionHead :label="blok.label" :heading="blok.heading" />
		<p v-if="blok.intro" class="sec-intro">{{ blok.intro }}</p>
		<ol class="moves">
			<StoryblokComponent v-for="(m, i) in blok.moves" :key="m._uid" :blok="m" :step="i + 1" />
		</ol>
	</section>
</template>

<style scoped>
.moves {
	list-style: none;
	margin: 0;
	padding: 0;
	display: grid;
	grid-template-columns: repeat(4, minmax(0, 1fr));
	gap: 0 20px;
}
@media (max-width: 960px) {
	.moves {
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 28px 20px;
	}
}
@media (max-width: 560px) {
	.moves {
		grid-template-columns: 1fr;
	}
}
</style>
