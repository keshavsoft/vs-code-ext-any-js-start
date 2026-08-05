// The module 'vscode' contains the VS Code extensibility API
// Import the module and reference it with the alias vscode in your code below
const vscode = require('vscode');

// This method is called when your extension is activated
// Your extension is activated the very first time the command is executed

/**
 * @param {vscode.ExtensionContext} context
 */
function activate(context) {

	// Use the console to output diagnostic information (console.log) and errors (console.error)
	// This line of code will only be executed once when your extension is activated
	console.log('Congratulations, your extension "vs-code-ext-any-js-start" is now active!');

	// The command has been defined in the package.json file
	// Now provide the implementation of the command with  registerCommand
	// The commandId parameter must match the command field in package.json
	const disposable = vscode.commands.registerCommand('vs-code-ext-any-js-start.helloWorld', function () {
		// Create and show a new webview
		const panel = vscode.window.createWebviewPanel(
			'helloWorldWebview', // Identifies the type of the webview. Used internally
			'Hello World (Webview)', // Title of the panel displayed to the user
			vscode.ViewColumn.One, // Editor column to show the new webview panel in.
			{
				enableScripts: true
			}
		);

		// HTML content for the webview
		panel.webview.html = getWebviewContent();

		// Handle messages from the webview
		panel.webview.onDidReceiveMessage(message => {
			switch (message.command) {
				case 'send':
					console.log('Message from webview:', message.text);
					// Reply back to the webview to simulate a received message
					panel.webview.postMessage({ command: 'reply', text: `Extension received: ${message.text}` });
					return;
			}
		}, undefined, context.subscriptions);
	});

	context.subscriptions.push(disposable);
}

function getWebviewContent() {
		return `<!doctype html>
<html lang="en">
<head>
	<meta charset="UTF-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1.0" />
	<title>Message Panel</title>
	<style>
		body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; margin: 0; padding: 12px; }
		.messages { border: 1px solid #ddd; height: 300px; overflow:auto; padding:8px; background:#fff; }
		.msg { margin:6px 0; }
		.from-ext { color: #0066cc; }
		.from-web { color: #333; }
		.controls { display:flex; gap:8px; margin-top:8px; }
		input[type="text"] { flex:1; padding:6px; }
		button { padding:6px 10px; }
	</style>
</head>
<body>
	<h3>Extension Webview - Send / Receive</h3>
	<div class="messages" id="messages"></div>
	<div class="controls">
		<input id="msg" type="text" placeholder="Type a message" />
		<button id="send">Send</button>
	</div>

	<script>
		const vscode = acquireVsCodeApi();
		const messagesEl = document.getElementById('messages');
		const input = document.getElementById('msg');
		const sendBtn = document.getElementById('send');

		function append(text, cls) {
			const d = document.createElement('div');
			d.className = 'msg ' + cls;
			d.textContent = text;
			messagesEl.appendChild(d);
			messagesEl.scrollTop = messagesEl.scrollHeight;
		}

		sendBtn.addEventListener('click', () => {
			const v = input.value.trim();
			if (!v) return;
			append('You: ' + v, 'from-web');
			// send to extension
			vscode.postMessage({ command: 'send', text: v });
			input.value = '';
		});

		// Handle messages FROM the extension
		window.addEventListener('message', event => {
			const msg = event.data; // The JSON data our extension sent
			if (msg.command === 'reply') {
				append('Extension: ' + msg.text, 'from-ext');
			}
		});
	</script>
</body>
</html>`;
}

// This method is called when your extension is deactivated
function deactivate() {}

module.exports = {
	activate,
	deactivate
}
