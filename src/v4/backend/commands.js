import { registerHelloWorldWebviewCommand } from './helloWorldWebviewCommand.js';

export function registerHelloCommand(context) {
  registerHelloWorldWebviewCommand(context);
}

export default { registerHelloCommand };
