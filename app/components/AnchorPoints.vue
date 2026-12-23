<script setup>
/**
 * Extra jump targets for a section. An anchor field can list several ids separated by spaces:
 * the section takes the first and these spans take the rest, so old links keep working.
 */
defineProps({ anchor: String });
</script>

<template>
	<span v-for="id in anchorIds(anchor).slice(1)" :id="id" :key="id" class="anchor" aria-hidden="true"></span>
</template>

<style scoped>
.anchor {
	position: absolute;
	top: 0;
}
</style>
