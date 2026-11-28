import type { ImageMetadata } from 'astro';

export type SocialService =
	| 'x'
	| 'github'
	| 'instagram'
	| 'threads'
	| 'bluesky'
	| 'mastodon'
	| 'misskey'
	| 'facebook'
	| 'youtube'
	| 'tiktok'
	| 'twitch'
	| 'discord'
	| 'steam'
	| 'zenn'
	| 'qiita'
	| 'note'
	| 'speakerdeck'
	| 'email'
	| 'website';

export interface SocialLink {
	service: SocialService;
	label: string;
	url: string;
	handle?: string;
}

export interface Hobby {
	emoji: string;
	title: string;
	description: string;
}

export interface HistoryItem {
	period: string;
	title: string;
	description: string;
}

export interface Profile {
	name: string;
	nameSub?: string;
	tagline: string;
	motto?: string;
	avatar: ImageMetadata;
	bio: string[];
	history: HistoryItem[];
	hobbies: Hobby[];
	socials: SocialLink[];
}
