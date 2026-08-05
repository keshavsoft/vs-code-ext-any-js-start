import * as vscode from 'vscode';
import { getFrontendAssetPaths } from './frontendAssetPaths.js';
import { loadHtmlTemplate } from './loadHtmlTemplate.js';

export function renderWebviewHtml(webview) {
  const { htmlPath, scriptPath, stylePath } = getFrontendAssetPaths();
  const styleUri = webview.asWebviewUri(vscode.Uri.file(stylePath));
  const scriptUri = webview.asWebviewUri(vscode.Uri.file(scriptPath));
  const html = loadHtmlTemplate(htmlPath);

  return html
    .replace(/%STYLE%/g, styleUri.toString())
    .replace(/%SCRIPT%/g, scriptUri.toString());
}

export default { renderWebviewHtml };
