/* Configure this with your deployed secure Cloudflare Worker URL. */
const LCS_ORDER_API = 'https://lcs-menu-orders.khemrapubg168.workers.dev';

const carts = { restaurant: [], lobby: [] }; let activeDepartment = 'restaurant'; let activeCategory = 'All';
const catalog = document.getElementById('catalog'); const ordering = document.getElementById('ordering'); const cartPanel = document.getElementById('cart-panel'); const cartItems = document.getElementById('cart-items'); const cartCount = document.getElementById('cart-count'); const cartSummary = document.getElementById('cart-summary'); const cartToggle = document.getElementById('cart-toggle'); const statusEl = document.getElementById('order-status'); const categoryTabs = document.getElementById('category-tabs'); const searchInput = document.getElementById('catalog-search');
const money = n => $${Number(n).toFixed(2)};
const currentItems = () => activeDepartment === 'lobby' ? (window.LCS_CAFE_ITEMS  []) : (window.LCS_RESTAURANT_ITEMS  []);
function currentCart() { return carts[activeDepartment]; }
function addItem(item) { const found = currentCart().find( x => x.name.toLowerCase() === item.name.toLowerCase() );
if (found) found.quantity++; else currentCart().push({ name: item.name, price: item.price, quantity: 1 });
renderCart(); }
function renderCategories() { const cats = ['All', ...new Set(currentItems().map(x => x.category))];
categoryTabs.replaceChildren();
cats.forEach(cat => { const b = document.createElement('button'); b.type = 'button'; b.className = 'category-tab' + (cat === activeCategory ? ' active' : ''); b.textContent = cat;
b.addEventListener('click', () => {
  activeCategory = cat;
  renderCategories();
  renderCatalog();
});

categoryTabs.append(b);
}); }
function renderCatalog() { const query = (searchInput.value || '').trim().toLowerCase();
const items = currentItems().filter(x => (activeCategory === 'All'  x.category === activeCategory) && (!query  ${x.name} ${x.description || ''} ${x.category} .toLowerCase().includes(query)) );
catalog.replaceChildren();
if (!items.length) { const p = document.createElement('p'); p.className = 'empty-catalog'; p.textContent = 'No menu items match your search.'; catalog.append(p); return; }
const groups = {};
items.forEach(item => (groups[item.category] ||= []).push(item) );
Object.entries(groups).forEach(([category, products]) => { const section = document.createElement('section'); section.className = 'catalog-group';
const heading = document.createElement('h4');
heading.textContent = category;
section.append(heading);

const grid = document.createElement('div');
grid.className = 'product-grid';

products.forEach(item => {
  const card = document.createElement('article');
  card.className = 'product-card';

  const info = document.createElement('div');
  info.className = 'product-info';

  const name = document.createElement('strong');
  name.textContent = item.name;
  info.append(name);

  if (item.description) {
    const desc = document.createElement('small');
    desc.textContent = item.description;
    info.append(desc);
  }

  const price = document.createElement('span');
  price.className = 'product-price';
  price.textContent = money(item.price);

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.textContent = '＋ Add to Cart';

  btn.addEventListener('click', () => {
    addItem(item);
    btn.textContent = '✓ Added';

    setTimeout(() => {
      btn.textContent = '＋ Add to Cart';
    }, 850);
  });

  card.append(info, price, btn);
  grid.append(card);
});

section.append(grid);
catalog.append(section);
}); }
function renderCart() { const cart = currentCart();
cartCount.textContent = cart.reduce( (n, x) => n + x.quantity, 0 );
cartItems.replaceChildren();
if (!cart.length) { const p = document.createElement('p'); p.textContent = 'Your cart is empty.'; cartItems.append(p); }
cart.forEach((item, index) => { const row = document.createElement('div'); row.className = 'cart-line';
const info = document.createElement('div');

const name = document.createElement('strong');
name.textContent = item.name;
[12/7/2026 4:04 PM] Khem Raaa: const price = document.createElement('small');
price.textContent =
  ${money(item.price)} each · ${money(item.price * item.quantity)};

info.append(name, price);

const controls = document.createElement('div');
controls.className = 'quantity-controls';

const minus = document.createElement('button');
minus.type = 'button';
minus.textContent = '−';
minus.setAttribute('aria-label', 'Decrease quantity');

minus.onclick = () => {
  item.quantity--;
  if (item.quantity <= 0) cart.splice(index, 1);
  renderCart();
};

const qty = document.createElement('span');
qty.textContent = item.quantity;

const plus = document.createElement('button');
plus.type = 'button';
plus.textContent = '+';
plus.setAttribute('aria-label', 'Increase quantity');

plus.onclick = () => {
  item.quantity++;
  renderCart();
};

controls.append(minus, qty, plus);
row.append(info, controls);
cartItems.append(row);
});
const total = cart.reduce( (sum, x) => sum + x.price * x.quantity, 0 );
cartSummary.textContent = money(total);
cartToggle.setAttribute( 'aria-label', View cart, ${cartCount.textContent} items, subtotal ${money(total)} );
const t = document.createElement('p'); t.className = 'cart-total'; t.textContent = Subtotal: ${money(total)} · VAT and service charge excluded;
cartItems.append(t); }
const originalOpenMenu = window.openMenu;
window.openMenu = function(key) { originalOpenMenu(key);
activeDepartment = key === 'lobby' ? 'lobby' : 'restaurant';
const canOrder = key === 'restaurant' || key === 'lobby';
ordering.hidden = !canOrder;
if (canOrder) { cartPanel.hidden = true; cartToggle.setAttribute('aria-expanded', 'false'); statusEl.textContent = ''; activeCategory = 'All'; searchInput.value = '';
renderCategories();
renderCatalog();
renderCart();
} };
searchInput.addEventListener('input', renderCatalog);
cartToggle.addEventListener('click', () => { cartPanel.hidden = false; cartToggle.setAttribute('aria-expanded', 'true'); renderCart(); cartPanel.querySelector('input')?.focus({ preventScroll: true }); });
document.getElementById('cart-close').addEventListener('click', () => { cartPanel.hidden = true; cartToggle.setAttribute('aria-expanded', 'false'); cartToggle.focus(); });
/* CHECKOUT - FIXED */ document.getElementById('checkout-form').addEventListener('submit', async e => { e.preventDefault();
// IMPORTANT: Save form reference before await const checkoutForm = e.currentTarget;
const cart = currentCart();
if (!cart.length) { statusEl.textContent = 'Please add at least one item.'; return; }
if (LCS_ORDER_API.includes('PASTE_YOUR')) { statusEl.textContent = 'Ordering is not connected yet. The hotel administrator must finish the secure Telegram setup.'; return; }
const form = new FormData(checkoutForm);
const order = { department: activeDepartment === 'lobby' ? 'cafe' : 'restaurant',
orderId:teElement('article');
  card.className = 'product-card';

  const info = document.create

guestName: form.get('guestName'),
roomNumber: form.get('roomNumber'),
serveAt: form.get('serveAt'),
specialRequest: form.get('specialRequest'),

items: cart.map(({ name, price, quantity }) => ({
  name,
  price,
  quantity
})),

subtotal: cart.reduce(
  (sum, x) => sum + x.price * x.quantity, 0
)
};
const button = checkoutForm.querySelector('.place-order');
button.disabled = true; button.textContent = 'Sending order…'; statusEl.textContent = '';
try { const res = await fetch(LCS_ORDER_API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(order) });
const data = await res.json();

if (!res.ok || !data.ok) {
  throw new Error(data.error || 'Could not send order');
}

// SUCCESS
statusEl.textContent =
  Order sent successfully. Reference: ${order.orderId};

// Clear cart
carts[activeDepartment] = [];

// FIX: Reset using saved form reference
checkoutForm.reset();

renderCart();
} catch (err) { console.error('Order submission error:', err);
statusEl.textContent =
  Order was not sent: ${err.message}. Please contact hotel staff.;
} finally { button.disabled = false; button.textContent = 'Place order'; } });
