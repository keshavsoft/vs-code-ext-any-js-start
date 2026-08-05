export function getElements() {
  return {
    foldersListContainer: document.getElementById('folders-list-container'),
    schemasListContainer: document.getElementById('schemas-list-container'),
    blueprintPreviewContainer: document.getElementById('blueprint-preview-container'),
    blueprintColumnsCount: document.getElementById('blueprint-columns-count'),
    blueprintTitle: document.getElementById('blueprint-title'),
    blueprintColumnsList: document.getElementById('blueprint-columns-list'),
    folderNameInput: document.getElementById('folder-name'),
    statusDiv: document.getElementById('status'),
    terminalContainer: document.getElementById('terminal-container'),
    terminalBody: document.getElementById('terminal-body'),
    summaryDiv: document.getElementById('summary'),
  };
}
