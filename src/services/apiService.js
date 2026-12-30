const BASE_URL = import.meta.env.VITE_BASE_URL
const TECH_ORDER = ['core', 'library', 'tool', 'design', 'other']

export async function getPortfolioProjects() {
	const res = await fetch(`${ BASE_URL }/portfolio?_embed&_fields=id,title,acf,_links,_embedded`)

	if(!res.ok) {
		throw new Error(`API error: ${res.status}`)
	}

	const data = await res.json()
	const groupLabel = getGroupLabel(data)

	return data.map(item => syncProjectData(item, groupLabel))
}

// Gom label của các nhóm từ tag của mọi project: { core: 'Core', library: 'Plugins & Libraries', ... }
function getGroupLabel(data) {
	const groupLabel = {}

	data
		.flatMap(item => item._embedded?.['wp:term']?.[1] ?? [])
		.forEach(tech => {
			const { value, label } = tech.acf.tech_group
			groupLabel[value] = label
		})

	return groupLabel
}

function syncProjectData(item, groupLabel) {
	return{
		id: String(item.id),
		title: item.title.rendered,
		tagline: item.acf.industry_en,
		description: item.acf.short_desc_en,
		image: item._embedded?.['wp:featuredmedia']?.[0]?.source_url ?? '',
		liveUrl: item.acf.url,
		category: item._embedded?.['wp:term']?.[0].map(cat => cat.name),
		practice: false,
		tags: getTagsName(item._embedded?.['wp:term']?.[1]),
		techStack: getTechStack(
			item._embedded?.['wp:term']?.[1],
			getTagsName(item._embedded?.['wp:term']?.[0]),
			groupLabel
		),
		// ACF trả về chuỗi rỗng khi repeater chưa có dữ liệu
		issues: Array.isArray(item.acf.analysis_en) ? item.acf.analysis_en : []
	}
}

function getTagsName(data = []) {
  return data.map((item) => item.name);
}

function getTechStack(data = [], category = [], groupLabel = {}) {
	const techGroups = data.map(tech => tech.acf.tech_group)
	// Luôn giữ hộp core để chứa category
	const availableKeys = TECH_ORDER.filter(key => key === 'core' || techGroups.some(group => group.value === key))
	const techsStorage = availableKeys.map(key => ({
		label: groupLabel[key] ?? key,
		value: data
			.filter(tech => tech.acf.tech_group.value === key)
			.map(tech => tech.name)
	}))

	// 'core' đứng đầu TECH_ORDER nên techsStorage[0] luôn là hộp core
	techsStorage[0].value.unshift(...category)

	return techsStorage
}