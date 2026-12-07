const home = document.getElementById('home');
const menuView = document.getElementById('menu-view');
const menuTitle = document.getElementById('menu-title');
const menuSubtitle = document.getElementById('menu-subtitle');
const menuPages = document.getElementById('menu-pages');
const roomMessage = document.getElementById('room-message');
const pageSets = {
  restaurant: { title: 'Restaurant Menu', subtitle: 'Food & beverages', folder: 'menu-pages/restaurant', count: 15, alt: 'Restaurant menu' },
  lobby: { title: 'Lobby Café', subtitle: 'Coffee, refreshments & more', folder: 'menu-pages/lobby-cafe', count: 3, alt: 'Lobby Cafe menu' },
  room: { title: 'Room Service', subtitle: 'In-room dining', folder: null, count: 0 }
};
function openMenu(key) {
  const data = pageSets[key];
  if (!data) return;
  menuTitle.textContent = data.title;
  menuSubtitle.textContent = data.subtitle;
  menuPages.replaceChildren();
  roomMessage.hidden = key !== 'room';
  if (data.folder) {
    for (let page = 1; page <= data.count; page++) {
      const figure = document.createElement('figure');
      figure.className = 'menu-page';
      const img = document.createElement('img');
      img.src = `${data.folder}/page-${String(page).padStart(2, '0')}.webp`;
      img.alt = `${data.alt}, page ${page}`;
      img.loading = page === 1 ? 'eager' : 'lazy';
      img.decoding = 'async';
      figure.append(img);
      menuPages.append(figure);
    }
  }
  home.hidden = true;
  menuView.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
  history.replaceState({ view: key }, '', `#${key}`);
}
function goHome() {
  menuView.hidden = true;
  home.hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
  history.replaceState({ view: 'home' }, '', location.pathname + location.search);
}
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => openMenu(button.dataset.open)));
document.getElementById('back-button').addEventListener('click', goHome);
document.querySelector('.bottom-back').addEventListener('click', goHome);
document.getElementById('year').textContent = new Date().getFullYear();
