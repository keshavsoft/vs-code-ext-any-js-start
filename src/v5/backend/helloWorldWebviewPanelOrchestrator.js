import { createHelloWorldWebviewPanel } from './webview/createHelloWorldWebviewPanel.js';
import { renderHelloWorldWebviewHtml } from './webview/renderHelloWorldWebviewHtml.js';
import { connectHelloWorldMessageReplies } from './webview/connectHelloWorldMessageReplies.js';

export function openHelloWorldWebviewPanel(context) {
  const panel = createHelloWorldWebviewPanel();

  panel.webview.html = renderHelloWorldWebviewHtml(panel.webview);
  connectHelloWorldMessageReplies({ panel, subscriptions: context.subscriptions });
}

export default { openHelloWorldWebviewPanel };
