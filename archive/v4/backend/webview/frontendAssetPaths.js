import path from 'path';
import { fileURLToPath } from 'url';

export function getFrontendAssetPaths() {
  const currentFile = fileURLToPath(import.meta.url);
  const currentDir = path.dirname(currentFile);
  const frontendDir = path.join(currentDir, '..', '..', 'frontend');
  const mediaDir = path.join(frontendDir, 'media');

  return {
    htmlDiskPath: path.join(frontendDir, 'index.html'),
    scriptFsPath: path.join(mediaDir, 'script.js'),
    styleFsPath: path.join(mediaDir, 'styles.css')
  };
}

export default { getFrontendAssetPaths };
