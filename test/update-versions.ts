// Filename: test/update-versions.ts
// Version: v0.6.1

import * as fs from 'fs';
import * as path from 'path';

const targetVersion = 'v0.6.1';

const filesToUpdate = [
  'app/hooks/use-mobile.ts',
  'app/usage/page.tsx',
  'app/context/i18n-context.tsx',
  'app/components/language-switcher.tsx',
  'app/i18n/config.ts',
  'app/components/footer.tsx',
  'app/components/share-button.tsx',
  'app/lib/utils.ts',
  'app/page.tsx',
  'app/disclaimer/page.tsx',
  'app/hooks/use-click-outside.ts',
  'app/context/comparison-context.tsx',
  'app/hooks/useShare.ts',
  'app/components/spec-table.tsx',
  'app/lib/data.ts',
  'app/components/sort-dropdown.tsx',
  'app/components/reviews.tsx',
  'app/components/filter-dropdown.tsx',
  'app/components/comparison-bar.tsx',
  'app/compare/page.tsx',
  'app/routers/[id]/page.tsx',
  'app/components/quick-view-modal.tsx',
  'app/components/router-card.tsx',
  'app/routers/page.tsx',
];

filesToUpdate.forEach(file => {
  const filePath = path.join(__dirname, '..', file);
  if (fs.existsSync(filePath)) {
    let content = fs.readFileSync(filePath, 'utf-8');
    content = content.replace(/\/\/ Version: v[0-9]+\.[0-9]+\.[0-9]+/, `// Version: ${targetVersion}`);
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Updated ${file} to ${targetVersion}`);
  } else {
    console.log(`File not found: ${file}`);
  }
});

console.log('Done!');
