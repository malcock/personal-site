<script setup>
const props = defineProps({ blok: Object });
// Unresolved references arrive as UUID strings (e.g. an unpublished case); skip them.
const cases = computed(() => (props.blok.cases ?? []).filter((c) => c && typeof c === 'object'));
</script>

<template>
	<section v-editable="blok" class="sec wrap" :id="blok.anchor || undefined">
		<SectionHead :label="blok.label" :heading="blok.heading" />
		<p v-if="blok.intro" class="sec-intro">{{ blok.intro }}</p>
		<div class="case-list">
			<CaseCard v-for="c in cases" :key="c.uuid" :story="c" />
		</div>
		<div v-if="blok.more?.length" class="case-more">
			<h3 class="case-more__label">{{ blok.more_label || 'Also' }}</h3>
			<ul class="case-more__list">
				<StoryblokComponent v-for="item in blok.more" :key="item._uid" :blok="item" />
			</ul>
		</div>
	</section>
</template>

<style scoped>
.case-more {
	margin-top: 24px;
}
.case-more__label {
	font-size: var(--step-0);
	margin-bottom: 16px;
}
.case-more__list {
	list-style: none;
	margin: 0;
	padding: 0;
}
</style>
