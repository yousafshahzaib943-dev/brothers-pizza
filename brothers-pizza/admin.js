const loginSection = document.getElementById('loginSection');
const dashboardSection = document.getElementById('dashboardSection');
const loginBtn = document.getElementById('loginBtn');
const passwordInput = document.getElementById('password');
const logoutBtn = document.getElementById('logoutBtn');

// Simple auth
if (sessionStorage.getItem('bp_admin') === 'true') {
  showDashboard();
}

loginBtn.addEventListener('click', () => {
  if (passwordInput.value === 'admin123') { // Simple hardcoded password
    sessionStorage.setItem('bp_admin', 'true');
    showDashboard();
  } else {
    alert('Incorrect Password');
  }
});

logoutBtn.addEventListener('click', () => {
  sessionStorage.removeItem('bp_admin');
  location.reload();
});

function showDashboard() {
  loginSection.style.display = 'none';
  dashboardSection.style.display = 'block';
  logoutBtn.style.display = 'inline';
  renderAdminMenu();
  renderAdminDeals();
}

// Data Management
let menuItems = JSON.parse(localStorage.getItem('bp_menu')) || [];
let deals = JSON.parse(localStorage.getItem('bp_deals')) || [];

function saveMenu() {
  localStorage.setItem('bp_menu', JSON.stringify(menuItems));
  renderAdminMenu();
}

function saveDeals() {
  localStorage.setItem('bp_deals', JSON.stringify(deals));
  renderAdminDeals();
}

// Menu Management
const menuTableBody = document.querySelector('#menuTable tbody');
document.getElementById('addItemBtn').addEventListener('click', () => {
  const name = document.getElementById('itemName').value;
  const category = document.getElementById('itemCategory').value;
  const img = document.getElementById('itemImage').value;
  const s = parseInt(document.getElementById('priceS').value) || 0;
  const m = parseInt(document.getElementById('priceM').value) || 0;
  const l = parseInt(document.getElementById('priceL').value) || 0;
  const xl = parseInt(document.getElementById('priceXL').value) || 0;

  if(!name) return alert('Name required');

  const newItem = {
    id: Date.now(),
    name, category, img,
    prices: { S: s, M: m, L: l, XL: xl }
  };

  menuItems.push(newItem);
  saveMenu();
  
  // Clear inputs
  document.getElementById('itemName').value = '';
  document.getElementById('priceS').value = '';
  document.getElementById('priceM').value = '';
  document.getElementById('priceL').value = '';
  document.getElementById('priceXL').value = '';
});

function renderAdminMenu() {
  menuTableBody.innerHTML = '';
  menuItems.forEach(item => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${item.name}</td>
      <td>${item.category}</td>
      <td>${item.prices.S}/${item.prices.M}/${item.prices.L}/${item.prices.XL}</td>
      <td>
        <button class="action-btn" onclick="deleteItem(${item.id})">Delete</button>
      </td>
    `;
    menuTableBody.appendChild(tr);
  });
}

window.deleteItem = function(id) {
  menuItems = menuItems.filter(i => i.id !== id);
  saveMenu();
}

// Deals Management
const dealsTableBody = document.querySelector('#dealsTable tbody');
document.getElementById('addDealBtn').addEventListener('click', () => {
  const name = document.getElementById('dealName').value;
  const price = parseInt(document.getElementById('dealPrice').value) || 0;
  const items = document.getElementById('dealItems').value;
  const img = document.getElementById('dealImage').value;

  if(!name || !price) return alert('Name and Price required');

  const newDeal = {
    id: Date.now(),
    name, price, items, img
  };

  deals.push(newDeal);
  saveDeals();
});

function renderAdminDeals() {
  dealsTableBody.innerHTML = '';
  deals.forEach(deal => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${deal.name}</td>
      <td>Rs.${deal.price}</td>
      <td>${deal.items}</td>
      <td>
        <button class="action-btn" onclick="deleteDeal(${deal.id})">Delete</button>
      </td>
    `;
    dealsTableBody.appendChild(tr);
  });
}

window.deleteDeal = function(id) {
  deals = deals.filter(i => i.id !== id);
  saveDeals();
}

// CSV Upload
document.getElementById('uploadCsvBtn').addEventListener('click', () => {
  const fileInput = document.getElementById('csvFile');
  if(!fileInput.files.length) return alert('Please select a CSV file');

  const reader = new FileReader();
  reader.onload = function(e) {
    const text = e.target.result;
    const lines = text.split('\n');
    
    // Skip header row if exists, parsing simple format:
    // Name,Category,ImageURL,PriceS,PriceM,PriceL,PriceXL
    for(let i = 1; i < lines.length; i++) {
      if(!lines[i].trim()) continue;
      const parts = lines[i].split(',');
      if(parts.length >= 7) {
        menuItems.push({
          id: Date.now() + i,
          name: parts[0].trim(),
          category: parts[1].trim(),
          img: parts[2].trim(),
          prices: {
            S: parseInt(parts[3]) || 0,
            M: parseInt(parts[4]) || 0,
            L: parseInt(parts[5]) || 0,
            XL: parseInt(parts[6]) || 0
          }
        });
      }
    }
    saveMenu();
    alert('CSV uploaded and menu updated!');
  };
  reader.readAsText(fileInput.files[0]);
});
