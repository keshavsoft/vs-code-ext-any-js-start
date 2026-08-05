export function connectHelloWorldMessageReplies({ panel, subscriptions }) {
  panel.webview.onDidReceiveMessage(message => {
    if (message.command !== 'send') {
      return;
    }

    console.log('Message from webview:', message.text);
    panel.webview.postMessage({
      command: 'reply',
      text: `Extension received: ${message.text}`
    });
  }, undefined, subscriptions);
}

export default { connectHelloWorldMessageReplies };
