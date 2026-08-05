import { hookDataClick } from '../hooks/hookDataClick.js';
import { hookExtensionMessages } from '../hooks/hookExtensionMessages.js';
import { hookInputEnter } from '../hooks/hookInputEnter.js';
import { hookSendClick } from '../hooks/hookSendClick.js';
import { sendMessageToExtension } from '../messages/sendMessageToExtension.js';

export function addListeners({ vscode, elements, appendMessage }) {
  const sendMessage = () => {
    sendMessageToExtension({ vscode, elements, appendMessage });
  };

  hookSendClick({ sendBtn: elements.sendBtn, sendMessage });
  hookDataClick({ vscode, dataBtn: elements.dataBtn });
  hookInputEnter({ input: elements.input, sendMessage });
  hookExtensionMessages({ appendMessage });
}
