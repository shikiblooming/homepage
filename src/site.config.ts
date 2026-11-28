export interface NavItem {
	label: string;
	href: string;
}

export const site = {
	title: 'shikiblooming',
	description: 'shikiblooming の自己紹介サイト。駆け出しエンジニア / Budding engineer 🌱',
	lang: 'ja',
	copyright: 'shikiblooming',
	aiNotice: 'このサイトは AI（Claude Code）を活用して作成しています。',
	nav: [
		{ label: 'About', href: '/#about' },
		{ label: 'History', href: '/#history' },
		{ label: 'Hobbies', href: '/#hobbies' },
		{ label: 'Links', href: '/#links' },
	] satisfies NavItem[],
};
