(function () {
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
    vscode.postMessage({ command: 'send', text: v });
    input.value = '';
  });

  window.addEventListener('message', event => {
    const msg = event.data;
    if (msg.command === 'reply') {
      append('Extension: ' + msg.text, 'from-ext');
    }
  });
})();