<script setup>
defineProps({ blok: Object });
</script>

<template>
	<div v-editable="blok" class="opts">
		<h4 class="label">{{ blok.heading || 'Options weighed' }}</h4>
		<!-- Options sit in one row when there's room, otherwise one stack: never a ragged 2 + 1. -->
		<ol class="opts__list" :style="{ '--n': Math.min(blok.options?.length || 1, 4) }">
			<StoryblokComponent v-for="o in blok.options" :key="o._uid" :blok="o" />
		</ol>
	</div>
</template>

<style scoped>
.opts {
	display: grid;
	gap: 12px;
	container-type: inline-size;
}
.opts h4 {
	font-family: var(--sans);
	line-height: 1.3;
}
.opts__list {
	list-style: none;
	margin: 0;
	padding: 0;
	display: grid;
	grid-template-columns: 1fr;
	gap: 0;
	counter-reset: opt;
}
@container (min-width: 560px) {
	.opts__list {
		grid-template-columns: repeat(var(--n), minmax(0, 1fr));
		column-gap: 24px;
	}
}
</style>
