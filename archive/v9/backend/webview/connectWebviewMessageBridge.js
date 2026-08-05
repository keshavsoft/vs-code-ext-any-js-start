import * as vscode from 'vscode';

export function connectWebviewMessageBridge({ panel, context, subscriptions }) {
  panel.webview.onDidReceiveMessage(async message => {
    if (message.command === 'load') {
      const dataUri = vscode.Uri.joinPath(context.extensionUri, 'src', 'v9', 'data.json');

      try {
        const bytes = await vscode.workspace.fs.readFile(dataUri);
        const text = Buffer.from(bytes).toString('utf8');
        const data = JSON.parse(text);

        panel.webview.postMessage({
          command: 'formLoad',
          name: data.name,
          message: data.message
        });
      } catch (error) {
        panel.webview.postMessage({
          command: 'error',
          text: `Could not read data.json: ${error.message}`
        });
      }

      return;
    }

    if (message.command === 'data') {
      const dataUri = vscode.Uri.joinPath(context.extensionUri, 'src', 'v9', 'data.json');

      try {
        const bytes = await vscode.workspace.fs.readFile(dataUri);
        const text = Buffer.from(bytes).toString('utf8');

        panel.webview.postMessage({
          command: 'data',
          data: JSON.parse(text)
        });
      } catch (error) {
        panel.webview.postMessage({
          command: 'error',
          text: `Could not read data.json: ${error.message}`
        });
      }

      return;
    }

    if (message.command !== 'send') {
      return;
    }

    console.log('Message from webview:', message.text);
    panel.webview.postMessage({
      command: 'reply',
      text: `Extension received: ${message.text}----`
    });
  }, undefined, subscriptions);
}

export default { connectWebviewMessageBridge };
