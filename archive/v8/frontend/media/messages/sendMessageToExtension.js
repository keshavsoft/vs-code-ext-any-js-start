export function sendMessageToExtension({ vscode, elements, appendMessage }) {
  const text = elements.input.value.trim();

  if (!text) {
    return;
  }

  appendMessage('Webview: ' + text, 'from-webview');
  vscode.postMessage({ command: 'send', text });
  elements.input.value = '';
}
