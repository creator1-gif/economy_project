// ===== PRODUCT DATA =====
const products = [
  { id:1, name:"Vintage Denim Jacket", category:"jackets", price:35, originalPrice:89, image:"https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=530&fit=crop", badge:"Bestseller", sizes:["S","M","L","XL"] },
  { id:2, name:"Restored Leather Jacket", category:"premium", price:65, originalPrice:180, image:"https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=530&fit=crop", badge:"Premium", sizes:["M","L","XL"] },
  { id:3, name:"Forest Green Hoodie", category:"tops", price:22, originalPrice:55, image:"https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=530&fit=crop", badge:"Popular", sizes:["S","M","L","XL"] },
  { id:4, name:"High-Waist Vintage Jeans", category:"bottoms", price:28, originalPrice:70, image:"https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=530&fit=crop", badge:"", sizes:["28","30","32","34"] },
  { id:5, name:"Cream Cable Knit Sweater", category:"tops", price:25, originalPrice:60, image:"https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=400&h=530&fit=crop", badge:"Cozy", sizes:["S","M","L"] },
  { id:6, name:"Retro Sneakers", category:"shoes", price:38, originalPrice:95, image:"https://images.unsplash.com/photo-1549298916-b41d501d3772?w=400&h=530&fit=crop", badge:"Rare Find", sizes:["40","41","42","43","44"] },
  { id:7, name:"Corduroy Shacket", category:"jackets", price:32, originalPrice:78, image:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400&h=530&fit=crop", badge:"", sizes:["M","L","XL"] },
  { id:8, name:"Plaid Flannel Shirt", category:"tops", price:18, originalPrice:45, image:"https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=400&h=530&fit=crop", badge:"Sale", sizes:["S","M","L","XL"] },
  { id:9, name:"Wool Overcoat", category:"premium", price:75, originalPrice:200, image:"https://images.unsplash.com/photo-1539533113208-f6df8cc8b543?w=400&h=530&fit=crop", badge:"Premium", sizes:["M","L","XL"] },
  { id:10, name:"Vintage Cargo Pants", category:"bottoms", price:24, originalPrice:58, image:"https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=530&fit=crop", badge:"", sizes:["30","32","34","36"] },
  { id:11, name:"Classic White Tee", category:"tops", price:12, originalPrice:30, image:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=530&fit=crop", badge:"Essential", sizes:["S","M","L","XL"] },
  { id:12, name:"Suede Chelsea Boots", category:"shoes", price:48, originalPrice:120, image:"https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=400&h=530&fit=crop", badge:"Premium", sizes:["40","41","42","43"] },
];

// ===== REVIEWS DATA =====
let reviews = [
  { name:"Elira M.", rating:5, text:"Absolutely love my denim jacket! It looks brand new. Can't believe it's secondhand — the restoration quality is incredible.", date:"2 days ago" },
  { name:"Andi K.", rating:5, text:"Best secondhand shop I've found. The prices are amazing for the quality you get. My corduroy shacket is now my favorite piece.", date:"1 week ago" },
  { name:"Sara B.", rating:4, text:"Great concept and beautiful pieces. Shipping was fast and the packaging was eco-friendly too. Will definitely order again!", date:"2 weeks ago" },
  { name:"Driton P.", rating:5, text:"I ordered the leather jacket and it's stunning. You can tell real care went into restoring it. Supporting sustainable fashion feels great.", date:"3 weeks ago" },
];

// ===== CART =====
let cart = JSON.parse(localStorage.getItem('renaissance_cart') || '[]');
let selectedRating = 0;

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
  renderProducts('all');
  renderReviews();
  updateCartUI();
  initNavScroll();
});

// ===== NAV =====
function initNavScroll() {
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
  });
}

function toggleMobileNav() {
  document.getElementById('navLinks').classList.toggle('mobile-open');
}

