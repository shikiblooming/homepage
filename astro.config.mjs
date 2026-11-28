// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
	site: 'https://www.shikiblooming.jp',
	fonts: [
		{
			provider: fontProviders.google(),
			name: 'Outfit',
			cssVariable: '--font-display',
			weights: [500, 600, 700],
			styles: ['normal'],
			subsets: ['latin'],
			fallbacks: ['sans-serif'],
		},
		{
			provider: fontProviders.google(),
			name: 'Zen Kaku Gothic New',
			cssVariable: '--font-body',
			weights: [400, 500, 700],
			styles: ['normal'],
			fallbacks: ['sans-serif'],
		},
	],
});
