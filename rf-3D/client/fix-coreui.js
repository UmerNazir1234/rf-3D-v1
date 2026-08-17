const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'node_modules', '@coreui', 'coreui', 'scss', '_variables.scss');

if (fs.existsSync(filePath)) {
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Replace buggy SVG encodings that crash postcss-svgo
  content = content.replace(/data:image\/svg\+xml,%3csvg/g, 'data:image/svg+xml;charset=utf-8,%3Csvg');
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log('Successfully patched @coreui SVGs to fix postcss-svgo build errors.');
} else {
  console.log('Could not find @coreui variables file to patch.');
}