// ===== PAGES =====
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  if (page === 'home') {
    document.getElementById('homePage').classList.add('active');
  } else if (page === 'checkout') {
    document.getElementById('checkoutPage').classList.add('active');
    renderCheckoutSummary();
  }
  document.getElementById('navLinks').classList.remove('mobile-open');
  window.scrollTo(0, 0);
}

// ===== PRODUCTS =====
function renderProducts(category) {
  const grid = document.getElementById('productsGrid');
  const filtered = category === 'all' ? products : products.filter(p => p.category === category);
  grid.innerHTML = filtered.map(p => `
    <div class="product-card" data-category="${p.category}">
      <div class="product-img">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ''}
        <button class="product-wishlist" onclick="event.stopPropagation();showToast('Added to wishlist ❤️')">♡</button>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-sizes" id="sizes-${p.id}">
          ${p.sizes.map((s, i) => `<span class="${i === 0 ? 'active' : ''}" onclick="event.stopPropagation();selectSize(${p.id},'${s}',this)">${s}</span>`).join('')}
        </div>
        <div class="product-price-row" style="margin-top:12px">
          <div>
            <span class="product-price">€${p.price.toFixed(2)}</span>
            <span class="product-original">€${p.originalPrice.toFixed(2)}</span>
          </div>
          <button class="add-to-cart-btn" onclick="event.stopPropagation();addToCart(${p.id})">Add to Cart</button>
        </div>
      </div>
    </div>
  `).join('');
}

function filterProducts(category, btn) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderProducts(category);
}

function selectSize(productId, size, el) {
  const container = document.getElementById(`sizes-${productId}`);
  container.querySelectorAll('span').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
}

// ===== CART FUNCTIONS =====
function addToCart(productId) {
  const product = products.find(p => p.id === productId);
  const sizeContainer = document.getElementById(`sizes-${productId}`);
  const activeSize = sizeContainer.querySelector('.active');
  const size = activeSize ? activeSize.textContent : product.sizes[0];

  const existing = cart.find(item => item.id === productId && item.size === size);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: productId, name: product.name, price: product.price, image: product.image, size, qty: 1 });
  }
  saveCart();
  updateCartUI();
  showToast(`${product.name} (${size}) added to cart!`);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function updateQty(index, delta) {
  cart[index].qty += delta;
  if (cart[index].qty <= 0) cart.splice(index, 1);
  saveCart();
  updateCartUI();
}

function saveCart() {
  localStorage.setItem('renaissance_cart', JSON.stringify(cart));
}

function updateCartUI() {
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById('cartCount').textContent = count;

  const itemsEl = document.getElementById('cartItems');
  const footerEl = document.getElementById('cartFooter');
  const emptyEl = document.getElementById('cartEmpty');

  if (cart.length === 0) {
    emptyEl.style.display = 'block';
    footerEl.style.display = 'none';
    itemsEl.innerHTML = '';
    itemsEl.appendChild(emptyEl);
    return;
  }

  emptyEl.style.display = 'none';
  footerEl.style.display = 'block';

  itemsEl.innerHTML = cart.map((item, i) => `
    <div class="cart-item">
      <div class="cart-item-img"><img src="${item.image}" alt="${item.name}"></div>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        <div class="cart-item-size">Size: ${item.size}</div>
        <div class="cart-item-price">€${(item.price * item.qty).toFixed(2)}</div>
        <div class="cart-item-qty">
          <button onclick="updateQty(${i}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="updateQty(${i}, 1)">+</button>
        </div>
        <button class="cart-item-remove" onclick="removeFromCart(${i})">Remove</button>
      </div>
    </div>
  `).join('');

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  document.getElementById('cartTotal').textContent = `€${total.toFixed(2)}`;
}

function toggleCart() {
  document.getElementById('cartOverlay').classList.toggle('open');
  document.getElementById('cartSidebar').classList.toggle('open');
}

function goToCheckout() {
  toggleCart();
  showPage('checkout');
}

