<script setup>
const props = defineProps({ blok: Object });
const href = computed(() => storyPath(props.blok.case));
const img = computed(() => assetImg(props.blok.image));
</script>

<template>
	<article v-editable="blok" class="card" :id="caseAnchor(blok.case)">
		<div v-if="img" class="card__pic" :class="{ 'card__pic--tilt': blok.image_style === 'tilt' }">
			<img
				v-bind="img"
				:alt="blok.image_alt || blok.image?.alt || ''"
				sizes="(max-width: 820px) 90vw, 30vw"
				loading="lazy"
				decoding="async"
			/>
		</div>
		<h3 class="card__title">
			<NuxtLink v-if="href" :to="href">{{ blok.heading }}</NuxtLink>
			<template v-else>{{ blok.heading }}</template>
		</h3>
		<p>{{ blok.text }}</p>
		<p v-if="blok.image_note" class="card__note">{{ blok.image_note }}</p>
	</article>
</template>

<style scoped>
.card {
	position: relative;
	display: grid;
	gap: 10px;
	align-content: start;
}
.card__pic {
	aspect-ratio: 700 / 478;
	overflow: hidden;
	background: var(--paper-2);
	margin-bottom: 8px;
}
.card__pic img {
	display: block;
	width: 100%;
	height: 100%;
	object-fit: cover;
}
/* For wide screenshots: shown at an angle on a tint, cropped to the part worth reading. */
.card__pic--tilt {
	background: #efc9cb;
}
.card__pic--tilt img {
	width: 150%;
	height: auto;
	max-width: none;
	transform: translate(9%, 13%) rotate(7deg);
	transform-origin: 0 0;
	border-radius: 6px;
	box-shadow: 0 12px 40px rgb(60 20 25 / 0.18);
}
.card__title {
	font-size: var(--step-2);
	line-height: 1.12;
	letter-spacing: -0.045em;
}
.card__title a {
	text-decoration: none;
}
/* The whole card is the link's target; the title is its name. */
.card__title a::after {
	content: "";
	position: absolute;
	inset: 0;
}
.card:hover .card__title a {
	text-decoration: underline;
	text-decoration-color: var(--fire);
	text-decoration-thickness: 3px;
}
.card__note {
	color: var(--ink-2);
	font-size: var(--step--1);
}
</style>
