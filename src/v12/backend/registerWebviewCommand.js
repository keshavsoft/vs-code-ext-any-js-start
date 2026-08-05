import * as vscode from 'vscode';
import { openCommandWebview } from './webview/openCommandWebview.js';

const commandId = 'addTableName';

export function registerWebviewCommand(context) {
  const disposable = vscode.commands.registerCommand(commandId, (uri) => {
    openCommandWebview(context, uri);
  });

  context.subscriptions.push(disposable);
}

export default { registerWebviewCommand };
