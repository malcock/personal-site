<script setup>
/** Selected work: a few cards with a picture, then every other case as a one-line row. */
defineProps({ blok: Object });
</script>

<template>
	<section v-editable="blok" class="sec wrap ruled" :id="anchorIds(blok.anchor)[0]">
		<AnchorPoints :anchor="blok.anchor" />
		<SectionHead :label="blok.label" :heading="blok.heading" />
		<div class="cards">
			<StoryblokComponent v-for="c in blok.featured" :key="c._uid" :blok="c" />
		</div>
		<ul v-if="blok.more?.length" class="rows">
			<StoryblokComponent v-for="r in blok.more" :key="r._uid" :blok="r" />
		</ul>
	</section>
</template>

<style scoped>
.cards {
	display: grid;
	grid-template-columns: repeat(3, minmax(0, 1fr));
	gap: 40px clamp(20px, 2.2vw, 32px);
}
.rows {
	list-style: none;
	margin: 56px 0 0;
	padding: 0;
	border-bottom: 1px solid var(--rule);
}
@media (max-width: 820px) {
	.cards {
		grid-template-columns: 1fr;
	}
}
</style>
