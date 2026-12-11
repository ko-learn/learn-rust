// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const section = (label, directory) => ({ label, items: [{ autogenerate: { directory } }] });

// Tandai peran tiap blok kode supaya CSS bisa membedakannya:
// ```rust title="error" -> data-role="error" (judulnya diganti kalimat yang jelas buat pembaca),
// ```text (output program/compiler) -> data-role="output".
const errorBlocks = new WeakSet();
const blockRoles = {
	name: 'learn-rust-block-roles',
	hooks: {
		preprocessMetadata: ({ codeBlock }) => {
			if (codeBlock.props.title !== 'error') return;
			errorBlocks.add(codeBlock);
			codeBlock.props.title = 'Contoh ini sengaja gagal compile';
		},
		postprocessRenderedBlock: ({ codeBlock, renderData }) => {
			const role = errorBlocks.has(codeBlock) ? 'error' : codeBlock.language === 'text' ? 'output' : null;
			if (role) renderData.blockAst.properties['data-role'] = role;
		},
	},
};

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
			customCss: [
				'@fontsource-variable/source-serif-4/opsz.css',
				'@fontsource-variable/source-serif-4/opsz-italic.css',
				'@fontsource/fira-sans/400.css',
				'@fontsource/fira-sans/500.css',
				'@fontsource/fira-sans/600.css',
				'@fontsource-variable/fira-code/wght.css',
				'./src/styles/custom.css',
			],
			expressiveCode: {
				themes: ['vitesse-dark', 'vitesse-light'],
				plugins: [blockRoles],
				styleOverrides: {
					codeFontFamily: "'Fira Code Variable', ui-monospace, monospace",
					uiFontFamily: "'Fira Sans', system-ui, sans-serif",
					codeFontSize: '0.875rem',
					codeLineHeight: '1.65',
					borderRadius: '6px',
					frames: { shadowColor: 'transparent' },
				},
			},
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
