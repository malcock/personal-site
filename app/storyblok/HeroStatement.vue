<script setup>
defineProps({ blok: Object });
</script>

<template>
	<section v-editable="blok" class="hero wrap" id="top">
		<p v-if="blok.eyebrow" class="label hero__eyebrow">{{ blok.eyebrow }}</p>
		<h1 class="hero__statement" v-html="emphasise(blok.statement)"></h1>
		<div class="hero__foot">
			<p v-if="blok.sub" class="hero__sub">{{ blok.sub }}</p>
			<div class="hero__side">
				<p v-if="blok.availability" class="hero__avail">{{ blok.availability }}</p>
				<p v-if="blok.links?.length" class="hero__acts">
					<StoryblokComponent v-for="(l, i) in blok.links" :key="l._uid" :blok="l" :class="{ btn: i === 0 }" />
				</p>
			</div>
		</div>
	</section>
</template>

<style scoped>
/* Fills the first screen under the header: label at the top, statement in the middle, intro on the bottom rule. */
.hero {
	min-height: calc(100svh - 88px);
	display: grid;
	grid-template-rows: auto 1fr auto;
	gap: clamp(24px, 4vh, 48px);
	padding-block: clamp(24px, 6vh, 64px) clamp(28px, 5vh, 56px);
}
.hero__statement {
	align-self: center;
	font-size: clamp(3.25rem, 11vw, 5.75rem);
	line-height: 1;
	letter-spacing: -0.045em;
	max-width: 13ch;
}
.hero__foot {
	display: grid;
	grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
	gap: 20px clamp(32px, 6vw, 96px);
	border-top: 4px solid var(--ink);
	padding-top: 20px;
}
.hero__sub {
	font-size: clamp(1.125rem, 1.5vw, 1.35rem);
	line-height: 1.5;
	max-width: 36em;
}
.hero__side {
	display: grid;
	gap: 16px;
	align-content: start;
	justify-items: start;
}
.hero__avail {
	color: var(--ink-2);
	font-size: var(--text-dense);
}
.hero__acts {
	display: flex;
	flex-wrap: wrap;
	gap: 12px 24px;
	align-items: center;
}
@media (max-width: 820px) {
	.hero {
		min-height: calc(100svh - 120px);
	}
	.hero__foot {
		grid-template-columns: 1fr;
	}
}
</style>
