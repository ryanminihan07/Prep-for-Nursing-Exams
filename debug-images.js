// Debug script to test image loading
import fs from 'fs';
import path from 'path';

console.log('=== Image Debug Analysis ===');
console.log('Current directory:', process.cwd());

// Check if images exist
const imagePaths = [
  'client/public/nursing-hero.svg',
  'client/public/images/nursing-hero.svg',
  'client/public/teas-hero.svg',
  'client/public/math-icon.svg'
];

imagePaths.forEach(imagePath => {
  try {
    const stats = fs.statSync(imagePath);
    console.log(`✓ ${imagePath} exists (${stats.size} bytes)`);
  } catch (err) {
    console.log(`✗ ${imagePath} not found`);
  }
});

// Check directory structure
try {
  const publicFiles = fs.readdirSync('client/public');
  console.log('\nclient/public contents:', publicFiles);
} catch (err) {
  console.log('Error reading client/public:', err.message);
}

try {
  const publicImagesFiles = fs.readdirSync('client/public/images');
  console.log('\nclient/public/images contents:', publicImagesFiles);
} catch (err) {
  console.log('client/public/images does not exist or is empty');
}