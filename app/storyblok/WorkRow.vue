<script setup>
const props = defineProps({ blok: Object });
const href = computed(() => storyPath(props.blok.case));
const name = computed(() => props.blok.client || props.blok.case?.content?.title || props.blok.case?.name);
</script>

<template>
	<li v-editable="blok" class="wrow" :id="caseAnchor(blok.case)">
		<span class="wrow__client">{{ name }}</span>
		<h3 class="wrow__title">
			<NuxtLink v-if="href" :to="href">{{ blok.heading }}</NuxtLink>
			<template v-else>{{ blok.heading }}</template>
		</h3>
		<span v-if="blok.note" class="wrow__note">{{ blok.note }}</span>
	</li>
</template>

<style scoped>
.wrow {
	position: relative;
	display: grid;
	grid-template-columns: minmax(0, 3fr) minmax(0, 6fr) minmax(0, 3fr);
	gap: 4px var(--col-gap);
	align-items: baseline;
	padding-block: 18px;
	border-top: 1px solid var(--rule);
}
.wrow__client,
.wrow__note {
	font-size: var(--text-dense);
}
.wrow__note {
	text-align: right;
	color: var(--ink-2);
}
.wrow__title {
	font-size: var(--text-lg);
}
.wrow__title a {
	text-decoration: none;
}
.wrow__title a::after {
	content: "";
	position: absolute;
	inset: 0;
}
.wrow:hover .wrow__title a {
	text-decoration: underline;
	text-decoration-color: var(--fire);
	text-decoration-thickness: 3px;
}
@media (max-width: 820px) {
	.wrow {
		grid-template-columns: 1fr;
	}
	.wrow__note {
		text-align: left;
	}
}
</style>
