
// Cart handling in localStorage: multiple items, one shipping fee
const CART_KEY = 'klove_cart';
const SHIPPING_FEE = 45; // DKK – charged once

const $ = (sel, ctx=document) => ctx.querySelector(sel);
const $$ = (sel, ctx=document) => Array.from(ctx.querySelectorAll(sel));

const getCart = () => JSON.parse(localStorage.getItem(CART_KEY) || '[]');
const setCart = (c) => { localStorage.setItem(CART_KEY, JSON.stringify(c)); updateCartCount(); };

function addToCart(product){
  const cart = getCart();
  const existing = cart.find(i => i.id === product.id);
  if (existing){ existing.qty += 1; }
  else { cart.push({...product, qty: 1}); }
  setCart(cart);
  alert('Lagt i kurv: ' + product.title);
}

function removeFromCart(id){
  const cart = getCart().filter(i => i.id !== id);
  setCart(cart);
  renderCart();
}

function updateCartCount(){
  const count = getCart().reduce((n,i)=>n+i.qty,0);
  const badge = $('#cart-count');
  if (badge) badge.textContent = count;
}

// Render cart page
function renderCart(){
  const wrap = $('#cart-items');
  if (!wrap) return;
  const cart = getCart();
  wrap.innerHTML = '';
  if (cart.length === 0){
    wrap.innerHTML = '<p>Din kurv er tom.</p>';
  } else {
    cart.forEach(item => {
      const el = document.createElement('div');
      el.className = 'cart-item';
      el.innerHTML = \`
        <img src="\${item.image}" alt="\${item.title}">
        <div>
          <div style="font-weight:800">\${item.title}</div>
          <div class="muted">Str. \${item.size} · \${item.category}</div>
          <div>\${item.price} kr. × \${item.qty}</div>
        </div>
        <div>
          <button class="remove" aria-label="Fjern" onclick="removeFromCart('\${item.id}')">Fjern</button>
        </div>
      \`;
      wrap.appendChild(el);
    });
  }
  const subtotal = cart.reduce((n,i)=>n + i.price * i.qty, 0);
  const shipping = cart.length ? SHIPPING_FEE : 0;
  const total = subtotal + shipping;

  if ($('#subtotal')) $('#subtotal').textContent = subtotal + ' kr.';
  if ($('#shipping')) $('#shipping').textContent = shipping + ' kr.';
  if ($('#total')) $('#total').textContent = total + ' kr.';
}

document.addEventListener('DOMContentLoaded', () => {
  updateCartCount();
  renderCart();

  // Mobile nav toggle
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('nav.primary');
  if (toggle && nav){
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
  }
});
