import * as vscode from 'vscode';
import fs from 'fs';
import path from 'path';

export function registerHelloCommand(context) {
  const disposable = vscode.commands.registerCommand('vs-code-ext-any-js-start.helloWorld', function () {
    const panel = vscode.window.createWebviewPanel(
      'helloWorldWebview',
      'Hello World (Webview)',
      vscode.ViewColumn.One,
      { enableScripts: true }
    );

    // Build URIs for the webview to load local resources
    const styleUri = panel.webview.asWebviewUri(vscode.Uri.joinPath(context.extensionUri, 'src', 'v2', 'frontend', 'media', 'styles.css'));
    const scriptUri = panel.webview.asWebviewUri(vscode.Uri.joinPath(context.extensionUri, 'src', 'v2', 'frontend', 'media', 'script.js'));
    const htmlDiskPath = vscode.Uri.joinPath(context.extensionUri, 'src', 'v2', 'frontend', 'media', 'index.html').fsPath;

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
