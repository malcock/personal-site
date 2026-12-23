<script setup>
/** Two feeds side by side, such as Writing and Lab. */
defineProps({ blok: Object });
</script>

<template>
	<div v-editable="blok" class="sec wrap ruled">
		<div class="pair">
			<StoryblokComponent v-for="f in blok.feeds" :key="f._uid" :blok="f" compact />
		</div>
	</div>
</template>

<style scoped>
.pair {
	display: grid;
	grid-template-columns: repeat(2, minmax(0, 1fr));
	gap: 64px clamp(32px, 5vw, 80px);
}
@media (max-width: 820px) {
	.pair {
		grid-template-columns: 1fr;
	}
}
</style>
