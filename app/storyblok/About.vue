<script setup>
defineProps({ blok: Object });
</script>

<template>
	<section v-editable="blok" class="sec wrap ruled" :id="anchorIds(blok.anchor)[0]">
		<AnchorPoints :anchor="blok.anchor" />
		<div class="split">
			<SectionHead :heading="blok.heading" />
			<div class="about">
				<p v-if="blok.statement" class="about__statement">{{ blok.statement }}</p>
				<p v-for="(line, i) in lines(blok.text)" :key="i">{{ line }}</p>
				<p v-for="l in blok.links" :key="l._uid"><StoryblokComponent :blok="l" class="more" /></p>
			</div>
		</div>
	</section>
</template>

<style scoped>
.about {
	display: grid;
	gap: 20px;
	max-width: 36rem;
	font-size: clamp(1.0625rem, 1.35vw, 1.25rem);
	line-height: 1.55;
}
.about__statement {
	font-weight: 700;
	font-size: clamp(1.9rem, 3.4vw, 3rem);
	line-height: 1.08;
	letter-spacing: -0.05em;
	text-wrap: balance;
	margin-bottom: 4px;
	max-width: 14em;
}
</style>
