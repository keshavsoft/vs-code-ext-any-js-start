export function addClickListeners({ vscode, elements, sendMessage }) {
  elements.sendBtn.addEventListener('click', sendMessage);

  elements.dataBtn.addEventListener('click', () => {
    vscode.postMessage({ command: 'data' });
  });
}
