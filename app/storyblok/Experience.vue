<script setup>
defineProps({ blok: Object });
</script>

<template>
	<section v-editable="blok" class="sec wrap ruled" :id="anchorIds(blok.anchor)[0]">
		<AnchorPoints :anchor="blok.anchor" />
		<div class="split">
			<SectionHead :heading="blok.heading" />
			<div>
				<ol class="jobs">
					<StoryblokComponent v-for="j in blok.items" :key="j._uid" :blok="j" />
				</ol>
				<p v-for="l in blok.links" :key="l._uid" class="jobs__more"><StoryblokComponent :blok="l" class="more" /></p>
			</div>
		</div>
	</section>
</template>

<style scoped>
.jobs {
	list-style: none;
	margin: 0;
	padding: 0;
	max-width: 46rem;
}
.jobs__more {
	margin-top: 24px;
}
</style>
