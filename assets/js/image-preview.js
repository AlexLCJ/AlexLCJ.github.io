(() => {
  const dialog = document.querySelector('.image-preview');
  const image = dialog.querySelector('.image-preview__image');
  const documentFrame = dialog.querySelector('.image-preview__document');
  const documentLink = dialog.querySelector('.image-preview__open-document');
  const closeButton = dialog.querySelector('.image-preview__close');

  if (typeof dialog.showModal !== 'function') return;

  document.querySelectorAll('.research-image').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const isDocument = link.dataset.preview === 'pdf';
      image.hidden = isDocument;
      documentFrame.hidden = !isDocument;
      documentLink.hidden = !isDocument;
      const isChinese = document.documentElement.lang === 'zh-CN';
      dialog.setAttribute('aria-label', isChinese ? (isDocument ? '文档预览' : '图片预览') : (isDocument ? 'Document preview' : 'Image preview'));
      if (isDocument) {
        documentFrame.src = link.href;
        documentLink.href = link.href;
      } else {
        image.src = link.href;
        image.alt = link.querySelector('img').alt;
      }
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
    documentFrame.removeAttribute('src');
  });
})();
