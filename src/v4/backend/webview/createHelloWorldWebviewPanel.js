import * as vscode from 'vscode';

export function createHelloWorldWebviewPanel() {
  return vscode.window.createWebviewPanel(
    'helloWorldWebview',
    'Hello World (Webview)',
    vscode.ViewColumn.One,
    { enableScripts: true }
  );
}

export default { createHelloWorldWebviewPanel };
