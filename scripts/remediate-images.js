import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

async function processDirectory(dirPath) {
  const files = fs.readdirSync(dirPath);
  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    const stat = fs.statSync(fullPath);

    if (stat.isDirectory()) {
      await processDirectory(fullPath);
      continue;
    }

    // Skip already generated variant files
    if (file.includes('-640w') || file.includes('-1024w') || file.includes('-1280w') || file.includes('-1920w')) {
      continue;
    }

    if (file.endsWith('.webp') || file.endsWith('.jpg') || file.endsWith('.jpeg')) {
      const inputBuffer = fs.readFileSync(fullPath);
      const metadata = await sharp(inputBuffer).metadata();

      // Re-encode image into genuine binary WebP format
      const webpBuffer = await sharp(inputBuffer).webp({ quality: 88 }).toBuffer();
      fs.writeFileSync(fullPath, webpBuffer);

      // Generate responsive variants
      const ext = path.extname(file);
      const baseName = path.basename(file, ext);

      const variantWidths = [640, 1024, 1280, 1920];
      for (const w of variantWidths) {
        const variantPath = path.join(dirPath, `${baseName}-${w}w.webp`);
        await sharp(inputBuffer)
          .resize({ width: w, withoutEnlargement: true })
          .webp({ quality: 88 })
          .toFile(variantPath);
      }

      console.log(`[REMEDIATED] ${file} | Input format: ${metadata.format} | Input Dims: ${metadata.width}x${metadata.height} | WebP Size: ${webpBuffer.length} bytes`);
    }
  }
}

async function run() {
  console.log('=== HIR MEDIA IMAGE REMEDIATION & VARIANT GENERATION ===');
  await processDirectory(path.resolve('public/assets/images'));
  console.log('=== REMEDIATION COMPLETE ===');
}

run().catch(console.error);
