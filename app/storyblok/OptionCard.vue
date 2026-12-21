<script setup>
defineProps({ blok: Object });
</script>

<template>
	<li v-editable="blok" class="opt" :class="{ 'opt--chosen': blok.chosen }">
		<p class="opt__head">
			<span class="opt__i display" aria-hidden="true"></span>
			<span v-if="blok.chosen" class="opt__tag label">Chosen</span>
		</p>
		<h5 class="opt__title display">{{ blok.title }}</h5>
		<p class="opt__text">{{ blok.text }}</p>
	</li>
</template>

<style scoped>
/* A numbered column under a rule; the chosen option takes the heavy rule. */
.opt {
	counter-increment: opt;
	display: grid;
	gap: 8px;
	align-content: start;
	padding: 12px 0 20px;
	border-top: 1px solid var(--rule);
	color: var(--ink-2);
}
.opt__head {
	display: flex;
	justify-content: space-between;
	align-items: baseline;
	margin: 0;
}
.opt__i::before {
	content: counter(opt, decimal-leading-zero);
	font-size: 1.6rem;
	line-height: 1;
	font-variant-numeric: tabular-nums;
}
.opt__title {
	font-size: var(--step-1);
	line-height: 1.15;
	color: var(--ink-2);
}
.opt__text {
	font-size: var(--text-dense);
}
.opt--chosen {
	border-top: 4px solid var(--ink);
	padding-top: 9px;
	color: var(--ink);
}
.opt--chosen .opt__title {
	color: var(--ink);
}
.opt__tag {
	color: var(--ink);
}
</style>
