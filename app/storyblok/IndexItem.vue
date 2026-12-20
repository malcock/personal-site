<script setup>
const props = defineProps({ blok: Object });
const discipline = useDisciplines();
const href = computed(() => linkHref(props.blok.link));
const external = computed(() => isExternal(href.value));
</script>

<template>
	<li v-editable="blok" class="item row">
		<p class="item__years">{{ blok.years }}</p>
		<div class="item__main">
			<h4 class="item__title">
				<a v-if="href" :href="href" :target="external ? '_blank' : undefined" :rel="external ? 'noopener' : undefined"
					>{{ blok.title }}<span v-if="external" aria-hidden="true"> ↗</span></a
				>
				<template v-else>{{ blok.title }}</template>
			</h4>
			<p class="item__line">{{ blok.line }}</p>
			<ul v-if="blok.tags?.length" class="chips item__tags" aria-label="Disciplines">
				<li v-for="t in blok.tags" :key="t" class="chip">{{ discipline(t) }}</li>
			</ul>
		</div>
	</li>
</template>

<style scoped>
.item {
	padding-block: 20px;
}
.item__years {
	color: var(--ink-2);
	font-variant-numeric: tabular-nums;
}
.item__main {
	display: grid;
	gap: 4px;
	max-width: var(--measure);
}
.item__title {
	font-size: var(--step-0);
	letter-spacing: 0;
}
.item__tags {
	margin-top: 8px;
}
@media (max-width: 820px) {
	.item {
		gap: 2px;
	}
}
</style>