// ===== CHECKOUT =====
function renderCheckoutSummary() {
  const itemsEl = document.getElementById('checkoutItems');
  itemsEl.innerHTML = cart.map(item => `
    <div class="summary-item">
      <span>${item.name} (${item.size}) × ${item.qty}</span>
      <span>€${(item.price * item.qty).toFixed(2)}</span>
    </div>
  `).join('');

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const shipping = subtotal > 50 ? 0 : 2.50;
  document.getElementById('checkoutSubtotal').textContent = `€${subtotal.toFixed(2)}`;
  document.getElementById('checkoutShipping').textContent = shipping === 0 ? 'FREE' : `€${shipping.toFixed(2)}`;
  document.getElementById('checkoutTotal').textContent = `€${(subtotal + shipping).toFixed(2)}`;
}

function togglePayment() {
  const method = document.getElementById('paymentMethod').value;
  document.getElementById('cardFields').style.display = method === 'card' ? 'block' : 'none';
  document.getElementById('bankFields').style.display = method === 'bank' ? 'block' : 'none';
}

function placeOrder() {
  const fields = ['firstName', 'lastName', 'email', 'phone', 'address', 'city', 'postal'];
  for (const f of fields) {
    if (!document.getElementById(f).value.trim()) {
      showToast('Please fill in all required fields');
      document.getElementById(f).focus();
      return;
    }
  }

  if (cart.length === 0) {
    showToast('Your cart is empty!');
    return;
  }

  const orderNum = 'RN-' + Date.now().toString(36).toUpperCase();
  document.getElementById('orderNumber').textContent = orderNum;
  document.getElementById('checkoutContent').style.display = 'none';
  document.getElementById('orderSuccess').classList.add('show');

  cart = [];
  saveCart();
  updateCartUI();
}

// ===== REVIEWS =====
function renderReviews() {
  const grid = document.getElementById('reviewsGrid');
  grid.innerHTML = reviews.map(r => `
    <div class="review-card">
      <div class="review-stars">${'★'.repeat(r.rating)}${'☆'.repeat(5 - r.rating)}</div>
      <div class="review-text">"${r.text}"</div>
      <div class="review-author">
        <div class="review-avatar">${r.name.charAt(0)}</div>
        <div>
          <div class="review-name">${r.name}</div>
          <div class="review-date">${r.date}</div>
        </div>
      </div>
    </div>
  `).join('');
}

function setRating(n) {
  selectedRating = n;
  const stars = document.querySelectorAll('#starRating span');
  stars.forEach((s, i) => s.classList.toggle('active', i < n));
}

function submitReview() {
  const name = document.getElementById('reviewName').value.trim();
  const text = document.getElementById('reviewText').value.trim();

  if (!name || !text || !selectedRating) {
    showToast('Please fill in all fields and select a rating');
    return;
  }

  reviews.unshift({ name, rating: selectedRating, text, date: 'Just now' });
  renderReviews();

  document.getElementById('reviewName').value = '';
  document.getElementById('reviewText').value = '';
  selectedRating = 0;
  document.querySelectorAll('#starRating span').forEach(s => s.classList.remove('active'));

  showToast('Thank you for your review! ⭐');
  document.getElementById('reviewsGrid').scrollIntoView({ behavior: 'smooth' });
}

// ===== TOAST =====
function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2500);
}

// ===== CARD NUMBER FORMATTING =====
document.addEventListener('DOMContentLoaded', () => {
  const cardInput = document.getElementById('cardNumber');
  if (cardInput) {
    cardInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').substring(0, 16);
      e.target.value = v.replace(/(.{4})/g, '$1 ').trim();
    });
  }
  const expiryInput = document.getElementById('cardExpiry');
  if (expiryInput) {
    expiryInput.addEventListener('input', (e) => {
      let v = e.target.value.replace(/\D/g, '').substring(0, 4);
      if (v.length >= 2) v = v.substring(0, 2) + '/' + v.substring(2);
      e.target.value = v;
    });
  }
});
