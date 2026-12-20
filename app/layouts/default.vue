<script setup>
const nav = [
	{ label: 'Work', href: '/#work' },
	{ label: 'How I work', href: '/#approach' },
	{ label: 'CV', href: '/#cv' },
	{ label: 'Contact', href: '/#contact' },
];
const year = new Date().getFullYear();
</script>

<template>
	<a class="skip" href="#content">Skip to content</a>
	<header class="top wrap">
		<NuxtLink to="/" class="top__name">Martin Alcock</NuxtLink>
		<nav aria-label="Main">
			<NuxtLink v-for="item in nav" :key="item.href" :to="item.href">{{ item.label }}</NuxtLink>
		</nav>
	</header>
	<div id="content">
		<slot />
	</div>
	<footer class="foot">
		<div class="wrap foot__inner">
			<span>© {{ year }} Martin Alcock, Sheffield</span>
			<span>Built with Nuxt and Storyblok. Flat HTML on Cloudflare.</span>
		</div>
	</footer>
</template>

<style scoped>
.skip {
	position: absolute;
	left: -9999px;
	top: 8px;
	z-index: 100;
	background: var(--ink);
	color: var(--paper);
	padding: 10px 14px;
}
.skip:focus {
	left: 8px;
}
.top {
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	align-items: center;
	gap: 4px 28px;
	padding-block: 24px;
}
.top__name {
	font-weight: 600;
	text-decoration: none;
}
nav {
	display: flex;
	flex-wrap: wrap;
	gap: 0 28px;
}
nav a {
	text-decoration: none;
	padding-block: 8px;
}
nav a:hover {
	text-decoration: underline;
}
@media (max-width: 820px) {
	nav {
		width: 100%;
		justify-content: space-between;
		gap: 0 12px;
	}
}
.foot {
	margin-top: clamp(80px, 14vh, 140px);
	border-top: 1px solid var(--rule);
	color: var(--ink-2);
	font-size: var(--step--1);
}
/* When the page ends on the contact band, the footer joins it. */
#content:has(> main > .contact:last-child) + .foot {
	margin-top: 0;
	border-top: 1px solid #2c3a55;
	background: var(--ink);
	color: #b7c0d1;
}
.foot__inner {
	display: flex;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 8px 24px;
	padding-block: 20px 28px;
}
</style>
