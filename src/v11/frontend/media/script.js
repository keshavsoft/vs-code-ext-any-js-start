import { addListeners } from './addListeners/addListeners.js';
import { getElements } from './dom/getElements.js';

const vscode = acquireVsCodeApi();
const elements = getElements();

addListeners({ vscode, elements });
