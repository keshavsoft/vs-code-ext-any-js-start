import { registerWebviewCommand } from './registerWebviewCommand.js';

export function registerBackendCommands(context) {
  registerWebviewCommand(context);
}

export default { registerBackendCommands };
