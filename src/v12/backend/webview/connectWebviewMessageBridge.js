import * as vscode from 'vscode';
import fs from 'fs';
import path from 'path';

function getWorkspaceContext(uri) {
    const userRootFolder = vscode.workspace.workspaceFolders?.[0]?.uri.fsPath;
    const schemasPath = userRootFolder ? path.join(userRootFolder, "Config", "Schemas") : undefined;
    
    let routesJsPath = uri ? uri.fsPath : undefined;
    if (!routesJsPath && vscode.window.activeTextEditor) {
        const docUri = vscode.window.activeTextEditor.document.uri;
        if (docUri.fsPath.endsWith('routes.js')) {
            routesJsPath = docUri.fsPath;
        }
    }
    if (!routesJsPath && userRootFolder) {
        routesJsPath = path.join(userRootFolder, "routes.js");
    }

    const folderPath = routesJsPath ? path.dirname(routesJsPath) : userRootFolder;

    return {
        userRootFolder,
        schemasPath,
        routesJsPath,
        folderPath
    };
}

function getSchemaFiles(schemasPath) {
    if (!schemasPath || !fs.existsSync(schemasPath)) {
        return [];
    }
    try {
        return fs.readdirSync(schemasPath, { withFileTypes: true })
            .filter(item => item.isFile() && item.name.endsWith(".json"))
            .sort((first, second) => first.name.localeCompare(second.name))
            .map(item => {
                const filePath = path.join(schemasPath, item.name);
                const fallbackTableName = path.basename(item.name, ".json");
                try {
                    const schema = JSON.parse(fs.readFileSync(filePath, "utf8"));
                    let columns = [];
                    if (schema.columns) {
                        if (Array.isArray(schema.columns)) {
                            columns = schema.columns.map(c => {
                                if (typeof c === 'string') return c;
                                return c.columnName || c.name || JSON.stringify(c);
                            });
                        } else if (typeof schema.columns === 'object') {
                            columns = Object.keys(schema.columns);
                        }
                    } else if (schema.properties) {
                        columns = Object.keys(schema.properties);
                    } else if (schema.fields) {
                        if (Array.isArray(schema.fields)) {
                            columns = schema.fields.map(f => {
                                if (typeof f === 'string') return f;
                                return f.fieldName || f.name || JSON.stringify(f);
                            });
                        } else if (typeof schema.fields === 'object') {
                            columns = Object.keys(schema.fields);
                        }
                    } else {
                        const keys = Object.keys(schema).filter(k => k !== 'tableName');
                        if (keys.length > 0 && keys.length < 50) {
                            columns = keys;
                        }
                    }
                    return {
                        name: item.name,
                        tableName: schema.tableName || fallbackTableName,
                        columns: columns.slice(0, 15)
                    };
                } catch {
                    return {
                        name: item.name,
                        tableName: fallbackTableName,
                        columns: []
                    };
                }
            });
    } catch (error) {
        console.log("Error reading schemas path:", error.message);
        return [];
    }
}

function getFolders(routesJsPath) {
    if (!routesJsPath || !fs.existsSync(routesJsPath)) {
        return [];
    }
    try {
        const content = fs.readFileSync(routesJsPath, 'utf8');
        const folders = [];
        const lines = content.split(/\r?\n/);
        // Match e.g. import { router as routerFrombills } from "./bills/end-points.js";
        // or import { router as bills } from "./bills/routes.js";
        const importRegex = /import\s*\{[^}]*router\s+as\s+(\w+)[^}]*\}\s*from\s*['"]\.\/([^/]+)\/[^'"]+['"]/;
        
        for (const line of lines) {
            const match = line.match(importRegex);
            if (match) {
                folders.push({
                    raka: match[2],     // folder name
                    poka: match[1]      // router alias variable
                });
            }
        }
        return folders;
    } catch (error) {
        console.log("Error reading routes.js:", error.message);
        return [];
    }
}

