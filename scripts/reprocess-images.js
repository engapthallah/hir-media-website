import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function cleanFakeVariants(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);
    if (stat.isDirectory()) {
      await cleanFakeVariants(fullPath);
    } else if (file.includes('-640w.') || file.includes('-1024w.') || file.includes('-1280w.') || file.includes('-1920w.')) {
      try {
        const meta = await sharp(fullPath).metadata();
        // If variant width is less than 300px, it was generated from a 206x206 source. Delete it!
        if (meta.width < 300) {
          fs.unlinkSync(fullPath);
          console.log(`[DELETED FAKE VARIANT] ${file} (${meta.width}x${meta.height})`);
        }
      } catch (e) {}
    }
  }
}

async function reencodeAndGenerateVariants(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      await reencodeAndGenerateVariants(fullPath);
      continue;
    }

    const ext = path.extname(file).toLowerCase();
    if (!['.webp', '.jpg', '.jpeg', '.png'].includes(ext)) continue;
    if (file.includes('-640w.') || file.includes('-1024w.') || file.includes('-1280w.') || file.includes('-1920w.')) continue;

    try {
      const inputBuffer = fs.readFileSync(fullPath);
      const meta = await sharp(inputBuffer).metadata();

      console.log(`[PROCESSING] ${file} | Input format: ${meta.format} | Input Dims: ${meta.width}x${meta.height}`);

      // Re-encode file to true WebP if it's an image file (preserve PNG for logo if transparent, but logo is PNG)
      if (ext !== '.png') {
        const trueWebpBuffer = await sharp(inputBuffer).webp({ quality: 90 }).toBuffer();
        
        // Target path always .webp
        const targetPath = fullPath.replace(/\.(jpeg|jpg|webp)$/i, '.webp');
        if (targetPath !== fullPath && fs.existsSync(fullPath)) {
          fs.unlinkSync(fullPath);
        }
        fs.writeFileSync(targetPath, trueWebpBuffer);

        // Generate responsive variants ONLY if intrinsic width >= 640px
        if (meta.width >= 640) {
          const baseName = path.basename(targetPath, '.webp');
          const parentDir = path.dirname(targetPath);
          const widths = [640, 1024, 1280, 1920].filter((w) => w <= meta.width + 200);

          for (const w of widths) {
            const variantPath = path.join(parentDir, `${baseName}-${w}w.webp`);
            await sharp(inputBuffer)
              .resize({ width: w, withoutEnlargement: true })
              .webp({ quality: 90 })
              .toFile(variantPath);
            console.log(`  -> Generated genuine variant: ${path.basename(variantPath)} (${w}w)`);
          }
        }
      }
    } catch (e) {
      console.error(`Error processing ${file}:`, e.message);
    }
  }
}

async function fixCandidateFiles() {
  const candDir = 'public/assets/images/candidates';
  const targetDir = 'public/assets/images';

  if (!fs.existsSync(candDir)) return;

  const files = fs.readdirSync(candDir);
  for (const f of files) {
    const srcPath = path.join(candDir, f);
    if (fs.statSync(srcPath).isFile()) {
      // e.g. 69-640w.WEBP or 69.webp -> copy to targetDir cleanly
      let cleanName = f.toLowerCase();
      if (cleanName.endsWith('.webp')) {
        if (cleanName === '69-640w.webp') {
          cleanName = '69.webp';
        }
        const destPath = path.join(targetDir, cleanName);
        fs.copyFileSync(srcPath, destPath);
        console.log(`[COPIED CANDIDATE] ${f} -> public/assets/images/${cleanName}`);
      }
    }
  }
}

async function run() {
  console.log('=== STEP 1: FIX CANDIDATE IMAGE FILES ===');
  await fixCandidateFiles();

  console.log('\n=== STEP 2: CLEAN FAKE VARIANTS ===');
  await cleanFakeVariants('public/assets/images');

  console.log('\n=== STEP 3: RE-ENCODE & GENERATE TRUE RESPONSIVE VARIANTS ===');
  await reencodeAndGenerateVariants('public/assets/images');

  console.log('\n=== COMPLETE ===');
}

run().catch(console.error);
