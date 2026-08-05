import { addClickListeners } from './click/addClickListeners.js';
import { addMessageListeners } from './message/addMessageListeners.js';

export function addListeners({ vscode, elements }) {
  addClickListeners({ vscode, elements });
  addMessageListeners({ vscode, elements });
}
