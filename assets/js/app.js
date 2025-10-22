
// Load products and render grid with filters
async function fetchProducts(){
  const res = await fetch('products.json');
  return await res.json();
}

function productCard(p){
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <img src="${p.image}" alt="${p.title}">
    <div class="info">
      <h3>${p.title}</h3>
      <div class="muted">${p.category} · Str. ${p.size}</div>
      <div class="price">${p.price} kr.</div>
      <button class="btn" data-id="${p.id}">Læg i kurv</button>
    </div>
  `;
  el.querySelector('button').addEventListener('click', () => addToCart(p));
  return el;
}

function applyFilters(products){
  const q = (document.getElementById('search').value || '').toLowerCase();
  const cat = document.getElementById('filter-category').value;
  return products.filter(p => {
    const matchQ = [p.title, p.category, p.size, ...(p.tags||[])].join(' ').toLowerCase().includes(q);
    const matchC = !cat || p.category === cat;
    return matchQ && matchC;
  });
}

async function initShop(){
  const grid = document.getElementById('product-grid');
  if (!grid) return;
  const products = await fetchProducts();

  function render(){
    grid.innerHTML = '';
    applyFilters(products).forEach(p => grid.appendChild(productCard(p)));
  }

  document.getElementById('search').addEventListener('input', render);
  document.getElementById('filter-category').addEventListener('change', render);
  render();
}

document.addEventListener('DOMContentLoaded', initShop);
