import { addClickListeners } from './click/addClickListeners.js';
import { addKeydownListeners } from './keydown/addKeydownListeners.js';
import { addMessageListeners } from './message/addMessageListeners.js';
import { sendMessageToExtension } from '../messages/sendMessageToExtension.js';

export function addListeners({ vscode, elements, appendMessage }) {
  const sendMessage = () => {
    sendMessageToExtension({ vscode, elements, appendMessage });
  };

  addClickListeners({ vscode, elements, sendMessage });
  addKeydownListeners({ elements, sendMessage });
  addMessageListeners({ elements, appendMessage });
}
