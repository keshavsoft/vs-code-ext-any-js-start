// v1 Orchestrator: wires backend and frontend modules for v1
import { registerHelloCommand } from './backend/commands.js';

export function register(context) {
  // Central place to register v1 commands, providers, and other features
  registerHelloCommand(context);
}

export default { register };
