<script setup>
const nav = [
	{ label: 'Work', href: '/#work' },
	{ label: 'About', href: '/#about' },
	{ label: 'Writing', href: '/writing' },
	{ label: 'Lab', href: '/lab' },
	{ label: 'CV', href: '/cv' },
];
const year = new Date().getFullYear();
const open = ref(false);
const toggle = ref(null);
const route = useRoute();
const contact = useContact();
/** The home story holds the contact block itself. */
const isHome = computed(() => route.path === '/');
watch(() => route.fullPath, () => (open.value = false));

function onEscape() {
	if (!open.value) return;
	open.value = false;
	toggle.value?.focus();
}
</script>

<template>
	<a class="skip" href="#content">Skip to content</a>
	<header class="top" @keydown.esc="onEscape">
		<div class="wrap">
			<div class="top__bar">
				<NuxtLink to="/" class="top__name"><SiteMark />Martin Alcock</NuxtLink>
				<button
					ref="toggle"
					type="button"
					class="top__toggle"
					:aria-expanded="open"
					aria-controls="main-nav"
					@click="open = !open"
				>
					{{ open ? 'Close' : 'Menu' }}
				</button>
				<nav id="main-nav" aria-label="Main" :class="{ open }">
					<NuxtLink v-for="item in nav" :key="item.href" :to="item.href" @click="open = false">{{ item.label }}</NuxtLink>
					<NuxtLink to="#contact" class="top__cta" @click="open = false">Get in touch</NuxtLink>
				</nav>
			</div>
		</div>
	</header>
	<div id="content" tabindex="-1">
		<slot />
		<StoryblokComponent v-if="contact && !isHome" :blok="contact" />
	</div>
	<footer class="foot">
		<div class="wrap foot__inner">
			<span>© {{ year }} Martin Alcock, Sheffield</span>
			<a href="#content">Back to top</a>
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
#content:focus {
	outline: none;
}
.top {
	position: sticky;
	top: 0;
	z-index: 50;
	background: var(--paper);
}
.top__bar {
	display: flex;
	justify-content: space-between;
	align-items: center;
	gap: 28px;
	min-height: clamp(79px, 6.7vw, 108px);
	border-bottom: 1.5px solid var(--ink);
}
.top__name {
	display: inline-flex;
	align-items: center;
	gap: 0.49em;
	font-weight: 700;
	font-size: clamp(1.25rem, 1.94vw, 2rem);
	letter-spacing: -0.045em;
	text-decoration: none;
	white-space: nowrap;
}
nav {
	display: flex;
	align-items: center;
	gap: clamp(16px, 2.6vw, 38px);
	font-weight: 700;
	font-size: 1rem;
	letter-spacing: -0.033em;
}
nav a {
	text-decoration: none;
	padding-block: 10px;
}
nav a:hover {
	text-decoration: underline;
	text-decoration-color: var(--fire);
	text-decoration-thickness: 3px;
	text-underline-offset: 0.4em;
}
nav .top__cta {
	background: var(--ink);
	color: var(--paper);
	padding: 0.7em 1.35em;
	border-radius: 2px;
}
nav .top__cta:hover {
	background: #3a3a35;
	text-decoration: none;
}
.top__toggle {
	display: none;
	font: 700 var(--text-dense) / 1 var(--sans);
	color: inherit;
	background: none;
	border: 1.5px solid var(--ink);
	border-radius: 2px;
	padding: 12px 16px;
	cursor: pointer;
}
@media (max-width: 820px) {
	.top__bar {
		flex-wrap: wrap;
		gap: 0;
		min-height: 72px;
	}
	/* The name holds the bar's height, so it stays put when the menu opens below it. */
	.top__name {
		min-height: 72px;
	}
	.top__toggle {
		display: block;
	}
	nav {
		display: none;
		width: 100%;
		max-height: calc(100svh - 72px);
		overflow-y: auto;
		flex-direction: column;
		align-items: stretch;
		gap: 0;
		padding-bottom: 20px;
		font-size: var(--text-lg);
	}
	nav.open {
		display: flex;
	}
	nav a {
		padding-block: 12px;
		border-top: 1px solid var(--rule);
	}
	nav .top__cta {
		margin-top: 8px;
		text-align: center;
	}
}
.foot {
	margin-top: clamp(80px, 14vh, 140px);
	border-top: 1px solid var(--rule);
	color: var(--ink-2);
	font-size: var(--step--1);
}
/* When the page ends on the contact band, the footer joins it. */
#content:has(> .contact, > main > .contact:last-child) + .foot {
	margin-top: 0;
	border-top: 0;
	background: var(--ink);
	color: #c9c9c1;
}
.foot__inner {
	display: flex;
	justify-content: space-between;
	flex-wrap: wrap;
	gap: 8px 24px;
	padding-block: 20px 28px;
}
@media print {
	.top__toggle,
	nav,
	.foot {
		display: none;
	}
	.top {
		position: static;
	}
}
</style>
