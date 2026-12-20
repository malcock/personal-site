<script setup>
/**
 * Which parts of the product lifecycle Martin worked on, by project.
 * Columns come from `phases` in order; each row fills the matching field below. Empty means not involved.
 */
const props = defineProps({ blok: Object });
const FIELDS = ['understand', 'shape', 'build', 'run'];
const phases = computed(() => (props.blok.phases ?? []).slice(0, FIELDS.length));
const rows = computed(() => props.blok.rows ?? []);

/** Case links jump to the case on the home page rather than leaving it. */
function rowHref(link) {
	if (typeof link === 'string') return link;
	const slug = link?.linktype === 'story' ? (link.story?.full_slug ?? link.cached_url ?? '') : '';
	if (slug.startsWith('work/')) return `/#case-${slug.replace(/\/$/, '').split('/').pop()}`;
	return linkHref(link);
}
</script>

<template>
	<section v-editable="blok._editable ? blok : undefined" class="life sec wrap" :id="blok.anchor || undefined">
		<SectionHead :label="blok.label" :heading="blok.heading" />
		<table>
			<caption class="visually-hidden">
				{{ blok.caption || 'Which parts of the product lifecycle I worked on, by project' }}
			</caption>
			<thead>
				<tr>
					<td></td>
					<th v-for="p in phases" :key="p._uid" v-editable="p" scope="col">
						{{ p.name }}<span v-if="p.description">{{ p.description }}</span>
					</th>
				</tr>
			</thead>
			<tbody>
				<tr v-for="r in rows" :key="r._uid" v-editable="r">
					<th scope="row">
						<a v-if="rowHref(r.link)" :href="rowHref(r.link)">{{ r.project }}</a>
						<template v-else>{{ r.project }}</template>
						<span v-if="r.years">{{ r.years }}</span>
					</th>
					<template v-for="(p, i) in phases" :key="p._uid">
						<td v-if="r[FIELDS[i]]" class="on" :data-s="p.name">{{ r[FIELDS[i]] }}</td>
						<td v-else><span class="visually-hidden">Not involved</span></td>
					</template>
				</tr>
			</tbody>
		</table>
		<p v-if="blok.note" class="life__note">{{ blok.note }}</p>
	</section>
</template>

<style scoped>
table {
	width: 100%;
	border-collapse: separate;
	border-spacing: 0;
	table-layout: fixed;
}
/* The project column matches the meta column of the 1fr / 3fr rows above, so phases start on the content edge. */
.life {
	container-type: inline-size;
}
/* Table cells ignore percentages mixed into calc(), so measure against the section instead. */
thead td:first-child {
	width: calc((100cqi - var(--col-gap)) / 4 + var(--col-gap));
}
tbody th span {
	font-variant-numeric: tabular-nums;
}
th,
td {
	text-align: left;
	vertical-align: top;
	padding: 0 24px 0 0;
}
thead th {
	font-size: var(--step-0);
	padding-bottom: 24px;
}
thead span {
	display: block;
	font-weight: 400;
	font-size: var(--step--1);
	line-height: 1.45;
	color: var(--ink-2);
	margin-top: 4px;
	max-width: 15rem;
}
tbody th,
tbody td {
	border-top: 1px solid var(--rule);
	padding-top: 12px;
	padding-bottom: 16px;
	line-height: 1.42;
	font-size: var(--text-dense);
}
tbody th {
	font-size: var(--step-0);
}
tbody th span {
	display: block;
	font-weight: 400;
	font-size: var(--step--1);
	color: var(--ink-2);
}
tbody td.on {
	border-top: 4px solid var(--ink);
	padding-top: 8px;
}
.life__note {
	color: var(--ink-2);
	font-size: var(--text-dense);
	margin-top: 16px;
}
@media (max-width: 820px) {
	table,
	tbody,
	tr,
	th,
	td {
		display: block;
	}
	thead {
		position: absolute;
		width: 1px;
		height: 1px;
		overflow: hidden;
		clip-path: inset(50%);
	}
	tbody tr {
		border-top: 4px solid var(--ink);
		padding: 12px 0 24px;
	}
	tbody th,
	tbody td,
	tbody td.on {
		border: 0;
		padding: 0;
	}
	tbody th {
		display: flex;
		justify-content: space-between;
		gap: 12px;
		font-size: var(--text-lg);
		margin-bottom: 8px;
	}
	tbody td:not(.on) {
		display: none;
	}
	tbody td.on {
		display: grid;
		grid-template-columns: 6.6rem 1fr;
		padding: 4px 0;
		font-size: var(--step-0);
	}
	td.on::before {
		content: attr(data-s);
		color: var(--ink-2);
	}
	.life__note {
		display: none;
	}
}
</style>
