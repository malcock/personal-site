<script setup>
/** One image from the CMS, sized from the dimensions Storyblok puts in the asset URL. */
const props = defineProps({ blok: Object });
const src = computed(() => props.blok?.image?.filename || '');
const size = computed(() => {
	const m = src.value.match(/\/(\d+)x(\d+)\//);
	return m ? { width: Number(m[1]), height: Number(m[2]) } : {};
});
const alt = computed(() => props.blok?.alt || props.blok?.image?.alt || '');
</script>

<template>
	<figure v-if="src" v-editable="blok" class="fig">
		<!-- Capped at the image's own width, so small images are never scaled up and blurred. -->
		<img
			:src="src"
			:alt="alt"
			v-bind="size"
			:style="size.width ? { maxWidth: `${size.width}px` } : undefined"
			loading="lazy"
			decoding="async"
		/>
		<figcaption v-if="blok.caption" class="fig__cap">{{ blok.caption }}</figcaption>
	</figure>
</template>

<style scoped>
.fig {
	margin: 0;
	display: grid;
	gap: 12px;
	max-width: 61rem;
}
.fig img {
	display: block;
	width: 100%;
	height: auto;
	border-radius: 4px;
	background: var(--paper-2);
}
.fig__cap {
	color: var(--ink-2);
	font-size: var(--step--1);
	max-width: var(--measure);
}
</style>
