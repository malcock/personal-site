<script setup>
const props = defineProps({ blok: Object });
const img = computed(() => assetImg(props.blok.image, [600, 900, 1400]));
const artHref = computed(() => linkHref(props.blok.image_link));
</script>

<template>
	<section v-editable="blok" class="hero wrap" :class="{ 'hero--art': img }" id="top">
		<div class="hero__text">
			<p v-if="blok.eyebrow" class="label">{{ blok.eyebrow }}</p>
			<h1 class="hero__statement" v-html="emphasise(blok.statement)"></h1>
			<p v-if="blok.sub" class="hero__sub">{{ blok.sub }}</p>
			<p v-if="blok.availability" class="hero__avail">{{ blok.availability }}</p>
			<p v-if="blok.links?.length" class="hero__acts">
				<StoryblokComponent v-for="(l, i) in blok.links" :key="l._uid" :blok="l" :class="i === 0 ? 'btn' : 'more'" />
			</p>
		</div>
		<figure v-if="img" class="hero__art">
			<component :is="artHref ? 'a' : 'div'" :href="artHref">
				<img
					v-bind="img"
					:alt="blok.image_alt || blok.image?.alt || ''"
					sizes="(max-width: 820px) 90vw, 45vw"
					fetchpriority="high"
				/>
				<figcaption v-if="blok.image_caption">{{ blok.image_caption }}</figcaption>
			</component>
		</figure>
	</section>
</template>

<style scoped>
.hero {
	padding-block: clamp(32px, 6vh, 72px) clamp(16px, 4vh, 40px);
}
.hero--art {
	display: grid;
	grid-template-columns: minmax(0, 53fr) minmax(0, 47fr);
	gap: 32px clamp(24px, 3vw, 48px);
	align-items: center;
}
.hero__text {
	display: grid;
	gap: 24px;
	justify-items: start;
}
.hero__statement {
	font-size: clamp(2.7rem, 5.9vw, 5.75rem);
	line-height: 1;
	letter-spacing: -0.065em;
	max-width: 11.5ch;
	/* Room for the underline below the last line. */
	padding-bottom: 0.2em;
}
/* *Emphasised* words get a brush stroke, set low enough to clear descenders. */
.hero__statement :deep(.red) {
	position: relative;
	display: inline-block;
	white-space: nowrap;
}
.hero__statement :deep(.red)::after {
	content: "";
	position: absolute;
	left: 0;
	right: -0.1em;
	top: 1.11em;
	height: 0.13em;
	background: var(--fire);
	clip-path: polygon(0 62%, 30% 22%, 64% 4%, 100% 26%, 97% 40%, 66% 30%, 40% 46%, 78% 62%, 76% 78%, 36% 74%, 2% 84%);
}
.hero__sub {
	font-size: clamp(1.125rem, 1.45vw, 1.35rem);
	line-height: 1.5;
	letter-spacing: -0.015em;
	max-width: 29em;
}
.hero__avail {
	color: var(--ink-2);
	font-size: var(--text-dense);
}
.hero__acts {
	display: flex;
	flex-wrap: wrap;
	gap: 16px 28px;
	align-items: center;
}
.hero__art {
	margin: 0;
}
.hero__art a {
	display: block;
	text-decoration: none;
}
.hero__art img {
	display: block;
	width: 100%;
	height: auto;
}
.hero__art figcaption {
	text-align: center;
	font-size: var(--text-dense);
	margin-top: 4px;
}
.hero__art a figcaption {
	text-decoration: underline;
	text-decoration-color: var(--rule);
	text-underline-offset: 0.35em;
}
.hero__art a:hover figcaption {
	text-decoration-color: var(--fire);
}
@media (max-width: 820px) {
	.hero--art {
		grid-template-columns: 1fr;
	}
}
</style>
