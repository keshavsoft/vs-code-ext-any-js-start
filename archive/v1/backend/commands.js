import * as vscode from 'vscode';
import { getWebviewContent } from '../frontend/webview.js';

export function registerHelloCommand(context) {
  const disposable = vscode.commands.registerCommand('vs-code-ext-any-js-start.helloWorld', function () {
    const panel = vscode.window.createWebviewPanel(
      'helloWorldWebview',
      'Hello World (Webview)',
      vscode.ViewColumn.One,
      { enableScripts: true }
    );

    panel.webview.html = getWebviewContent();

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
