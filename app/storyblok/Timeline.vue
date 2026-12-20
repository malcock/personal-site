<script setup>
const props = defineProps({ blok: Object });
const kindLabel = { employed: '', freelance: 'Freelance', fractional: 'Fractional', founder: 'Founder', education: 'Education' };
const FREELANCE_KINDS = ['freelance', 'fractional'];

const capitalise = (t) => t.charAt(0).toUpperCase() + t.slice(1);
const when = (start, end) => (end === start ? start : `${start}${end ? '–' + end : ' to now'}`);

/** Plain text of each top-level paragraph or list item in a rich text doc. */
function blocksOf(doc) {
	const text = (n) => (n?.type === 'text' ? n.text : (n?.content ?? []).map(text).join(''));
	const out = [];
	for (const n of doc?.content ?? []) {
		if (n.type === 'bullet_list' || n.type === 'ordered_list') out.push(...n.content.map(text));
		else out.push(text(n));
	}
	return out.map((t) => t.trim()).filter(Boolean);
}

/**
 * Freelance periods read as groups. Consecutive freelance or fractional roles share one group;
 * a single "Freelance…" role becomes a group whose jobs are its highlights ("Client: what I did").
 */
const entries = computed(() => {
	const roles = (props.blok.roles ?? []).filter((r) => r && typeof r === 'object');
	const out = [];
	for (const r of roles) {
		const c = r.content;
		const prev = out.at(-1);
		if (FREELANCE_KINDS.includes(c.kind)) {
			if (prev?.type === 'group' && prev.fromRoles) prev.roles.push(r);
			else out.push({ type: 'group', fromRoles: true, key: r.uuid, title: 'Freelance and fractional', roles: [r] });
		} else if (/^freelance/i.test(c.org ?? '')) {
			const jobs = blocksOf(c.highlights).map((t) => {
				const i = t.indexOf(': ');
				return i > 0 && i < 60 ? { name: t.slice(0, i), text: capitalise(t.slice(i + 2)) } : { name: '', text: t };
			});
			out.push({ type: 'group', key: r.uuid, title: c.org, source: r, jobs, start: c.start, end: c.end });
		} else {
			out.push({ type: 'role', key: r.uuid, role: r });
		}
	}
	for (const g of out) {
		if (g.type !== 'group' || !g.fromRoles) continue;
		const cs = g.roles.map((r) => r.content);
		g.start = String(Math.min(...cs.map((c) => Number(c.start) || Infinity)));
		g.end = cs.some((c) => !c.end) ? '' : String(Math.max(...cs.map((c) => Number(c.end) || 0)));
	}
	return out;
});
</script>

<template>
	<section v-editable="blok" class="sec wrap" :id="blok.anchor || undefined">
		<SectionHead :label="blok.label" :heading="blok.heading" />
		<p v-if="blok.intro" class="sec-intro">{{ blok.intro }}</p>
		<ol class="roles">
			<template v-for="e in entries" :key="e.key">
				<!-- A single job -->
				<li v-if="e.type === 'role'" class="role row" v-editable="e.role.content">
					<p class="role__when">{{ when(e.role.content.start, e.role.content.end) }}</p>
					<div class="role__main">
						<h3 class="role__title">{{ e.role.content.title }}, {{ e.role.content.org }}</h3>
						<TimelineRoleBody :role="e.role" />
					</div>
				</li>

				<!-- A freelance period, with its jobs inside -->
				<li v-else class="group row" v-editable="e.source?.content">
					<div class="group__when">
						<p>{{ when(e.start, e.end) }}</p>
						<p class="group__kind">Freelance</p>
					</div>
					<div class="group__main">
						<h3 class="group__title">{{ e.title }}</h3>
						<template v-if="e.source">
							<p v-if="e.source.content.essence">{{ e.source.content.essence }}</p>
						</template>
						<ol class="group__items">
							<li v-for="r in e.roles ?? []" :key="r.uuid" class="job" v-editable="r.content">
								<p class="job__when">
									{{ when(r.content.start, r.content.end) }}
									<template v-if="kindLabel[r.content.kind]"> · {{ kindLabel[r.content.kind] }}</template>
								</p>
								<h4 class="job__title">{{ r.content.title }}, {{ r.content.org }}</h4>
								<TimelineRoleBody :role="r" />
							</li>
							<li v-for="j in e.jobs ?? []" :key="j.name + j.text" class="job">
								<h4 v-if="j.name" class="job__title">{{ j.name }}</h4>
								<p>{{ j.text }}</p>
							</li>
						</ol>
						<p v-if="e.source?.content.tools" class="role__tools">{{ e.source.content.tools }}</p>
					</div>
				</li>
			</template>
		</ol>
		<aside v-if="blok.extras?.length" class="extras" aria-label="Alongside">
			<StoryblokComponent v-for="x in blok.extras" :key="x._uid" :blok="x" />
		</aside>
	</section>
</template>

<style scoped>
.roles {
	list-style: none;
	margin: 0;
	padding: 0;
}
.role,
.group {
	padding-block: 20px;
}
.role__when,
.group__when {
	color: var(--ink-2);
	font-variant-numeric: tabular-nums;
}
.role__main,
.group__main {
	display: grid;
	gap: 4px;
	max-width: var(--measure);
}
.role__title,
.group__title {
	font-size: var(--step-0);
	letter-spacing: 0;
	line-height: 1.6;
}

/* Groups carry the heavy marker rule; their jobs sit inside on hairlines. */
.group {
	border-top: 1px solid var(--ink);
	padding-top: 20px;
}
.group + .role,
.group + .group {
	border-top-color: var(--rule);
}
.group__kind {
	font-size: var(--step--1);
}
.group__items {
	list-style: none;
	margin: 8px 0 4px;
	padding: 0;
}
.job {
	display: grid;
	gap: 4px;
	border-top: 1px solid var(--rule);
	padding-block: 16px;
	font-size: var(--text-dense);
}
.job__when {
	color: var(--ink-2);
	font-variant-numeric: tabular-nums;
	font-size: var(--step--1);
}
.job__title {
	font-size: var(--step-0);
	letter-spacing: 0;
}
.role__tools {
	color: var(--ink-2);
	font-size: var(--text-dense);
}
.extras {
	display: grid;
	grid-template-columns: repeat(auto-fit, minmax(min(100%, 260px), 1fr));
	gap: 28px var(--col-gap);
	margin-top: 56px;
	border-top: 1px solid var(--rule);
	padding-top: 24px;
}
@media (max-width: 820px) {
	.role,
	.group {
		gap: 2px;
	}
	.group__when {
		display: flex;
		gap: 8px;
	}
}
</style>
