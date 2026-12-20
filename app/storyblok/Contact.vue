<script setup>
defineProps({ blok: Object });
</script>

<template>
	<section v-editable="blok" class="contact" :id="blok.anchor || undefined">
		<div class="wrap contact__inner">
			<h2>{{ blok.heading }}</h2>
			<p v-if="blok.text">{{ blok.text }}</p>
			<a v-if="blok.email" :href="`mailto:${blok.email}`" class="btn">{{ blok.email }}</a>
			<p v-if="blok.links?.length" class="contact__links">
				<StoryblokComponent v-for="l in blok.links" :key="l._uid" :blok="l" />
			</p>
		</div>
	</section>
</template>

<style scoped>
.contact {
	background: var(--ink);
	color: #fff;
	margin-top: clamp(80px, 14vh, 140px);
}
.contact__inner {
	padding-block: clamp(56px, 10vh, 96px);
	display: grid;
	gap: 20px;
	justify-items: start;
}
.contact h2 {
	font-size: clamp(1.8rem, 3vw, 2.5rem);
}
.contact p {
	max-width: 36rem;
}
.contact .btn {
	background: #fff;
	color: var(--ink);
	overflow-wrap: anywhere;
}
.contact .btn:hover {
	background: #dfe5f0;
}
.contact__links {
	display: flex;
	flex-wrap: wrap;
	gap: 8px 24px;
}
.contact :focus-visible {
	outline-color: #fff;
}
</style>
