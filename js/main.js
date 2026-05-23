function initPopup() {
  const popup = document.getElementById('callbackPopup');
  const openBtns = document.querySelectorAll('.js-open-popup');
  const closeBtns = document.querySelectorAll('[data-close-popup]');

  if (!popup || !openBtns.length) {
    console.log('Popup не найден или нет кнопки открытия');
    return;
  }

  openBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      popup.classList.add('active');
      popup.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  closeBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      popup.classList.remove('active');
      popup.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popup.classList.contains('active')) {
      popup.classList.remove('active');
      popup.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }
  });
}

document.addEventListener('includesLoaded', () => {
  initPopup();
});
