import * as vscode from 'vscode';
import { getFrontendAssetPaths } from './frontendAssetPaths.js';
import { loadHelloWorldHtmlTemplate } from './loadHelloWorldHtmlTemplate.js';

export function renderHelloWorldWebviewHtml(webview) {
  const { htmlDiskPath, scriptFsPath, styleFsPath } = getFrontendAssetPaths();
  const styleUri = webview.asWebviewUri(vscode.Uri.file(styleFsPath));
  const scriptUri = webview.asWebviewUri(vscode.Uri.file(scriptFsPath));
  const html = loadHelloWorldHtmlTemplate(htmlDiskPath);

  return html
    .replace(/%STYLE%/g, styleUri.toString())
    .replace(/%SCRIPT%/g, scriptUri.toString());
}

export default { renderHelloWorldWebviewHtml };
