// Compiles and runs every untitled ```rust block in the docs and compares its output with the ```text block right after it.
// Blocks with title="error" must fail to compile. Blocks with any other title (file names) are skipped.
import { readFileSync, readdirSync, writeFileSync, mkdtempSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { tmpdir } from 'node:os';
import { spawnSync } from 'node:child_process';

const root = process.argv[2] ?? 'src/content/docs';
const work = mkdtempSync(join(tmpdir(), 'learn-rust-check-'));

const files = [];
const walk = (d) => readdirSync(d).forEach((n) => {
	const p = join(d, n);
	statSync(p).isDirectory() ? walk(p) : p.endsWith('.mdx') && files.push(p);
});
walk(root);

const fence = /^```(\w*)([^\n]*)\n([\s\S]*?)^```\s*$/gm;
let ok = 0, skip = 0, fail = 0;
for (const f of files) {
	const src = readFileSync(f, 'utf8').replace(/\r\n/g, '\n');
	const blocks = [...src.matchAll(fence)].map((m) => ({ lang: m[1], meta: m[2].trim(), body: m[3], start: m.index, end: m.index + m[0].length }));
	blocks.forEach((b, i) => {
		if (b.lang !== 'rust') return;
		const where = `${relative(root, f)} block #${i}`;
		const isError = /title="error"/.test(b.meta);
		if (b.meta && !isError) { skip++; return; }
		const rs = join(work, 'p.rs'), exe = join(work, 'p.exe');
		writeFileSync(rs, b.body);
		const c = spawnSync('rustc', ['--edition', '2024', rs, '-o', exe], { encoding: 'utf8' });
		if (isError) {
			c.status === 0 ? (fail++, console.log(`FAIL ${where}: "error" block compiled`)) : ok++;
			return;
		}
		if (c.status !== 0) { fail++; console.log(`FAIL ${where}: compile\n${c.stderr.slice(0, 600)}`); return; }
		if (/warning/.test(c.stderr)) console.log(`WARN ${where}: ${c.stderr.split('\n')[0]}`);
		const next = blocks[i + 1];
		const expected = next?.lang === 'text' && src.slice(b.end, next.start).trim() === '' ? next.body.trim() : null;
		const r = spawnSync(exe, { encoding: 'utf8', cwd: work, timeout: 10000 });
		// `fn main() -> Result` prints its Error line to stderr, so accept stdout alone or stdout + stderr.
		const outs = [r.stdout.trim(), (r.stdout + r.stderr).trim()];
		if (expected !== null && !outs.includes(expected)) {
			fail++; console.log(`FAIL ${where}: output differs\n--- expected\n${expected}\n--- got\n${outs[1]}`);
		} else ok++;
	});
}
console.log(`\nfiles=${files.length} ok=${ok} skipped=${skip} fail=${fail}`);
process.exit(fail ? 1 : 0);
