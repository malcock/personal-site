<script setup>
defineProps({ blok: Object });
</script>

<template>
	<li v-editable="blok" class="xp">
		<h3>{{ blok.title }}</h3>
		<p class="xp__when">{{ blok.period }}</p>
		<p class="xp__text">{{ blok.text }}</p>
	</li>
</template>

<style scoped>
.xp {
	padding-block: 24px;
	border-bottom: 1px solid var(--rule);
}
.xp:first-child {
	padding-top: 4px;
}
.xp h3 {
	font-size: var(--step-1);
}
.xp__when {
	color: var(--ink-2);
	font-size: var(--step--1);
	margin-block: 4px 6px;
}
.xp__text {
	max-width: 36rem;
}
</style>
