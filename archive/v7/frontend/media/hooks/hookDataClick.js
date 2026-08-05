export function hookDataClick({ vscode, dataBtn }) {
  dataBtn.addEventListener('click', () => {
    vscode.postMessage({ command: 'data' });
  });
}
