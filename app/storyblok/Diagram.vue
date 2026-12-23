<script setup>
const props = defineProps({ blok: Object });
const kind = computed(() => props.blok.kind || 'steps');
const nodes = computed(() => props.blok.nodes ?? []);
const before = computed(() => nodes.value.filter((n) => n.side !== 'after'));
const after = computed(() => nodes.value.filter((n) => n.side === 'after'));
/** Before/after nodes paired row by row, so each change reads across one line. */
const pairs = computed(() =>
	Array.from({ length: Math.max(before.value.length, after.value.length) }, (_, i) => ({
		i,
		before: before.value[i],
		after: after.value[i],
	})),
);
</script>

<template>
	<figure v-editable="blok" class="dia" :class="`dia--${kind}`">
		<h4 v-if="blok.heading" class="label dia__heading">{{ blok.heading }}</h4>

		<ol v-if="kind === 'steps'" class="dia__steps">
			<li v-for="(n, i) in nodes" :key="n._uid" v-editable="n" class="node" :class="{ 'node--em': n.emphasis }">
				<span class="node__i display" aria-hidden="true">{{ i + 1 }}</span>
				<strong class="node__label">{{ n.label }}</strong>
				<span v-if="n.note" class="node__note">{{ n.note }}</span>
			</li>
		</ol>

		<div v-else-if="kind === 'before_after'" class="dia__ba" role="table">
			<div class="ba__row ba__row--head" role="row">
				<span class="ba__i" role="columnheader"><span class="sr-only">Step</span></span>
				<span class="label ba__head" role="columnheader">Before</span>
				<span class="label ba__head ba__head--after" role="columnheader">After</span>
			</div>
			<div v-for="p in pairs" :key="p.i" class="ba__row" role="row">
				<span class="ba__i display" role="cell">{{ String(p.i + 1).padStart(2, '0') }}</span>
				<div class="ba__cell ba__cell--before" role="cell" data-side="Before">
					<template v-if="p.before">
						<strong v-editable="p.before" class="node__label">{{ p.before.label }}</strong>
						<span v-if="p.before.note" class="node__note">{{ p.before.note }}</span>
					</template>
				</div>
				<div
					class="ba__cell ba__cell--after"
					:class="{ 'ba__cell--em': p.after?.emphasis }"
					role="cell"
					data-side="After"
				>
					<template v-if="p.after">
						<strong v-editable="p.after" class="node__label">{{ p.after.label }}</strong>
						<span v-if="p.after.note" class="node__note">{{ p.after.note }}</span>
					</template>
				</div>
			</div>
		</div>

		<ol v-else class="dia__funnel">
			<li
				v-for="(n, i) in nodes"
				:key="n._uid"
				v-editable="n"
				class="node"
				:class="{ 'node--em': n.emphasis }"
				:style="{ '--w': `${100 - (i * 60) / Math.max(nodes.length - 1, 1)}%` }"
			>
				<strong class="node__label">{{ n.label }}</strong>
				<span v-if="n.note" class="node__note">{{ n.note }}</span>
			</li>
		</ol>

		<figcaption v-if="blok.caption" class="dia__cap">{{ blok.caption }}</figcaption>
	</figure>
</template>

<style scoped>
.dia {
	margin: 0;
	display: grid;
	gap: 14px;
}
.dia__heading {
	font-family: var(--sans);
	line-height: 1.3;
}
.dia ol,
.dia ul {
	list-style: none;
	margin: 0;
	padding: 0;
}
.node {
	display: grid;
	gap: 4px;
	align-content: start;
}
.node__label {
	font-family: var(--display);
	font-weight: 700;
	font-size: 1.15rem;
	line-height: 1.05;
}
.node__note {
	font-size: var(--step--1);
	color: var(--ink-2);
}

/* steps: a stepped staircase of blocks joined by a rising diagonal */
.dia__steps {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 160px), 1fr));
	gap: 0;
	counter-reset: s;
}
.dia__steps .node {
	position: relative;
	padding: 14px 16px 16px;
	border-left: 1px solid var(--rule);
}
.dia__steps .node:nth-child(2n) {
	margin-top: 20px;
}
.dia__steps .node__i {
	font-size: 2.2rem;
	line-height: 0.8;
	color: var(--ink-2);
}
.dia__steps .node--em {
	border-left-color: var(--red);
	background: var(--red);
	color: var(--paper);
}
.dia__steps .node--em .node__i,
.dia__steps .node--em .node__note {
	color: var(--paper);
}

/* before / after: a ruled table, one change per row, read left to right */
.dia__ba {
	display: grid;
	grid-template-columns: 3rem minmax(0, 1fr) minmax(0, 1fr);
	column-gap: 24px;
}
.ba__row {
	display: grid;
	grid-column: 1 / -1;
	grid-template-columns: subgrid;
	align-items: start;
	border-top: 1px solid var(--rule);
	padding-block: 14px 16px;
}
.ba__row--head {
	border-top: 4px solid var(--ink);
	padding-block: 10px 8px;
}
.ba__head--after {
	color: var(--ink);
}
.ba__i {
	font-size: 1.6rem;
	line-height: 1;
	color: var(--ink-2);
	font-variant-numeric: tabular-nums;
}
.ba__cell {
	display: grid;
	gap: 4px;
	align-content: start;
}
.ba__cell--before .node__label {
	color: var(--ink-2);
	font-weight: 500;
}
/* The change that matters most gets a solid marker, Swiss-poster style. */
.ba__cell--em .node__label::before {
	content: '';
	display: inline-block;
	width: 0.6em;
	height: 0.6em;
	margin-right: 0.4em;
	background: var(--ink);
	vertical-align: 0.05em;
}
.sr-only {
	position: absolute;
	width: 1px;
	height: 1px;
	overflow: hidden;
	clip-path: inset(50%);
}
@media (max-width: 640px) {
	/* Each row stacks its before over its after, labelled, so the pair stays together. */
	.dia__ba {
		grid-template-columns: 2.25rem minmax(0, 1fr);
		column-gap: 16px;
	}
	.ba__row--head {
		display: none;
	}
	.ba__row {
		row-gap: 12px;
	}
	.ba__i {
		grid-row: span 2;
	}
	.ba__cell {
		grid-column: 2;
	}
	.ba__cell::before {
		content: attr(data-side);
		font-size: var(--step--1);
		color: var(--ink-2);
	}
	.ba__row:first-of-type + .ba__row {
		border-top: 4px solid var(--ink);
	}
}

/* funnel: bars narrowing toward the decision */
.dia__funnel {
	display: grid;
	gap: 6px;
}
.dia__funnel .node {
	width: var(--w);
	min-width: min(100%, 220px);
	padding: 10px 14px;
	background: var(--paper-2);
	border-left: 6px solid var(--ink);
}
.dia__funnel .node--em {
	background: var(--red);
	border-left-color: var(--ink);
	color: var(--paper);
}
.dia__funnel .node--em .node__note {
	color: var(--paper);
}
.dia__cap {
	font-size: var(--step--1);
	color: var(--ink-2);
}
</style>
