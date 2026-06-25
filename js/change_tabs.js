function toExchangeImage(imgElement) {
    document.getElementById('img_main').src = imgElement.src
}

const productTab = document.getElementById('product-tab');
const imagesTab  = document.getElementById('images-tab');
const productContent = document.getElementById('product-section');
const imagesContent  = document.getElementById('images-section');

const activeClasses   = ['bg-blue-600', 'text-white'];
const inactiveClasses = ['bg-gray-100', 'text-gray-700'];

function setTab(active, inactive, showEl, hideEl) {
  active.classList.add(...activeClasses);
  active.classList.remove(...inactiveClasses);
  inactive.classList.add(...inactiveClasses);
  inactive.classList.remove(...activeClasses);
  showEl.classList.remove('hidden');
  hideEl.classList.add('hidden');
}

productTab.addEventListener('click', () => setTab(productTab, imagesTab, productContent, imagesContent));

imagesTab.addEventListener('click', () => setTab(imagesTab, productTab, imagesContent, productContent));