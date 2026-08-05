import { showStatus, showSummary, completeStatus, clearTerminal, appendTerminalLog } from "../../uiPresenter.js";
import { renderFolders } from "../../renderers/renderFolders.js";
import { renderSchemas } from "../../renderers/renderSchemas.js";
import { selectSchema } from "../../renderers/selectSchema.js";

export function addMessageListeners({ vscode, elements }) {
    window.addEventListener("message", event => {
        const message = event.data;

        if (message.command === "status") {
            showStatus(message.text);
        }
        if (message.command === "summary") {
            showSummary(message.html);
        }
        if (message.command === "complete") {
            completeStatus(message.html);
        }
        if (message.command === "log") {
            appendTerminalLog(message.text, message.logType);
        }
        if (message.command === "startGeneration") {
            clearTerminal();
            const statusDiv = document.getElementById("status");
            if (statusDiv) statusDiv.classList.add("hidden");
        }

        if (message.command === "showFolders") {
            window.foldersAlreadyPresentList = message.foldersAlreadyPresent || [];
            window.schemasList = message.schemas || [];
            
            renderFolders(window.foldersAlreadyPresentList);
            renderSchemas(window.schemasList, handleSchemaSelect);
            
            if (window.schemasList.length > 0 && !window.selectedTableName) {
                handleSchemaSelect(window.schemasList[0]);
            }
        }
    });

    function handleSchemaSelect(schema) {
        selectSchema(schema, window.schemasList);
    }

    // Trigger load of folders and schemas from backend
    vscode.postMessage({ command: "loadSchemas" });
}
