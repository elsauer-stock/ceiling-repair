async function loadInclude(selector, file) {
  const element = document.querySelector(selector);
  if (!element) return;

  try {
    const response = await fetch(file);
    if (!response.ok) {
      throw new Error(`Не удалось загрузить ${file}: ${response.status}`);
    }

    element.innerHTML = await response.text();
  } catch (error) {
    console.error(error);
  }
}

async function initIncludes() {
  await loadInclude('#site-header', 'partials/header.html');
  await loadInclude('#site-popup', 'partials/popup.html');
  await loadInclude('#site-footer', 'partials/footer.html');

  document.dispatchEvent(new CustomEvent('includesLoaded'));
}

initIncludes();
document.addEventListener('includesLoaded', () => {
  initPopup();
  initSliders(); // ВАЖНО
});
