import type { Profile } from './types';

import avatar from '../assets/avatar.jpg';

export const profile: Profile = {
	name: 'shikiblooming',
	nameSub: 'shiki（四季）+ blooming',
	tagline: '駆け出しエンジニア / Budding engineer 🌱',
	motto: 'always growing, season by season.',
	avatar,

	bio: [
		'はじめまして、shikiblooming です。\n駆け出しのエンジニアとして、日々学びながら手を動かしています。',
		'名前は「shiki（四季）」と「blooming」の組み合わせ。\n季節がめぐるように、いつまでも咲き続けていたい。\n進行形の blooming には、ずっと成長し続けたいという思いを込めています。',
	],

	history: [
		{
			period: '小学5年',
			title: 'PC とインターネットに出会う',
			description: '自分の PC を与えてもらい、インターネットの世界に触れる。',
		},
		{
			period: '中学2年',
			title: 'マイクラでシステムの面白さを知る',
			description: 'Minecraft のサーバーや Mod に触れるなかで、仕組みを考えるのが好きになる。',
		},
		{
			period: '高校1年',
			title: 'プログラミングを始める',
			description: 'C# で小さなプログラムを書いて遊び始める。',
		},
		{
			period: '大学',
			title: '情報系の大学へ進学',
			description: '2 年生から IT 企業でアルバイトをしながら、実務にも触れる。',
		},
		{
			period: '現在',
			title: 'エンジニアとして働く',
			description: '大学卒業後、エンジニアとして日々成長中。',
		},
	],

	hobbies: [
		{
			emoji: '🚶',
			title: '散歩',
			description: '自然の多い場所や観光地を、ふらふらと歩くのが好きです。誰かと話しながら、のんびり過ごす時間がお気に入り。',
		},
		{
			emoji: '💻',
			title: 'PC',
			description: 'PC まわりは全般的に好きですが、なかでも開発がいちばんの楽しみです。',
		},
		{
			emoji: '🎯',
			title: 'サバゲー',
			description: 'たまにしか行けませんが、仲間とわいわい戦略を立てながらフィールドを駆け回るのが楽しいです。',
		},
	],

	socials: [
		{
			service: 'github',
			label: 'GitHub',
			url: 'https://github.com/shikiblooming',
			handle: '@shikiblooming',
		},
		{
			service: 'x',
			label: 'X',
			url: 'https://x.com/shikiblooming',
			handle: '@shikiblooming',
		},
	],
};
