<script setup>
const props = defineProps({
	story: { type: Object, required: true },
	/** Standalone permalink page: reasoning shown open, title as h1. */
	standalone: Boolean,
});
const c = computed(() => props.story.content ?? {});
const discipline = useDisciplines();
const name = computed(() => c.value.title || c.value.client || props.story.name);
const hasBody = computed(() => (c.value.body?.length ?? 0) > 0);
/** A leading context strip (client, role, what was built) sits under the title as the case's spec line. */
const leadCount = computed(() => (c.value.body?.[0]?.component === 'context_strip' ? 1 : 0));
const lead = computed(() => (c.value.body ?? []).slice(0, leadCount.value));
const rest = computed(() => (c.value.body ?? []).slice(leadCount.value));
</script>

<template>
	<!-- Permalink page -->
	<article v-if="standalone" v-editable="c" class="cs">
		<header class="cs__head">
			<p v-if="c.question"><b>{{ name }}</b></p>
			<h1>{{ c.question || name }}</h1>
		</header>
		<!--
			The spec strip (client, role, status) is rendered twice and one copy is hidden:
			a full-width strip above the short version below 1100px, the left rail from 1100px.
		-->
		<div v-if="lead.length" class="cs__strip cs__strip--top">
			<StoryblokComponent v-for="b in lead" :key="b._uid" :blok="b" />
		</div>
		<div class="cs__section row">
			<div class="cs__rail">
				<h2>The short version</h2>
				<div v-if="lead.length" class="cs__strip cs__strip--rail">
					<StoryblokComponent v-for="b in lead" :key="b._uid" :blok="b" />
				</div>
			</div>
			<div class="cs__text">
				<p v-if="c.summary">{{ c.summary }}</p>
				<dl class="reframe">
					<div v-if="c.asked">
						<dt>Asked for</dt>
						<dd>{{ c.asked }}</dd>
					</div>
					<div v-if="c.actually">
						<dt>The real problem</dt>
						<dd>{{ c.actually }}</dd>
					</div>
				</dl>
			</div>
			<p v-if="c.outcome_figure" class="outcome cs__outcome">
				<b class="outcome__fig">{{ c.outcome_figure }}</b>
				<span v-if="c.outcome_label" class="outcome__label">{{ c.outcome_label }}</span>
			</p>
		</div>
		<div v-if="rest.length" class="cs__body">
			<StoryblokComponent v-for="b in rest" :key="b._uid" :blok="b" />
		</div>
	</article>

	<!-- Home page entry -->
	<article v-else v-editable="c" class="case row" :id="caseAnchor(story)">
		<div class="case__meta">
			<!-- The name looks the same either way; it is only the heading when there's no question to lead with. -->
			<p v-if="c.question" class="case__name">{{ name }}</p>
			<h3 v-else class="case__name">
				<NuxtLink v-if="hasBody" :to="storyPath(story)">{{ name }}</NuxtLink>
				<template v-else>{{ name }}</template>
			</h3>
			<p v-if="c.role" class="case__role">{{ c.role }}</p>
			<p v-if="c.period" class="case__period">{{ c.period }}</p>
		</div>
		<p v-if="c.outcome_figure" class="case__outcome">
			<b class="case__fig">{{ c.outcome_figure }}</b>
			<span v-if="c.outcome_label" class="case__olabel">{{ c.outcome_label }}</span>
		</p>
		<div class="case__body">
			<h3 v-if="c.question" class="case__question">
				<NuxtLink v-if="hasBody" :to="storyPath(story)">{{ c.question }}</NuxtLink>
				<template v-else>{{ c.question }}</template>
			</h3>
			<p v-if="c.summary">{{ c.summary }}</p>
			<dl v-if="c.asked || c.actually" class="reframe">
				<div v-if="c.asked">
					<dt>Asked for</dt>
					<dd>{{ c.asked }}</dd>
				</div>
				<div v-if="c.actually">
					<dt>The real problem</dt>
					<dd>{{ c.actually }}</dd>
				</div>
			</dl>
			<ul v-if="c.disciplines?.length" class="chips" aria-label="Disciplines">
				<li v-for="d in c.disciplines" :key="d" class="chip">{{ discipline(d) }}</li>
			</ul>
			<p v-if="hasBody"><NuxtLink :to="storyPath(story)">Read the {{ name }} case</NuxtLink></p>
		</div>
	</article>
</template>

