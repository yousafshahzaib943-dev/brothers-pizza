// Default Data
const defaultMenu = [
  { id: 1, name: 'Chicken Tikka', category: 'Pizza', img: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80', prices: { S: 500, M: 900, L: 1300, XL: 1700 } },
  { id: 2, name: 'Fajita Sensation', category: 'Pizza', img: 'https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=400&q=80', prices: { S: 550, M: 950, L: 1400, XL: 1800 } },
  { id: 3, name: 'Zinger Burger', category: 'Burgers', img: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80', prices: { S: 350, M: 0, L: 0, XL: 0 } },
  { id: 4, name: 'Loaded Fries', category: 'Fries', img: 'https://images.unsplash.com/photo-1576107232684-1279f390859f?auto=format&fit=crop&w=400&q=80', prices: { S: 300, M: 500, L: 0, XL: 0 } }
];

const defaultDeals = [
  { id: 1, name: 'Deal 1', price: 999, items: '1 Small Pizza + 1 Zinger Burger + 2 Drinks', img: 'https://images.unsplash.com/photo-1610440042657-612c34d95e9f?auto=format&fit=crop&w=400&q=80' },
  { id: 2, name: 'FAMILY DEAL', price: 2499, items: '2 Large Pizzas + 1.5L Drink', img: 'https://images.unsplash.com/photo-1590947132387-155cc02f3212?auto=format&fit=crop&w=400&q=80' },
  { id: 3, name: 'DADO PHADI', price: 1500, items: '1 Medium Pizza + 2 Zinger Burgers + 1 Liter Drink', img: 'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=400&q=80' }
];

// Initialize LocalStorage
if (!localStorage.getItem('bp_menu')) {
  localStorage.setItem('bp_menu', JSON.stringify(defaultMenu));
}
if (!localStorage.getItem('bp_deals')) {
  localStorage.setItem('bp_deals', JSON.stringify(defaultDeals));
}

const menuItems = JSON.parse(localStorage.getItem('bp_menu'));
const deals = JSON.parse(localStorage.getItem('bp_deals'));

// Render Menu
const categories = [...new Set(menuItems.map(item => item.category))];
const tabsContainer = document.getElementById('categoryTabs');
const menuContainer = document.getElementById('menuContainer');

function renderTabs() {
  categories.forEach((cat, index) => {
    const btn = document.createElement('button');
    btn.className = `tab-btn ${index === 0 ? 'active' : ''}`;
    btn.textContent = cat;
    btn.onclick = () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenu(cat);
    };
    tabsContainer.appendChild(btn);
  });
}

function renderMenu(category) {
  menuContainer.innerHTML = '';
  const filtered = menuItems.filter(item => item.category === category);
  
  filtered.forEach(item => {
    let pricesHtml = '';
    if(item.prices.S > 0) pricesHtml += `<div class="size-price"><span>S</span><strong>Rs.${item.prices.S}</strong></div>`;
    if(item.prices.M > 0) pricesHtml += `<div class="size-price"><span>M</span><strong>Rs.${item.prices.M}</strong></div>`;
    if(item.prices.L > 0) pricesHtml += `<div class="size-price"><span>L</span><strong>Rs.${item.prices.L}</strong></div>`;
    if(item.prices.XL > 0) pricesHtml += `<div class="size-price"><span>XL</span><strong>Rs.${item.prices.XL}</strong></div>`;

    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${item.img || 'https://via.placeholder.com/400x300/1a1a1a/39ff14?text=Brother%27s+Pizza'}" alt="${item.name}">
      <h3>${item.name}</h3>
      <div class="size-prices">
        ${pricesHtml}
      </div>
    `;
    menuContainer.appendChild(card);
  });
}

// Render Deals
const dealsContainer = document.getElementById('dealsContainer');

function renderDeals() {
  deals.forEach(deal => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `
      <img src="${deal.img || 'https://via.placeholder.com/400x300/1a1a1a/ff2a2a?text=Deal'}" alt="${deal.name}">
      <h3>${deal.name}</h3>
      <p>${deal.items}</p>
      <div><span class="price-tag">Rs. ${deal.price}</span></div>
    `;
    dealsContainer.appendChild(card);
  });
}

// Init
if(categories.length > 0) {
  renderTabs();
  renderMenu(categories[0]);
}
renderDeals();
