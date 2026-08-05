export function addMessageListeners({ vscode, elements }) {
  window.addEventListener('message', event => {
    const message = event.data;

    if (message.command === 'configFound') {
      console.log('Frontend: config.json found and read in user space:', JSON.stringify(message.data));
      // Send it to the backend
      vscode.postMessage({ command: 'sendConfig', data: message.data });
    }

    if (message.command === 'configNotFound') {
      console.log('Frontend: config.json not found or could not be read in user space.', message.error || '');
    }

    if (message.command === 'receiveData') {
      console.log('Frontend: received data.json contents:', JSON.stringify(message.data));
    }

    if (message.command === 'error') {
      console.log('Frontend error:', message.text);
    }
  });
}
