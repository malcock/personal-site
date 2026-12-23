<script setup>
/** The end of a case or article: one or two related pages, then the CV and contact details. */
defineProps({ items: { type: Array, default: () => [] } });
</script>

<template>
	<section class="related">
		<template v-if="items?.length">
			<h2 class="related__title slashes">Related</h2>
			<ul class="related__rows">
				<StoryblokComponent v-for="r in items" :key="r._uid" :blok="r" />
			</ul>
		</template>
		<p class="related__links">
			<NuxtLink to="/cv">Read my CV</NuxtLink>
			<NuxtLink to="/#contact">Get in touch</NuxtLink>
		</p>
	</section>
</template>

<style scoped>
.related {
	margin-block: clamp(64px, 8vw, 104px) clamp(48px, 6vw, 80px);
	padding-top: 32px;
	border-top: 2px solid var(--ink);
}
.related__title {
	margin-bottom: 24px;
	font-size: var(--step-2);
}
.related__rows {
	list-style: none;
	margin: 0 0 28px;
	padding: 0;
	border-bottom: 1px solid var(--rule);
}
.related__links {
	display: flex;
	flex-wrap: wrap;
	gap: 12px 28px;
	font-weight: 700;
}
</style>
