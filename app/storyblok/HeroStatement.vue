<script setup>
const props = defineProps({ blok: Object });
const img = computed(() => assetImg(props.blok.image, [600, 900, 1400]));
const artHref = computed(() => linkHref(props.blok.image_link));
</script>

<template>
	<section v-editable="blok" class="hero wrap" :class="{ 'hero--art': img }" id="top">
		<div class="hero__text">
			<p v-if="blok.eyebrow" class="label">{{ blok.eyebrow }}</p>
			<h1 class="hero__statement brush" v-html="emphasise(blok.statement)"></h1>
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
	padding-block: calc(var(--w) * 0.056) calc(var(--w) * 0.057);
}
.hero--art {
	display: grid;
	grid-template-columns: 53% 47%;
	align-items: center;
}
.hero__text {
	position: relative;
	z-index: 1;
}
.hero__statement {
	font-size: calc(var(--w) * 0.0615);
	line-height: 1.01;
	letter-spacing: -0.065em;
	margin-left: -0.047em;
	max-width: 11.5ch;
}
.hero__statement :deep(.red)::after {
	height: 0.27em;
	bottom: -0.285em;
}
.hero__sub {
	font-size: clamp(1.125rem, 1.51vw, 1.5rem);
	line-height: 1.45;
	letter-spacing: -0.032em;
	max-width: 25em;
	margin-block: 2.07em 1.5em;
}
.hero__avail {
	color: var(--ink-2);
	font-size: var(--text-dense);
	margin-bottom: 1.5em;
}
.hero__acts {
	display: flex;
	flex-wrap: wrap;
	gap: 16px 1.85rem;
	align-items: center;
}
.hero__acts .btn {
	padding: 0.84em 1.46em;
}
/* The artwork runs a little past its column. */
.hero__art {
	width: 108%;
	margin: -3% 0 0 -5%;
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
	font-size: 0.98rem;
	letter-spacing: -0.026em;
	margin-top: -0.5rem;
}
.hero__art a:hover figcaption {
	text-decoration: underline;
	text-decoration-color: var(--fire);
	text-decoration-thickness: 2px;
	text-underline-offset: 0.29em;
}
@media (max-width: 820px) {
	.hero {
		padding-block: 2.6rem;
	}
	.hero--art {
		grid-template-columns: minmax(0, 1fr);
	}
	.hero__statement {
		font-size: calc(var(--w) * 0.116);
	}
	.hero__sub {
		font-size: clamp(1.065rem, 3.5vw, 1.4rem);
		max-width: 30em;
		margin-block: 1.76em 1.28em;
	}
	.hero__acts .btn {
		font-size: 1rem;
		padding: 0.83em 1.16em;
	}
	.hero__art {
		width: min(100%, 540px);
		margin: 1.6rem auto 0;
	}
	.hero__art figcaption {
		font-size: 0.89rem;
	}
}
</style>

<style>
/* The hero's own spacing leads up to the rule, so the section after it adds none. */
.hero + .ruled {
	padding-top: 0;
	scroll-margin-top: 24px;
}
</style>
