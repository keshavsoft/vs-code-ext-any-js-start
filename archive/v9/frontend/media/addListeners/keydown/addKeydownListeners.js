export function addKeydownListeners({ elements, sendMessage }) {
  elements.input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  });
}
