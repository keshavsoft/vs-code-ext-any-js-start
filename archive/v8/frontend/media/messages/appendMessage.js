export function appendMessage(text, className) {
  const messagesEl = document.getElementById('messages');
  const item = document.createElement('div');

  item.className = 'msg ' + className;
  item.textContent = text;
  messagesEl.appendChild(item);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}
