/**
 * Image Optimization Script
 * Converts images to WebP, implements lazy loading, and optimizes file sizes
 */

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

class ImageOptimizer {
  constructor() {
    this.inputDir = './src/assets/images';
    this.outputDir = './public/optimized-images';
    this.supportedFormats = ['.jpg', '.jpeg', '.png', '.webp'];
    this.qualitySettings = {
      webp: 85,
      jpeg: 90,
      png: 90
    };
  }

  async optimizeImage(inputPath, outputPath, format = 'webp') {
    try {
      const image = sharp(inputPath);
      const metadata = await image.metadata();

      // Calculate optimal dimensions
      const maxWidth = 1920;
      const maxHeight = 1080;

      let width = metadata.width;
      let height = metadata.height;

      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }

      // Optimize based on format
      let pipeline = image.resize(width, height, {
        fit: 'inside',
        withoutEnlargement: true
      });

      switch (format) {
        case 'webp':
          pipeline = pipeline.webp({
            quality: this.qualitySettings.webp,
            effort: 6
          });
          break;
        case 'jpeg':
          pipeline = pipeline.jpeg({
            quality: this.qualitySettings.jpeg,
            progressive: true
          });
          break;
        case 'png':
          pipeline = pipeline.png({
            quality: this.qualitySettings.png,
            compressionLevel: 9
          });
          break;
      }

      await pipeline.toFile(outputPath);

      const originalSize = fs.statSync(inputPath).size;
      const optimizedSize = fs.statSync(outputPath).size;
      const savings = ((originalSize - optimizedSize) / originalSize * 100).toFixed(2);

      console.log(`✅ Optimized: ${path.basename(inputPath)}`);
      console.log(`   Original: ${(originalSize / 1024).toFixed(2)}KB`);
      console.log(`   Optimized: ${(optimizedSize / 1024).toFixed(2)}KB`);
      console.log(`   Savings: ${savings}%`);

      return {
        originalSize,
        optimizedSize,
        savings: parseFloat(savings)
      };

    } catch (error) {
      console.error(`❌ Error optimizing ${inputPath}:`, error.message);
      return null;
    }
  }

  async generateResponsiveImages(inputPath, baseName) {
    const sizes = [
      { width: 320, suffix: 'sm' },
      { width: 640, suffix: 'md' },
      { width: 1024, suffix: 'lg' },
      { width: 1920, suffix: 'xl' }
    ];

    const results = [];

    for (const size of sizes) {
      const outputPath = path.join(this.outputDir, `${baseName}-${size.suffix}.webp`);
      const result = await this.optimizeImage(inputPath, outputPath, 'webp');
      if (result) {
        results.push({ ...size, ...result });
      }
    }

    return results;
  }

  async processAllImages() {
    console.log('🚀 Starting image optimization...');

    // Create output directory
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }

    const files = fs.readdirSync(this.inputDir);
    const imageFiles = files.filter(file =>
      this.supportedFormats.some(format =>
        file.toLowerCase().endsWith(format)
      )
    );

    let totalOriginalSize = 0;
    let totalOptimizedSize = 0;
    const results = [];

    for (const file of imageFiles) {
      const inputPath = path.join(this.inputDir, file);
      const baseName = path.parse(file).name;

      // Generate WebP version
      const webpPath = path.join(this.outputDir, `${baseName}.webp`);
      const result = await this.optimizeImage(inputPath, webpPath, 'webp');

      if (result) {
        totalOriginalSize += result.originalSize;
        totalOptimizedSize += result.optimizedSize;
        results.push(result);
      }

      // Generate responsive images
      await this.generateResponsiveImages(inputPath, baseName);
    }

    const totalSavings = ((totalOriginalSize - totalOptimizedSize) / totalOriginalSize * 100).toFixed(2);

    console.log('\n📊 Optimization Summary:');
    console.log(`   Files processed: ${results.length}`);
    console.log(`   Total original size: ${(totalOriginalSize / 1024 / 1024).toFixed(2)}MB`);
    console.log(`   Total optimized size: ${(totalOptimizedSize / 1024 / 1024).toFixed(2)}MB`);
    console.log(`   Total savings: ${totalSavings}%`);

    // Generate srcset HTML
    this.generateSrcsetHTML(results);

    return results;
  }

  generateSrcsetHTML(results) {
    const htmlTemplate = `
<!-- Optimized Images with Responsive Srcset -->
<picture>
  <source 
    media="(max-width: 320px)" 
    srcset="optimized-images/IMAGE_NAME-sm.webp"
    type="image/webp"
  >
  <source 
    media="(max-width: 640px)" 
    srcset="optimized-images/IMAGE_NAME-md.webp"
    type="image/webp"
  >
  <source 
    media="(max-width: 1024px)" 
    srcset="optimized-images/IMAGE_NAME-lg.webp"
    type="image/webp"
  >
  <source 
    media="(min-width: 1025px)" 
    srcset="optimized-images/IMAGE_NAME-xl.webp"
    type="image/webp"
  >
  <img 
    src="optimized-images/IMAGE_NAME.webp" 
    alt="Optimized image"
    loading="lazy"
    decoding="async"
  >
</picture>
    `;

    fs.writeFileSync(
      path.join(this.outputDir, 'srcset-template.html'),
      htmlTemplate
    );

    console.log('📝 Generated srcset template: optimized-images/srcset-template.html');
  }
}

// Run optimization if called directly
if (require.main === module) {
  const optimizer = new ImageOptimizer();
  optimizer.processAllImages().catch(console.error);
}

module.exports = ImageOptimizer;