<style scoped>
/* ---------- home entry ---------- */
/* Meta | body, with the outcome under the meta; from 1100px the outcome gets a column of its own. */
.case {
	padding-block: 32px 40px;
	scroll-margin-top: 12px;
	/* Body spans both rows; the second row absorbs its height so the outcome sits right under the meta. */
	grid-template-rows: auto 1fr;
}
.case__meta {
	grid-column: 1;
	grid-row: 1;
}
.case__outcome {
	grid-column: 1;
	grid-row: 2;
	align-self: start;
	display: grid;
	gap: 8px;
	margin-top: 20px;
}
.case__body {
	grid-column: 2;
	grid-row: 1 / span 2;
}
.case__fig {
	font-size: clamp(2.4rem, 4.4vw, 4.25rem);
	line-height: 0.95;
	letter-spacing: -0.045em;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
}
.case__olabel {
	color: var(--ink-2);
	font-size: var(--text-dense);
	line-height: 1.45;
}
@media (min-width: 1100px) {
	.case {
		grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr);
		grid-template-rows: auto;
	}
	.case__outcome {
		grid-column: 3;
		grid-row: 1;
		margin-top: 0;
	}
	.case__body {
		grid-row: 1;
	}
}
@media (max-width: 820px) {
	.case {
		grid-template-rows: none;
	}
	.case__meta,
	.case__outcome,
	.case__body {
		grid-column: 1;
		grid-row: auto;
	}
	.case__outcome {
		margin-block: 12px 8px;
		justify-items: end;
		text-align: right;
	}
	.case__olabel {
		max-width: 22em;
	}
}
.case__period {
	color: var(--ink-2);
	font-size: var(--text-dense);
	line-height: 1.45;
}
.case__body {
	display: grid;
	gap: 12px;
	max-width: var(--measure);
	justify-items: start;
}
.case__question {
	font-size: var(--step-2);
}
.case__name {
	font-size: var(--step-2);
	font-weight: 700;
	line-height: 1.2;
	text-wrap: balance;
	margin-bottom: 4px;
}
.case__name a,
.case__question a {
	text-decoration: none;
}
.case__name a:hover,
.case__question a:hover {
	text-decoration: underline;
	text-decoration-thickness: 2px;
}
.outcome {
	display: grid;
	grid-template-columns: auto minmax(0, 1fr);
	gap: 8px 24px;
	align-items: end;
	width: 100%;
	border-top: 4px solid var(--ink);
	padding-top: 16px;
	margin-block: 4px 8px;
}
.outcome__fig {
	font-size: clamp(2.8rem, 6vw, 4.75rem);
	line-height: 0.9;
	letter-spacing: -0.045em;
	font-variant-numeric: tabular-nums;
	white-space: nowrap;
}
.outcome__label {
	color: var(--ink-2);
	font-size: var(--text-dense);
	line-height: 1.45;
	max-width: 24em;
	padding-bottom: 4px;
}
@media (max-width: 560px) {
	.outcome {
		grid-template-columns: 1fr;
	}
}
.reframe {
	margin: 4px 0;
	display: grid;
	grid-template-columns: 1fr 1fr;
	gap: 16px 24px;
	width: 100%;
}
.reframe dt {
	color: var(--ink-2);
	font-size: var(--step--1);
	border-top: 1px solid var(--rule);
	padding-top: 8px;
}
.reframe dd {
	margin: 4px 0 0;
	font-size: var(--text-dense);
	line-height: 1.5;
}
@media (max-width: 560px) {
	.reframe {
		grid-template-columns: 1fr;
	}
}

/* ---------- permalink page ---------- */
/* Lets the body measure its indent from the page width, so wide figures can reach back over it. */
.cs {
	container-type: inline-size;
}
.cs__head {
	display: grid;
	gap: 8px;
	margin-bottom: 36px;
}
.cs__head h1 {
	font-size: var(--step-4);
	max-width: 20em;
}
.cs__strip--top {
	margin-bottom: 56px;
}
.cs__strip--rail {
	display: none;
	margin-top: 24px;
}
.cs__strip--rail :deep(.strip) {
	display: grid;
	gap: 14px;
	border: 0;
	padding: 0;
}
/* Muted, so the rail supports the summary rather than competing with it. */
.cs__strip--rail :deep(.spec) {
	gap: 2px;
}
.cs__strip--rail :deep(dt) {
	font-size: var(--step--1);
}
.cs__strip--rail :deep(dd) {
	font-weight: 400;
	font-size: var(--text-dense);
}
@media (min-width: 1100px) {
	.cs__strip--top {
		display: none;
	}
	.cs__strip--rail {
		display: block;
	}
	/* The rail runs alongside the text and the outcome. */
	.cs__rail {
		grid-row: 1 / span 2;
	}
}
.cs__section {
	border-top: 0;
	padding-bottom: 48px;
}
.cs__section h2 {
	font-size: var(--step-1);
}
.cs__text {
	display: grid;
	gap: 16px;
	/* The rail can be taller than the text; keep the text packed at the top. */
	align-content: start;
	align-self: start;
	max-width: var(--measure);
	font-size: var(--text-lg);
}
/* Below 1100px the outcome sits under the text; from 1100px it gets a right-hand column. */
.cs__outcome {
	grid-column: 2;
	max-width: var(--measure);
	margin-top: 12px;
}
@media (min-width: 1100px) {
	.cs__section {
		grid-template-columns: minmax(0, 1fr) minmax(0, 2fr) minmax(0, 1fr);
	}
	.cs__outcome {
		container-type: inline-size;
	}
	.cs__outcome .outcome__fig {
		/* Sized to the column so a wide figure like "6 weeks" never spills out. */
		font-size: clamp(2.4rem, 22cqi, 4.75rem);
	}
	.cs__outcome {
		grid-column: 3;
		grid-row: 1 / span 2;
		grid-template-columns: 1fr;
		align-content: start;
		align-self: start;
		margin-top: 0;
	}
}
@media (max-width: 820px) {
	.cs__outcome {
		grid-column: auto;
	}
}
.cs__body {
	display: grid;
	gap: clamp(36px, 5vw, 48px);
	/* Body blocks sit in the content column of the 1fr / 3fr grid. */
	--cs-indent: calc(25cqw + var(--col-gap) * 0.75);
	padding-left: var(--cs-indent);
}
@media (min-width: 1100px) {
	/* Matches the content column of the 1fr / 2fr / 1fr short-version grid. */
	.cs__body {
		--cs-indent: calc(25cqw + var(--col-gap) * 0.5);
	}
}
@media (max-width: 820px) {
	.cs__body {
		--cs-indent: 0px;
	}
}
</style>
