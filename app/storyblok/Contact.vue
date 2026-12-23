<script setup>
defineProps({ blok: Object });
</script>

<template>
	<section v-editable="blok" class="contact" :id="blok.anchor || undefined">
		<div class="wrap contact__inner">
			<h2>{{ blok.heading }}</h2>
			<div class="contact__main">
				<p v-if="blok.text">{{ blok.text }}</p>
				<p v-if="blok.email">
					<a :href="`mailto:${blok.email}`" class="contact__email">{{ blok.email }}</a>
				</p>
				<p v-if="blok.links?.length" class="contact__links">
					<StoryblokComponent v-for="l in blok.links" :key="l._uid" :blok="l" />
				</p>
			</div>
		</div>
	</section>
</template>

<style scoped>
.contact {
	background: var(--ink);
	color: var(--paper);
	margin-top: clamp(80px, 14vh, 140px);
}
.contact__inner {
	padding-block: clamp(56px, 9vh, 88px);
	display: grid;
	grid-template-columns: minmax(0, 55fr) minmax(0, 45fr);
	gap: 28px var(--col-gap);
}
.contact h2 {
	color: var(--fire);
	font-size: clamp(2.5rem, 5.6vw, 5rem);
	line-height: 1;
	letter-spacing: -0.06em;
}
.contact__main {
	display: grid;
	gap: 24px;
	align-content: start;
	max-width: 34rem;
	font-size: clamp(1.0625rem, 1.35vw, 1.25rem);
}
.contact__email {
	font-weight: 700;
	overflow-wrap: anywhere;
	text-underline-offset: 0.35em;
}
.contact__links {
	display: flex;
	flex-wrap: wrap;
	gap: 8px 24px;
	font-size: var(--text-dense);
}
.contact :focus-visible {
	outline-color: var(--paper);
}
@media (max-width: 820px) {
	.contact__inner {
		grid-template-columns: 1fr;
	}
}
@media print {
	.contact {
		background: none;
		color: inherit;
		margin-top: 0;
	}
}
</style>
