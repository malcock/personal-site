<script setup>
import { lifecycle } from '~/data/lifecycle';
import { applyHomeOverrides, lifecycleSlot } from '~/data/overrides';

const props = defineProps({ blok: Object, story: Object });
const isHome = computed(() => props.story?.full_slug === 'home');
const opensWithHero = computed(() => props.blok?.body?.[0]?.component === 'hero_statement');
const body = computed(() => {
	const raw = props.blok?.body ?? [];
	return isHome.value ? applyHomeOverrides(raw) : raw;
});
/** The lifecycle table comes from local data until the home story has its own block. */
const localLifecycle = computed(() =>
	isHome.value && !body.value.some((b) => b.component === 'lifecycle') ? lifecycle : null,
);
const slot = computed(() => (localLifecycle.value ? lifecycleSlot(body.value) : -1));
</script>

<template>
	<main v-editable="blok" :class="{ home: isHome }">
		<header v-if="!opensWithHero" class="wrap page-title">
			<h1>{{ story?.name }}</h1>
			<p v-if="blok.seo_description" class="page-title__lede">{{ blok.seo_description }}</p>
		</header>
		<template v-for="(b, i) in body" :key="b._uid">
			<StoryblokComponent :blok="b" />
			<Lifecycle v-if="i === slot" :blok="localLifecycle" />
		</template>
	</main>
</template>

<style scoped>
.page-title {
	padding-block: clamp(36px, 7vh, 76px) 0;
	display: grid;
	gap: 16px;
}
.page-title h1 {
	font-size: var(--step-4);
	max-width: 20em;
}
.page-title__lede {
	font-size: var(--text-lg);
	color: var(--ink-2);
	max-width: var(--measure);
}
</style>
