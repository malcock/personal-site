<script setup>
const props = defineProps({ error: Object });
const missing = computed(() => props.error?.statusCode === 404);
useHead({ title: missing.value ? 'Not found · Martin Alcock' : 'Error · Martin Alcock' });
</script>

<template>
	<NuxtLayout>
		<main class="wrap err">
			<p class="label">{{ error?.statusCode }}</p>
			<h1>{{ missing ? 'Nothing built here' : 'Something broke' }}</h1>
			<p>{{ missing ? "This page doesn't exist, or it moved." : 'Try again in a moment.' }}</p>
			<p><NuxtLink to="/">Back to the work</NuxtLink></p>
		</main>
	</NuxtLayout>
</template>

<style scoped>
.err {
	display: grid;
	gap: 12px;
	justify-items: start;
	padding-block: clamp(56px, 10vh, 120px) 40px;
}
.err h1 {
	font-size: var(--step-4);
}
</style>
