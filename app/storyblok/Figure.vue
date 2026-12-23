<script setup>
/** One image from the CMS, sized from the dimensions Storyblok puts in the asset URL. */
const props = defineProps({ blok: Object });
const src = computed(() => props.blok?.image?.filename || '');
const size = computed(() => {
	const m = src.value.match(/\/(\d+)x(\d+)\//);
	return m ? { width: Number(m[1]), height: Number(m[2]) } : {};
});
/** Two screenshots in one picture, side by side: full page width, and stacked on phones. */
const pair = computed(() => size.value.width / size.value.height >= 3);
const alt = computed(() => props.blok?.alt || props.blok?.image?.alt || '');
</script>

<template>
	<figure v-if="src" v-editable="blok" class="fig" :class="{ 'fig--pair': pair }">
		<!-- Capped at the image's own width, so small images are never scaled up and blurred. -->
		<img
			:src="src"
			:alt="alt"
			v-bind="size"
			:style="size.width ? { maxWidth: `${size.width}px` } : undefined"
			loading="lazy"
			decoding="async"
		/>
		<div v-if="pair" class="fig__stack">
			<img :src="src" :alt="alt" loading="lazy" decoding="async" />
			<img :src="src" alt="" loading="lazy" decoding="async" />
		</div>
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
.fig--pair {
	max-width: none;
	margin-left: calc(-1 * var(--cs-indent, 0px));
}
.fig__stack {
	display: none;
}
@media (max-width: 820px) {
	.fig--pair > img {
		display: none;
	}
	.fig__stack {
		display: grid;
		gap: 12px;
	}
	.fig__stack img {
		aspect-ratio: 16 / 10;
		object-fit: cover;
		object-position: left;
	}
	.fig__stack img + img {
		object-position: right;
	}
}
.fig__cap {
	color: var(--ink-2);
	font-size: var(--step--1);
	max-width: var(--measure);
}
</style>
