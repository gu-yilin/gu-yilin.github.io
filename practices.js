// The circles are native SVG links. Retain the original Space key shortcut
// alongside Enter and native shortcuts like opening a project group in a new tab.
document.querySelectorAll('.practice').forEach(link => {
  link.addEventListener('keydown', event => {
    if (event.key === ' ' && !event.altKey && !event.metaKey && !event.ctrlKey) {
      event.preventDefault();
      if (!event.repeat) link.dispatchEvent(new MouseEvent('click', {bubbles: true, cancelable: true, view: window}));
    }
  });
});
