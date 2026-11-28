(() => {
  const dialog = document.querySelector('.image-preview');
  const image = dialog.querySelector('.image-preview__image');
  const closeButton = dialog.querySelector('.image-preview__close');

  if (typeof dialog.showModal !== 'function') return;

  document.querySelectorAll('.research-image').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      dialog.showModal();
      closeButton.focus();
    });
  });

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    image.removeAttribute('src');
    image.alt = '';
  });
})();
