(function () {
  const vscode = acquireVsCodeApi();
  const messagesEl = document.getElementById('messages');
  const input = document.getElementById('msg');
  const sendBtn = document.getElementById('send');
  const dataBtn = document.getElementById('data');

  function appendMessage(text, className) {
    const item = document.createElement('div');
    item.className = 'msg ' + className;
    item.textContent = text;
    messagesEl.appendChild(item);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  }

  function sendMessageToExtension() {
    const text = input.value.trim();

    if (!text) {
      return;
    }

    appendMessage('Webview: ' + text, 'from-webview');
    vscode.postMessage({ command: 'send', text });
    input.value = '';
  }

  sendBtn.addEventListener('click', sendMessageToExtension);
  dataBtn.addEventListener('click', () => {
    vscode.postMessage({ command: 'data' });
  });

  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      sendMessageToExtension();
    }
  });

  window.addEventListener('message', event => {
    const message = event.data;

    if (message.command === 'reply') {
      appendMessage('Extension: ' + message.text, 'from-extension');
    }

    if (message.command === 'data') {
      appendMessage('Data: ' + JSON.stringify(message.data), 'from-extension');
    }

    if (message.command === 'error') {
      appendMessage('Error: ' + message.text, 'from-extension');
    }
  });
})();
