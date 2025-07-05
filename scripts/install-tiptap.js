const { execSync } = require('child_process');

const packages = [
  '@tiptap/react',
  '@tiptap/starter-kit',
  '@tiptap/extension-placeholder',
  '@tiptap/extension-underline',
  '@tiptap/extension-text-align',
  '@tiptap/extension-highlight',
  '@tiptap/extension-color',
  '@tiptap/extension-text-style',
  '@tiptap/extension-link',
  '@tiptap/extension-image',
  '@tiptap/extension-code-block-lowlight',
  'lowlight',
  '@tiptap/extension-table',
  '@tiptap/extension-table-row',
  '@tiptap/extension-table-header',
  '@tiptap/extension-table-cell',
  '@tiptap/extension-task-list',
  '@tiptap/extension-task-item',
  '@tiptap/extension-character-count',
];

console.log('📦 Installing TipTap dependencies...');
const command = `npm install ${packages.join(' ')}`;
execSync(command, { stdio: 'inherit' });
console.log('✅ TipTap packages installed successfully!');