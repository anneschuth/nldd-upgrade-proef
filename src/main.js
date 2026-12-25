import '@nldd/design-system';

const editor = document.querySelector('nldd-rich-text-editor');
const button = document.querySelector('#markeer');

button.addEventListener('click', () => editor.toggleTextHighlight());