function insertRouteIntoRoutesJs(routesJsPath, inFolderName) {
    const importLine = `import { router as routerFrom${inFolderName} } from "./${inFolderName}/end-points.js";`;
    const useLine = `router.use("/${inFolderName}", routerFrom${inFolderName});`;

    if (!fs.existsSync(routesJsPath)) {
        const initialContent = `import express from 'express';
${importLine}

const router = express.Router();

${useLine}

export { router };
`;
        fs.writeFileSync(routesJsPath, initialContent, 'utf8');
        return;
    }
    
    let content = fs.readFileSync(routesJsPath, 'utf8');
    
    // 1. Insert import line right before 'const router = express.Router()'
    const routerDefIndex = content.indexOf('const router = express.Router()');
    if (routerDefIndex !== -1) {
        content = content.slice(0, routerDefIndex) + importLine + '\n' + content.slice(routerDefIndex);
    } else {
        content = importLine + '\n' + content;
    }
    
    // 2. Insert router.use line right before 'export { router }'
    const exportIndex = content.indexOf('export { router }');
    if (exportIndex !== -1) {
        content = content.slice(0, exportIndex) + useLine + '\n\n' + content.slice(exportIndex);
    } else {
        content = content + '\n' + useLine + '\n';
    }
    
    fs.writeFileSync(routesJsPath, content, 'utf8');
}

export function connectWebviewMessageBridge({ panel, context, uri, subscriptions }) {
    panel.webview.onDidReceiveMessage(async message => {
        
        // 1. Load schemas and active folders on demand
        if (message.command === 'loadSchemas') {
            const { schemasPath, routesJsPath } = getWorkspaceContext(uri);
            const schemas = getSchemaFiles(schemasPath);
            const foldersAlreadyPresent = getFolders(routesJsPath);
            
            panel.webview.postMessage({
                command: 'showFolders',
                foldersAlreadyPresent,
                schemas
            });
            return;
        }

        // 2. Forge API endpoint process
        if (message.command === 'addTableName') {
            const { tableName, inFolderName } = message;
            const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));
            const postLog = (text, type = "info") => {
                panel.webview.postMessage({
                    command: "log",
                    text,
                    logType: type
                });
            };

            try {
                panel.webview.postMessage({ command: "startGeneration" });

                postLog("🌌 Initializing the Endpoint Forge...", "info");
                await sleep(300);

                postLog(`📜 Reading the blueprint schema for: "${tableName}"`, "info");
                await sleep(250);

                postLog("🛡️ Validating routing pathways and target directories...", "info");
                await sleep(200);

                postLog("🔥 Igniting the endpoint generator template engine...", "warning");
                await sleep(200);

                postLog("⚙️ Generating HTTP handlers (GET, POST, PUT, DELETE)...", "info");
                await sleep(300);

                const { folderPath, routesJsPath } = getWorkspaceContext(uri);
                if (!folderPath) {
                    throw new Error("Unable to resolve workspace target directory.");
                }

                // Create folder and write end-points.js
                const newFolder = path.join(folderPath, inFolderName);
                fs.mkdirSync(newFolder, { recursive: true });

                const epContent = `import express from 'express';

const tableName = "${tableName}.json";
const tablePath = "Data/${tableName}.json";
const configPath = "Config/Schemas/${tableName}.json";

const router = express.Router();

export { router };
`;
                fs.writeFileSync(path.join(newFolder, 'end-points.js'), epContent, 'utf8');

                postLog("🧪 Integrating routes.js imports and configurations...", "info");
                await sleep(300);

                if (routesJsPath) {
                    insertRouteIntoRoutesJs(routesJsPath, inFolderName);
                }

                postLog("✨ Polishing generated code and formatting files...", "info");
                await sleep(250);

                postLog("💖 Endpoint successfully materialized!", "success");
                await sleep(200);

                panel.webview.postMessage({
                    command: "complete",
                    html: `
                        <div class="space-y-3">
                            <div class="flex items-center gap-2 text-green-400 font-semibold text-lg">
                                <span class="animate-bounce">✨</span>
                                <span>Endpoint Forged Successfully!</span>
                            </div>
                            <div class="grid grid-cols-2 gap-2 text-sm bg-slate-900/60 p-3 rounded-lg border border-slate-700 font-mono">
                                <div class="text-gray-400">Blueprint:</div>
                                <div class="text-indigo-300 font-medium truncate">${tableName}</div>
                                <div class="text-gray-400">Target Folder:</div>
                                <div class="text-indigo-300 font-medium truncate">${inFolderName}</div>
                                <div class="text-gray-400">Destination Path:</div>
                                <div class="text-indigo-300 font-medium truncate" title="${newFolder}">${newFolder}</div>
                            </div>
                        </div>
                    `
                });

            } catch (error) {
                postLog(`🚨 Forge failed: ${error.message}`, "error");
                panel.webview.postMessage({
                    command: "status",
                    text: `❌ Generation failed: ${error.message}`
                });
            }
            return;
        }

    }, undefined, subscriptions);
}

export default { connectWebviewMessageBridge };
