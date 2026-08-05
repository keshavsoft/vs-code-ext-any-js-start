// Root activation entry. Keeps `activate`/`deactivate` here
// and dynamically delegates registration to the highest `vN` in `src/`.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

function loadHighestOrchestrator() {
	const __filename = fileURLToPath(import.meta.url);
	const __dirname = path.dirname(__filename);
	const srcDir = path.join(__dirname, 'src');

	let entries = [];
	try {
		entries = fs.readdirSync(srcDir, { withFileTypes: true });
	} catch (e) {
		return Promise.reject(new Error('Could not read src directory: ' + e.message));
	}

	const versions = entries
		.filter(d => d.isDirectory() && /^v\d+$/.test(d.name))
		.map(d => d.name)
		.sort((a, b) => parseInt(b.slice(1)) - parseInt(a.slice(1)));

	if (versions.length === 0) {
		// fallback: try unversioned orchestrator
		return import(new URL('./src/orchestrator.js', import.meta.url).href).catch(() => {
			return Promise.reject(new Error('No versioned orchestrator found and no fallback orchestrator present.'));
		});
	}

	const highest = versions[0];
	const moduleUrl = new URL(`./src/${highest}/orchestrator.js`, import.meta.url).href;
	return import(moduleUrl);
}

export function activate(context) {
	console.log('Congratulations, your extension "vs-code-ext-any-js-start" is now active!');
	return loadHighestOrchestrator().then(orchestrator => {
		if (orchestrator && typeof orchestrator.register === 'function') {
			orchestrator.register(context);
			return;
		}
		throw new Error('Orchestrator module does not export `register(context)`');
	});
}

export function deactivate() {
	// Commands and disposables are added to `context.subscriptions`
	// and will be disposed automatically when the extension is deactivated.
}
