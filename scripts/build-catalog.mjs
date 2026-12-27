import fs from 'node:fs';
import path from 'node:path';
import { buildZipFromDir, sha256 } from './zip.mjs';

const repo = process.env.GITHUB_REPOSITORY || 'nomi-agents/nomi-characters';
const baseUrl = process.env.CATALOG_BASE_URL || `https://github.com/${repo}/releases/download/catalog`;
const dist = 'dist';
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });

const entries = [];
for (const [group, kind] of [['plugins', 'character'], ['templates', 'character-template']]) {
  if (!fs.existsSync(group)) continue;
  for (const name of fs.readdirSync(group).sort()) {
    const dir = path.join(group, name);
    const mp = path.join(dir, 'manifest.json');
    if (!fs.existsSync(mp)) continue;
    const m = JSON.parse(fs.readFileSync(mp, 'utf8'));
    const zip = buildZipFromDir(dir);
    const archiveName = `${m.id}.nomiplugin`;
    fs.writeFileSync(path.join(dist, archiveName), zip);

    let previewUrl;
    for (const ext of ['webp', 'png', 'svg']) {
      const p = path.join(dir, `preview.${ext}`);
      if (fs.existsSync(p)) {
        const pn = `${m.id}-preview.${ext}`;
        fs.copyFileSync(p, path.join(dist, pn));
        previewUrl = `${baseUrl}/${pn}`;
        break;
      }
    }

    const cRel = m.contributes?.characters?.[0] || 'character';
    const cm = JSON.parse(fs.readFileSync(path.join(dir, cRel, 'manifest.json'), 'utf8'));
    const mode = cm.assets?.mode || 'static';
    const caps = [mode];
    if (fs.existsSync(path.join(dir, cRel, 'voice', 'zh', 'manifest.json'))) caps.push('voice');
    if ((m.contributes?.backgrounds || []).length > 0) caps.push('background');

    entries.push({
      id: m.id,
      version: m.version,
      kind,
      characterMode: mode,
      capabilities: caps,
      ...(previewUrl ? { previewUrl } : {}),
      packageBytes: zip.length,
      templateFormat: kind === 'character-template' ? 'nomiplugin' : undefined,
      license: m.license,
      tier: 'safe',
      author: m.author,
      name: m.name,
      description: m.description,
      tags: kind === 'character-template' ? ['template', 'character', mode] : ['character', mode],
      downloadUrl: `${baseUrl}/${archiveName}`,
      sha256: sha256(zip),
    });
  }
}

fs.writeFileSync(
  path.join(dist, 'catalog.json'),
  `${JSON.stringify({ schemaVersion: 1, generatedAt: new Date().toISOString(), plugins: entries }, null, 2)}\n`,
);
if (process.env.GITHUB_STEP_SUMMARY) {
  const rows = entries.map((e) => `| \`${e.id}\` | ${e.kind} | ${e.characterMode} | ${(e.packageBytes / 1024).toFixed(1)} KB | ${e.license} |`);
  fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, `### Built Catalog (${entries.length} items)\n\n| ID | Kind | Mode | Size | License |\n| --- | --- | --- | --- | --- |\n${rows.join('\n')}\n`);
}
console.log(`Built catalog with ${entries.length} entries -> dist/catalog.json`);
