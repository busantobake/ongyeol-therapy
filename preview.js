const reviewDialog = document.querySelector('#review-dialog');
const reviewImage = reviewDialog.querySelector('img');

for (const button of document.querySelectorAll('[data-open]')) {
  button.addEventListener('click', () => {
    document.getElementById(button.dataset.open).showModal();
  });
}

for (const button of document.querySelectorAll('[data-review]')) {
  button.addEventListener('click', () => {
    const thumbnail = button.querySelector('img');
    reviewImage.src = thumbnail.src;
    reviewImage.alt = thumbnail.alt;
    reviewDialog.showModal();
  });
}

for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const { left, right, top, bottom } = dialog.getBoundingClientRect();
    if (event.clientX < left || event.clientX > right ||
        event.clientY < top || event.clientY > bottom) {
      dialog.close();
    }
  });
}
