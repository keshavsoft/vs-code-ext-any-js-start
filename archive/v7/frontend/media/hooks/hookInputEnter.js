export function hookInputEnter({ input, sendMessage }) {
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  });
}
