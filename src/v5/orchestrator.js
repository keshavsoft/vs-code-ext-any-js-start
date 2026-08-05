import { registerBackendCommands } from './backend/commands.js';

export function register(context) {
  registerBackendCommands(context);
}

export default { register };
