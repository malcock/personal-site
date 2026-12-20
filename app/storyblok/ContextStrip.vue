<script setup>
defineProps({ blok: Object });
</script>

<template>
	<dl v-editable="blok" class="strip">
		<StoryblokComponent v-for="s in blok.items" :key="s._uid" :blok="s" />
	</dl>
</template>

<style scoped>
.strip {
	margin: 0;
	display: flex;
	flex-wrap: wrap;
	gap: 16px 56px;
	border-block: 1px solid var(--rule);
	padding-block: 18px;
}
</style>
