export function getWebviewContent() {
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
      vscode.postMessage({ command: 'send', text: v });
      input.value = '';
    });

    window.addEventListener('message', event => {
      const msg = event.data;
      if (msg.command === 'reply') {
        append('Extension: ' + msg.text, 'from-ext');
      }
    });
  </script>
</body>
</html>`;
}

export default { getWebviewContent };
