import fs from 'fs';

export function loadHelloWorldHtmlTemplate(htmlDiskPath) {
  try {
    return fs.readFileSync(htmlDiskPath, 'utf8');
  } catch (e) {
    return `<html><body><h3>Failed to load webview content: ${e.message}</h3></body></html>`;
  }
}

export default { loadHelloWorldHtmlTemplate };
