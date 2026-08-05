import * as vscode from 'vscode';
import { openHelloWorldWebviewPanel } from './helloWorldWebviewPanelOrchestrator.js';

export function registerHelloWorldWebviewCommand(context) {
  const disposable = vscode.commands.registerCommand('vs-code-ext-any-js-start.helloWorld', () => {
    openHelloWorldWebviewPanel(context);
  });

  context.subscriptions.push(disposable);
}

export default { registerHelloWorldWebviewCommand };
