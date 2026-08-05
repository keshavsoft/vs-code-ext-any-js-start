import * as vscode from 'vscode';

export function connectWebviewMessageBridge({ panel, context, subscriptions }) {
  panel.webview.onDidReceiveMessage(async message => {
    // 1. Read config.json from workspace and return it to UI
    if (message.command === 'readConfig') {
      const workspaceFolders = vscode.workspace.workspaceFolders;
      if (workspaceFolders && workspaceFolders.length > 0) {
        const configUri = vscode.Uri.joinPath(workspaceFolders[0].uri, 'config.json');
        try {
          const bytes = await vscode.workspace.fs.readFile(configUri);
          const text = Buffer.from(bytes).toString('utf8');
          const data = JSON.parse(text);
          console.log('Backend: config.json found and read from workspace.');
          panel.webview.postMessage({
            command: 'configFound',
            data: data
          });
        } catch (error) {
          console.log('Backend: config.json not found or could not be read:', error.message);
          panel.webview.postMessage({
            command: 'configNotFound',
            error: error.message
          });
        }
      } else {
        console.log('Backend: No workspace folder open.');
        panel.webview.postMessage({
          command: 'configNotFound',
          error: 'No workspace folder open'
        });
      }
      return;
    }

    // 2. Receive the config data sent from the frontend and log it
    if (message.command === 'sendConfig') {
      console.log('Backend received config from frontend:', JSON.stringify(message.data));
      return;
    }

    // 3. Read data.json and send to UI when receive is clicked
    if (message.command === 'receive') {
      const dataUri = vscode.Uri.joinPath(context.extensionUri, 'src', 'v10', 'data.json');
      try {
        const bytes = await vscode.workspace.fs.readFile(dataUri);
        const text = Buffer.from(bytes).toString('utf8');
        const data = JSON.parse(text);
        console.log('Backend: data.json read successfully.');
        panel.webview.postMessage({
          command: 'receiveData',
          data: data
        });
      } catch (error) {
        console.log('Backend error reading data.json:', error.message);
        panel.webview.postMessage({
          command: 'error',
          text: `Could not read data.json: ${error.message}`
        });
      }
      return;
    }
  }, undefined, subscriptions);
}

export default { connectWebviewMessageBridge };
