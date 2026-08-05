import { connectWebviewMessageBridge } from './connectWebviewMessageBridge.js';
import { createCommandWebviewPanel } from './createCommandWebviewPanel.js';
import { renderWebviewHtml } from './renderWebviewHtml.js';

export function openCommandWebview(context, uri) {
  const panel = createCommandWebviewPanel();

  panel.webview.html = renderWebviewHtml(panel.webview);
  connectWebviewMessageBridge({ panel, context, uri, subscriptions: context.subscriptions });
}

export default { openCommandWebview };
