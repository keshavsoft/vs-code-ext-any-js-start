import { addListeners } from './addListeners/addListeners.js';
import { getElements } from './dom/getElements.js';
import { appendMessage } from './messages/appendMessage.js';

const vscode = acquireVsCodeApi();
const elements = getElements();

addListeners({ vscode, elements, appendMessage });

vscode.postMessage({ command: 'load' });
