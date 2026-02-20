// Filename: test/update-translations.ts
// Version: v0.6.1

import * as fs from 'fs';
import * as path from 'path';

const settingsTranslation = {
  "title": "Settings",
  "subtitle": "Customize your RouterSpec experience",
  "backToHome": "Back to Home",
  "appearance": "Appearance",
  "theme": "Theme",
  "themeLight": "Light",
  "themeDark": "Dark",
  "themeAuto": "Auto",
  "defaultView": "Default View",
  "viewGrid": "Grid View",
  "viewList": "List View",
  "compactMode": "Compact Mode",
  "compactModeDesc": "Reduce card spacing, show more content",
  "enableAnimations": "Enable Animations",
  "enableAnimationsDesc": "Page transitions and interactive animations",
  "listSettings": "List Settings",
  "defaultSort": "Default Sort",
  "sortReleaseDesc": "Release Date (Newest First)",
  "sortPriceAsc": "Price (Low to High)",
  "sortPriceDesc": "Price (High to Low)",
  "sortModelAsc": "Model (A-Z)",
  "itemsPerPage": "Items per Page",
  "showQuickView": "Show Quick View",
  "showQuickViewDesc": "Show quick view button in list",
  "displayOptions": "Display Options",
  "showReleaseYear": "Show Release Year",
  "showReleaseYearDesc": "Show product release year on cards",
  "showPrice": "Show Price",
  "showPriceDesc": "Show product price on cards",
  "showSpecs": "Show Spec Summary",
  "showSpecsDesc": "Show key specifications on cards",
  "languageRegion": "Language & Region",
  "interfaceLanguage": "Interface Language",
  "advanced": "Advanced",
  "confirmOnReset": "Confirm on Reset",
  "confirmOnResetDesc": "Show confirmation dialog before resetting settings",
  "resetAllSettings": "Reset All Settings",
  "resetAllSettingsDesc": "Restore to default configuration",
  "reset": "Reset",
  "resetConfirmMessage": "Are you sure you want to reset all settings? This will restore the default configuration."
};

const messagesDir = path.join(__dirname, '..', 'app', 'i18n', 'messages');
const files = fs.readdirSync(messagesDir).filter(f => f.endsWith('.json'));

const skipFiles = ['zh-cn.json', 'zh-tw.json', 'en.json'];

files.forEach(file => {
  if (skipFiles.includes(file)) {
    console.log(`Skipping ${file} (already updated)`);
    return;
  }

  const filePath = path.join(messagesDir, file);
  const content = JSON.parse(fs.readFileSync(filePath, 'utf-8'));

  if (!content.settings) {
    content.settings = settingsTranslation;
    fs.writeFileSync(filePath, JSON.stringify(content, null, 2), 'utf-8');
    console.log(`Updated ${file}`);
  } else {
    console.log(`Skipping ${file} (settings already exists)`);
  }
});

console.log('Done!');
