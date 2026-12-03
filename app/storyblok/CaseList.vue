<script setup>
const props = defineProps({ blok: Object, offset: { type: Number, default: 0 } });
// Unresolved references arrive as UUID strings (e.g. an unpublished case); skip them.
const cases = computed(() => (props.blok.cases ?? []).filter((c) => c && typeof c === 'object'));
</script>

<template>
	<section v-editable="blok" class="sec wrap" :id="blok.anchor || undefined">
		<SectionHead :label="blok.label" :heading="blok.heading" />
		<p v-if="blok.intro" class="sec-intro">{{ blok.intro }}</p>
		<div class="case-list">
			<CaseCard v-for="(c, i) in cases" :key="c.uuid" :story="c" :index="offset + i" />
		</div>
		<div v-if="blok.more?.length" class="case-more">
			<p class="label case-more__label">{{ blok.more_label || 'Also' }}</p>
			<ul class="case-more__list">
				<StoryblokComponent v-for="item in blok.more" :key="item._uid" :blok="item" />
			</ul>
		</div>
	</section>
</template>

<style scoped>
.case-list {
	border-top: 3px solid var(--ink);
}
.case-more {
	display: grid;
	gap: 12px;
	margin-top: clamp(28px, 4vw, 44px);
}
.case-more__list {
	list-style: none;
	margin: 0;
	padding: 0;
}
</style>
