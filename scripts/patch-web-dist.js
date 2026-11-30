const fs = require('fs');
const path = require('path');

function walk(dir) {
  if (!fs.existsSync(dir)) return;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(full);
    } else if (entry.name.endsWith('.js')) {
      const content = fs.readFileSync(full, 'utf8');
      if (content.includes('import.meta')) {
        const patched = content.replace(/\bimport\.meta\b/g, '({ url: "", env: {} })');
        fs.writeFileSync(full, patched, 'utf8');
      }
    }
  }
}

walk('dist');