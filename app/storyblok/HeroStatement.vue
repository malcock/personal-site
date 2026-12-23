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
				<figcaption v-if="blok.image_caption">
					<span>{{ blok.image_caption }}</span>
					<svg v-if="artHref" viewBox="0 0 44 24" aria-hidden="true">
						<path d="M2 15C12 9 25 8 40 12M30 3C34 7 37 10 41 12C36 14 32 17 29 21" />
					</svg>
				</figcaption>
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
/* Handwritten, to match the lettering inside the artwork. Sized from the picture so it stays on one line. */
.hero__art {
	container-type: inline-size;
}
.hero__art figcaption {
	display: flex;
	justify-content: center;
	align-items: center;
	gap: 0.4em;
	font-family: Caveat, cursive;
	font-weight: 700;
	font-size: clamp(1rem, 5.6cqi, 2rem);
	line-height: 1.1;
	margin-top: -0.2rem;
	rotate: -2deg;
}
.hero__art figcaption span {
	position: relative;
}
.hero__art a figcaption span::after {
	content: "";
	position: absolute;
	left: 0;
	bottom: -0.3em;
	width: 100%;
	height: 0.26em;
	background: var(--fire);
	mask: var(--stroke) 0 0 / 100% 100% no-repeat;
}
.hero__art figcaption svg {
	flex: none;
	width: 1.35em;
	fill: none;
	stroke: currentColor;
	stroke-width: 3;
	stroke-linecap: round;
	stroke-linejoin: round;
	transition: translate 0.2s;
}
.hero__art a:hover figcaption svg {
	translate: 0.25em 0;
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
}
</style>

<style>
/* The hero's own spacing leads up to the rule, so the section after it adds none. */
.hero + .ruled {
	padding-top: 0;
	scroll-margin-top: 24px;
}
</style>
