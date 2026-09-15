import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

// 1. Audit public/assets
async function auditAssets(dir, results = []) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      await auditAssets(full, results);
    } else {
      try {
        const meta = await sharp(full).metadata();
        const rel = path.relative(process.cwd(), full).replace(/\\/g, '/');
        results.push({
          path: '/' + rel.replace(/^public\//, ''),
          fullPath: full,
          size: stat.size,
          width: meta.width,
          height: meta.height,
          aspect: (meta.width / meta.height).toFixed(2),
          format: meta.format,
          ext: path.extname(f).toLowerCase(),
        });
      } catch (e) {}
    }
  }
  return results;
}

// 2. Find references in src
function findReferences(dir, refs = {}) {
  const files = fs.readdirSync(dir);
  for (const f of files) {
    const full = path.join(dir, f);
    const stat = fs.statSync(full);
    if (stat.isDirectory()) {
      findReferences(full, refs);
    } else if (f.endsWith('.astro') || f.endsWith('.ts') || f.endsWith('.js')) {
      const content = fs.readFileSync(full, 'utf8');
      const rel = path.relative(process.cwd(), full).replace(/\\/g, '/');
      const matches = content.match(/\/assets\/[^\s'"`\)\>]+/gi) || [];
      for (let m of matches) {
        m = m.replace(/['"`\)]$/, '');
        if (!refs[m]) refs[m] = [];
        if (!refs[m].includes(rel)) refs[m].push(rel);
      }
    }
  }
  return refs;
}

async function run() {
  const assetAudit = await auditAssets('public/assets');
  const refs = findReferences('src');

  console.log('=== AUDIT OF REFERENCED ASSETS ===');
  for (const [refPath, files] of Object.entries(refs)) {
    const found = assetAudit.find((a) => a.path === refPath);
    if (found) {
      console.log(`Ref: ${refPath} | Actual Format: ${found.format} | Ext: ${found.ext} | Dims: ${found.width}x${found.height} | Used in: ${files.join(', ')}`);
    } else {
      console.log(`Ref: ${refPath} | NOT FOUND ON DISK! Used in: ${files.join(', ')}`);
    }
  }

  console.log('\n=== ALL ASSETS & INTRINSIC RESOLUTIONS ===');
  for (const a of assetAudit) {
    if (!a.path.includes('-640w') && !a.path.includes('-1024w') && !a.path.includes('-1280w') && !a.path.includes('-1920w')) {
      const isRef = refs[a.path] ? `USED IN: ${refs[a.path].join(', ')}` : 'UNUSED';
      console.log(`${a.path} -> ${a.width}x${a.height} (${a.format}) [Size: ${(a.size/1024).toFixed(1)}KB] ${isRef}`);
    }
  }
}

run().catch(console.error);
