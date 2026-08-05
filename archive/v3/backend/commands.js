import * as vscode from 'vscode';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

export function registerHelloCommand(context) {
  const disposable = vscode.commands.registerCommand('vs-code-ext-any-js-start.helloWorld', function () {
    const panel = vscode.window.createWebviewPanel(
      'helloWorldWebview',
      'Hello World (Webview)',
      vscode.ViewColumn.One,
      { enableScripts: true }
    );

    // Resolve media paths relative to this module (no hard-coded version)
    const __filename = fileURLToPath(import.meta.url);
    const __dirname = path.dirname(__filename);
    const mediaDir = path.join(__dirname, '..', 'frontend', 'media');

    const styleFsPath = path.join(mediaDir, 'styles.css');
    const scriptFsPath = path.join(mediaDir, 'script.js');
    const htmlDiskPath = path.join(__dirname, '..', 'frontend', 'index.html');

    // Convert to webview URIs using the panel's webview
    const styleUri = panel.webview.asWebviewUri(vscode.Uri.file(styleFsPath));
    const scriptUri = panel.webview.asWebviewUri(vscode.Uri.file(scriptFsPath));

    let html = '';
    try {
      html = fs.readFileSync(htmlDiskPath, 'utf8');
    } catch (e) {
      html = `<html><body><h3>Failed to load webview content: ${e.message}</h3></body></html>`;
    }

    // Replace placeholders with asWebviewUri strings
    html = html.replace(/%STYLE%/g, styleUri.toString()).replace(/%SCRIPT%/g, scriptUri.toString());

    panel.webview.html = html;

    panel.webview.onDidReceiveMessage(message => {
      switch (message.command) {
        case 'send':
          console.log('Message from webview:', message.text);
          panel.webview.postMessage({ command: 'reply', text: `Extension received: ${message.text}` });
          return;
      }
    }, undefined, context.subscriptions);
  });

  context.subscriptions.push(disposable);
}

export default { registerHelloCommand };
