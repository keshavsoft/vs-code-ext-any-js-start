import path from 'path';
import { fileURLToPath } from 'url';

export function getFrontendAssetPaths() {
  const currentFile = fileURLToPath(import.meta.url);
  const currentDir = path.dirname(currentFile);
  const frontendDir = path.join(currentDir, '..', '..', 'frontend');
  const mediaDir = path.join(frontendDir, 'media');

  return {
    htmlPath: path.join(frontendDir, 'index.html'),
    scriptPath: path.join(mediaDir, 'script.js'),
    stylePath: path.join(mediaDir, 'styles.css')
  };
}

export default { getFrontendAssetPaths };
