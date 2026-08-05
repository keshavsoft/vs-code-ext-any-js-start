import * as vscode from 'vscode';
import { openCommandWebview } from './webview/openCommandWebview.js';

const commandId = 'vs-code-ext-any-js-start.helloWorld';

export function registerWebviewCommand(context) {
  const disposable = vscode.commands.registerCommand(commandId, () => {
    openCommandWebview(context);
  });

  context.subscriptions.push(disposable);
}

export default { registerWebviewCommand };
