import * as vscode from 'vscode';

const panelType = 'commandWebview';
const panelTitle = 'Command Webview';

export function createCommandWebviewPanel() {
  return vscode.window.createWebviewPanel(
    panelType,
    panelTitle,
    vscode.ViewColumn.One,
    { enableScripts: true }
  );
}

export default { createCommandWebviewPanel };
