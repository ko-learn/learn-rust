// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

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
			customCss: ['./src/styles/custom.css'],
			lastUpdated: false,
			sidebar: [
				section('Mulai', 'mulai'),
				section('Dasar', 'dasar'),
				section('Struktur Data', 'struktur-data'),
				section('Memori', 'memori'),
				section('Abstraksi', 'abstraksi'),
				section('Organisasi Kode', 'organisasi-kode'),
				section('Praktis', 'praktis'),
			],
		}),
	],
});
