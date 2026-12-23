<script setup>
/** The opening of a case study or article: breadcrumb, large heading, intro and an optional picture. */
const props = defineProps({
	/** Where the breadcrumb goes back to: { to, label }. */
	back: { type: Object, required: true },
	current: String,
	/** Accepts *word* for the underline and line breaks. */
	heading: String,
	intro: String,
	image: Object,
	/** cutout: artwork with a clear background. photo: a plain picture. sheets: a screenshot on a stack of paper. */
	imageStyle: String,
	/** large, medium, small or long, for headings with wider lines. */
	size: String,
});
const img = computed(() => assetImg(props.image, [600, 900, 1400]));
const look = computed(() => (['cutout', 'sheets'].includes(props.imageStyle) ? props.imageStyle : 'photo'));
</script>

<template>
	<nav class="crumbs" aria-label="Breadcrumb">
		<NuxtLink :to="back.to">{{ back.label }}</NuxtLink>
		<span v-if="current" aria-current="page"><slot name="current">{{ current }}</slot></span>
	</nav>
	<header class="phero" :class="[`phero--${size || 'large'}`, { 'phero--art': img }]">
		<div class="phero__text">
			<h1 class="brush" v-html="emphasise(heading)"></h1>
			<p v-if="intro" class="phero__intro">{{ intro }}</p>
			<slot />
		</div>
		<div v-if="img" class="phero__image" :class="`phero__image--${look}`">
			<div :class="{ sheets: look === 'sheets' }">
				<img v-bind="img" :alt="image.alt || ''" sizes="(max-width: 820px) 90vw, 46vw" fetchpriority="high" />
			</div>
		</div>
	</header>
</template>

<style scoped>
.crumbs {
	display: flex;
	align-items: baseline;
	gap: 1.05em;
	margin-top: clamp(22px, 2.15vw, 36px);
	font-size: clamp(0.92rem, 1.13vw, 1.15rem);
	letter-spacing: -0.033em;
}
.crumbs a {
	color: var(--ink-2);
	text-decoration: none;
	white-space: nowrap;
}
.crumbs a:hover {
	text-decoration: underline;
	text-decoration-color: var(--fire);
}
.crumbs span {
	display: flex;
	align-items: baseline;
	gap: 1em;
	font-weight: 700;
}
/* The same two leaning strokes as the section headings. */
.crumbs span::before {
	content: "";
	flex: 0 0 0.5em;
	height: 0.82em;
	transform: skew(-22deg) translateY(0.05em);
	background: linear-gradient(90deg, var(--fire) 0 39%, transparent 39% 60%, var(--fire) 60%);
}
.phero {
	--size: 0.068;
	padding-block: calc(var(--w) * 0.023) calc(var(--w) * 0.049);
}
.phero--medium {
	--size: 0.063;
}
.phero--small {
	--size: 0.059;
}
.phero--long {
	--size: 0.051;
}
.phero--art {
	display: grid;
	grid-template-columns: 47% 51%;
	justify-content: space-between;
	align-items: center;
}
.phero__text {
	position: relative;
	z-index: 1;
}
h1 {
	font-size: calc(var(--w) * var(--size));
	line-height: 1.035;
	letter-spacing: -0.065em;
	margin-left: -0.047em;
	text-wrap: initial;
}
.phero:not(.phero--art) h1 {
	max-width: 16ch;
}
.phero__intro {
	font-size: clamp(1.06rem, 1.55vw, 1.55rem);
	line-height: 1.44;
	letter-spacing: -0.032em;
	margin-top: 1.94em;
	max-width: min(93%, 27em);
}
.phero__image img {
	display: block;
	width: 100%;
	height: auto;
}
/* Artwork with a clear background runs a little past its column. */
.phero__image--cutout img {
	width: 108%;
	max-width: none;
	margin-left: -4%;
}
.phero__image--sheets {
	aspect-ratio: 1.36;
	display: grid;
	align-items: center;
	overflow: hidden;
	container-type: inline-size;
	background: #dddfab radial-gradient(#2224 0.7px, transparent 1px) 0 0 / 6px 6px;
}
.sheets {
	position: relative;
	isolation: isolate;
	width: 87%;
	margin: auto;
	transform: rotate(-5deg);
}
.sheets::before,
.sheets::after {
	content: "";
	position: absolute;
	inset: 0;
	z-index: -2;
	background: var(--fire);
	transform: rotate(13deg);
	box-shadow: 0 0.7cqw 1cqw #1c160b30;
}
.sheets::after {
	z-index: -1;
	background: var(--ink);
	transform: rotate(6deg);
}
.sheets img {
	border: 1.5cqw solid #fff;
	box-shadow: 0 0.7cqw 1.7cqw #1c160b4d;
}
@media (max-width: 820px) {
	.crumbs {
		font-size: 0.875rem;
		gap: 10px;
	}
	.crumbs span {
		gap: 10px;
	}
	.phero {
		--size: 0.14;
		padding-block: 2.1rem;
	}
	.phero--medium {
		--size: 0.13;
	}
	.phero--small {
		--size: 0.12;
	}
	.phero--long {
		--size: 0.108;
	}
	.phero--art {
		grid-template-columns: minmax(0, 1fr);
		gap: 32px;
	}
	h1 {
		font-size: min(calc(var(--w) * var(--size)), 5.5rem);
	}
	.phero__intro {
		margin-top: 1.8em;
		max-width: 40ch;
		font-size: clamp(1.08rem, 3.35vw, 1.33rem);
	}
	.phero__image {
		width: min(100%, 560px);
		justify-self: center;
	}
	.phero__image--cutout img {
		width: 100%;
		margin: 0;
	}
}
</style>
