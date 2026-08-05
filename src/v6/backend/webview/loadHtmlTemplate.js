import fs from 'fs';

export function loadHtmlTemplate(htmlPath) {
  try {
    return fs.readFileSync(htmlPath, 'utf8');
  } catch (e) {
    return `<html><body><h3>Failed to load webview content: ${e.message}</h3></body></html>`;
  }
}

export default { loadHtmlTemplate };
