<script setup>
/** Essence, highlights, tools and case links for one role in the CV. */
const props = defineProps({ role: { type: Object, required: true } });
const c = computed(() => props.role.content ?? {});
const cases = computed(() => (c.value.cases ?? []).filter((x) => x && typeof x === 'object'));
</script>

<template>
	<p v-if="c.essence">{{ c.essence }}</p>
	<div v-if="c.highlights?.content?.length" class="prose rb__hl">
		<StoryblokRichText :doc="c.highlights" />
	</div>
	<p v-if="c.tools" class="rb__tools">{{ c.tools }}</p>
	<p v-if="cases.length" class="rb__cases">
		<NuxtLink v-for="x in cases" :key="x.uuid" :to="storyPath(x)">{{ x.content?.title || x.name }} case</NuxtLink>
	</p>
</template>

<style scoped>
.rb__hl {
	font-size: var(--text-dense);
}
.rb__tools {
	color: var(--ink-2);
	font-size: var(--text-dense);
}
.rb__cases {
	display: flex;
	flex-wrap: wrap;
	gap: 4px 20px;
	font-size: var(--text-dense);
}
</style>
