export function addClickListeners({ vscode, elements }) {
  elements.sendBtn.addEventListener('click', () => {
    console.log('Send button clicked: checking for config.json...');
    vscode.postMessage({ command: 'readConfig' });
  });

  elements.receiveBtn.addEventListener('click', () => {
    console.log('Receive button clicked: getting data.json...');
    vscode.postMessage({ command: 'receive' });
  });
}
