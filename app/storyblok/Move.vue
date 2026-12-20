<script setup>
const props = defineProps({ blok: Object, step: Number });
const proof = computed(() => (props.blok.proof && typeof props.blok.proof === 'object' ? props.blok.proof : null));
</script>

<template>
	<li v-editable="blok" class="move">
		<p class="move__step" aria-hidden="true">{{ String(step).padStart(2, '0') }}</p>
		<h3 class="move__title">{{ blok.title }}</h3>
		<p class="move__text">{{ blok.text }}</p>
		<a v-if="proof" :href="`/#${caseAnchor(proof)}`" class="move__proof">
			See it in {{ proof.content?.title || proof.name }}
		</a>
	</li>
</template>

<style scoped>
.move {
	display: grid;
	grid-template-rows: auto auto 1fr auto;
	gap: 8px;
	border-top: 4px solid var(--ink);
	padding-top: 12px;
	align-content: start;
}
.move__step {
	color: var(--ink-2);
	font-size: var(--step--1);
	font-variant-numeric: tabular-nums;
}
.move__title {
	font-size: var(--text-lg);
}
.move__text {
	font-size: var(--text-dense);
	line-height: 1.5;
}
.move__proof {
	font-size: var(--text-dense);
	margin-top: 4px;
}
</style>
