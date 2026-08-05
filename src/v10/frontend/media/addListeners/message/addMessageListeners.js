export function addMessageListeners({ elements, appendMessage }) {
  window.addEventListener('message', event => {
    const message = event.data;

    if (message.command === 'reply') {
      appendMessage('Extension: ' + message.text, 'from-extension');
    }

    if (message.command === 'data') {
      appendMessage('Data: ' + JSON.stringify(message.data), 'from-extension');
    }

    if (message.command === 'formLoad') {
      if (elements.heading && message.name) {
        elements.heading.textContent = message.name;
      }
      if (message.message !== undefined) {
        appendMessage('Message: ' + message.message, 'from-extension');
      }
    }

    if (message.command === 'error') {
      appendMessage('Error: ' + message.text, 'from-extension');
    }
  });
}
