// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { readFileSync } from 'node:fs';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

export default defineConfig({
	// GitHub Actions sets the owner; locally it falls back to a placeholder.
	site: `https://${(process.env.GITHUB_REPOSITORY_OWNER ?? 'username').toLowerCase()}.github.io`,
	// Must match the repository name (project page: <owner>.github.io/learn-rust).
	base: '/learn-rust',
	integrations: [
		starlight({
			title: 'Learn Rust',
			description: 'Belajar dasar pemrograman Rust dengan cara yang ringkas dan langsung ke inti.',
			defaultLocale: 'root',
			locales: { root: { label: 'Bahasa Indonesia', lang: 'id' } },
			lastUpdated: false,
			customCss: ['./src/styles/custom.css'],
			components: { Footer: './src/components/Footer.astro' },
				head: [{ tag: 'script', content: readFileSync(new URL('./src/progress.js', import.meta.url), 'utf8') }],
			sidebar: [
				section('Mulai', 'getting-started'),
				section('Dasar', 'basics'),
				section('Struktur Data', 'data-structures'),
				section('Memori', 'memory'),
				section('Abstraksi', 'abstractions'),
				section('Organisasi Kode', 'code-organization'),
				section('Praktis', 'practical'),
			],
		}),
	],
});
