export function hookExtensionMessages({ appendMessage }) {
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
}
