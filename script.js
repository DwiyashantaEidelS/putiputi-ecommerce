// // ============================
// // 📦 PRODUCTS (API)
// // ============================

// async function fetchProducts() {
//   try {
//     const BASE_URL = "http://localhost:3000";
//     return await res.json();
//   } catch (err) {
//     console.error("Gagal fetch product:", err);
//     return [];
//   }
// }

// function renderProducts(products) {
//   const container = document.getElementById("product-list");
//   if (!container) return;

//   container.innerHTML = products.map(p => `
//     <article class="product-card">

//       <div class="product-image">
      
//         fetch('${BASE_URL}/products')
//         <img src="${BASE_URL}${p.image_url}">

//         <div class="product-actions">
//           <button class="icon-btn"><i class="fas fa-heart"></i></button>

//           <button class="cart-btn" 
//           onclick="addToCart('${p.name}', ${p.price}, 'http://localhost:3000${p.image_url}')">
//           Add to Cart
//         </button>

//           <button class="icon-btn"><i class="fas fa-share"></i></button>
//         </div>
//       </div>

//       <div class="product-content">
//         <h3>${p.name}</h3>
//         <p>${p.description}</p>
//         <div class="price">$${p.price}</div>
//       </div>

//     </article>
//   `).join("");
// }

// async function initProducts() {
//   const products = await fetchProducts();
//   console.log("INI DATA:", products);
//   renderProducts(products);
// }


// // ============================
// // 🛒 CART SYSTEM
// // ============================

// let cart = JSON.parse(localStorage.getItem("cart")) || [];

// // ➕ ADD
// function addToCart(id, name, price, image) {
//   const item = cart.find(p => p.id === id);

//   if (item) {
//     item.qty += 1;
//   } else {
//     cart.push({ name, price, qty: 1, image });
//   }

//   saveCart();
//   alert("Added to cart!");
// }

// // 💾 SAVE + UPDATE
// function saveCart() {
//   localStorage.setItem("cart", JSON.stringify(cart));
//   updateCartCount();
//   renderCartPage();
// }

// // 🔢 BADGE
// function updateCartCount() {
//   const count = cart.reduce((sum, item) => sum + item.qty, 0);
//   const el = document.getElementById("cart-count");
//   if (el) el.innerText = count;
// }

// // ❌ REMOVE
// function removeItem(index) {
//   cart.splice(index, 1);
//   saveCart();
// }

// // ➕➖ QTY
// function changeQty(index, delta) {
//   cart[index].qty += delta;

//   if (cart[index].qty <= 0) {
//     cart.splice(index, 1);
//   }

//   saveCart();
// }

// // 🧾 RENDER CART PAGE
// function renderCartPage() {
//   console.log("ISI CART:", cart);

//   const container = document.getElementById("cart-container");
//   const totalEl = document.getElementById("total");

//   if (!container) return;

//   container.innerHTML = "";
//   let total = 0;

//   cart.forEach((item, i) => {
//     total += item.price * item.qty;

//     container.innerHTML += `
//       <div class="cart-item">

//         <img src="${item.image}" class="cart-img">

//         <div class="cart-info">
//           <h3>${item.name}</h3>
//           <span>$${item.price}</span>
//         </div>

//         <div class="qty-control">
//           <button onclick="changeQty(${i}, -1)">-</button>
//           <span>${item.qty}</span>
//           <button onclick="changeQty(${i}, 1)">+</button>
//         </div>

//         <button class="remove-btn" onclick="removeItem(${i})">
//           <i class="fas fa-trash"></i>
//         </button>

//       </div>
//     `;
//   });

//   if (totalEl) totalEl.innerText = total.toFixed(2);
// }


// function renderCheckout() {
//   const container = document.getElementById("checkout-items");
//   const totalEl = document.getElementById("checkout-total");

//   if (!container) return;

//   if (cart.length === 0) {
//     container.innerHTML = `<div class="empty-cart">Your cart is empty 🛒</div>`;
//     totalEl.innerText = "0";
//     return;
//   }

//   let total = 0;

//   container.innerHTML = cart.map(item => {
//     total += item.price * item.qty;

//     return `
//       <div class="checkout-item">

//         <img src="${item.image}" alt="${item.name}">

//         <div class="checkout-item-info">
//           <h3>${item.name}</h3>
//           <span>$${item.price} x ${item.qty}</span>
//         </div>

//       </div>
//     `;
//   }).join("");

//   totalEl.innerText = total.toFixed(2);
// }

// async function placeOrder() {
//   const name = document.getElementById("name").value;
//   const address = document.getElementById("address").value;

//   if (!name || !address) {
//     alert("Isi semua data!");
//     return;
//   }

//   try {
//     const res = await fetch("http://localhost:3000/orders", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         name,
//         address,
//         cart
//       })
//     });

//     const data = await res.json();

//     alert("Order berhasil! 🎉");

//     // reset cart
//     localStorage.removeItem("cart");
//     window.location.href = "index.html";

//   } catch (err) {
//     console.error(err);
//     alert("Gagal checkout");
//   }
// }



// async function loadHomeProducts() {
//   const products = await fetchProducts();

//   const container = document.getElementById("home-products");
//   if (!container) return;

//   // ambil 3 produk aja (biar jadi preview)
//   const limited = products.slice(0, 3);

//   container.innerHTML = limited.map(p => `
//     <article class="product-card">

//       <div class="product-image">
//         <img src="http://localhost:3000${p.image_url}" alt="${p.name}">

//         <div class="product-actions">
//           <button class="icon-btn"><i class="fas fa-heart"></i></button>

//           <button class="cart-btn"
//             onclick="addToCart('${p.name}', ${p.price}, 'http://localhost:3000${p.image_url}')">
//             Add to Cart
//           </button>

//           <button class="icon-btn"><i class="fas fa-share"></i></button>
//         </div>
//       </div>

//       <div class="product-content">
//         <h3>${p.name}</h3>
//         <p>${p.description}</p>
//         <div class="price">$${p.price}</div>
//       </div>

//     </article>
//   `).join("");
// }


// document.addEventListener("DOMContentLoaded", () => {
//   updateCartCount();
//   renderCartPage();

//   initProducts();      // products.html
//   renderCheckout();    // checkout.html
//   loadHomeProducts();  // homepage
// });

// ============================
// CONFIG
// ============================

const BASE_URL = "http://localhost:3000";

// ============================
// FETCH PRODUCTS
// ============================

async function fetchProducts() {
  try {
    const res = await fetch(`${BASE_URL}/products`);

    if (!res.ok) {
      throw new Error("Failed fetch products");
    }

    return await res.json();

  } catch (err) {
    console.error("Gagal fetch product:", err);
    return [];
  }
}

// ============================
// RENDER PRODUCTS PAGE
// ============================

function renderProducts(products) {
  const container = document.getElementById("product-list");

  if (!container) return;

  container.innerHTML = products.map(p => `
    <article class="product-card">

      <div class="product-image">
        <img 
          src="${BASE_URL}${p.image_url}" 
          alt="${p.name}"
        >

        <div class="product-actions">

          <button class="icon-btn">
            <i class="fas fa-heart"></i>
          </button>

          <button 
            class="cart-btn"
            onclick="addToCart(
              ${p.id},
              '${p.name}',
              ${p.price},
              '${BASE_URL}${p.image_url}'
            )"
          >
            Add to Cart
          </button>

          <button class="icon-btn">
            <i class="fas fa-share"></i>
          </button>

        </div>
      </div>

      <div class="product-content">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="price">$${p.price}</div>
      </div>

    </article>
  `).join("");
}

// ============================
// INIT PRODUCTS
// ============================

async function initProducts() {
  const products = await fetchProducts();
  renderProducts(products);
}

// ============================
// CART SYSTEM
// ============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

// ============================
// ADD TO CART
// ============================

function addToCart(id, name, price, image) {

  const item = cart.find(p => p.id === id);

  if (item) {
    item.qty += 1;
  } else {
    cart.push({
      id,
      name,
      price,
      image,
      qty: 1
    });
  }

  saveCart();

  alert("Added to cart!");
}

// ============================
// SAVE CART
// ============================

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));

  updateCartCount();

  renderCartPage();
}

// ============================
// UPDATE BADGE
// ============================

function updateCartCount() {

  const count = cart.reduce((sum, item) => {
    return sum + item.qty;
  }, 0);

  const el = document.getElementById("cart-count");

  if (el) {
    el.innerText = count;
  }
}

// ============================
// REMOVE ITEM
// ============================

function removeItem(index) {

  cart.splice(index, 1);

  saveCart();
}

// ============================
// CHANGE QTY
// ============================

function changeQty(index, delta) {

  cart[index].qty += delta;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart();
}

// ============================
// RENDER CART PAGE
// ============================

function renderCartPage() {

  const container = document.getElementById("cart-container");

  const totalEl = document.getElementById("total");

  if (!container) return;

  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, i) => {

    total += item.price * item.qty;

    container.innerHTML += `
      <div class="cart-item">

        <img 
          src="${item.image}" 
          class="cart-img"
          alt="${item.name}"
        >

        <div class="cart-info">
          <h3>${item.name}</h3>
          <span>$${item.price}</span>
        </div>

        <div class="qty-control">
          <button onclick="changeQty(${i}, -1)">-</button>

          <span>${item.qty}</span>

          <button onclick="changeQty(${i}, 1)">+</button>
        </div>

        <button 
          class="remove-btn"
          onclick="removeItem(${i})"
        >
          <i class="fas fa-trash"></i>
        </button>

      </div>
    `;
  });

  if (totalEl) {
    totalEl.innerText = total.toFixed(2);
  }
}

// ============================
// RENDER CHECKOUT
// ============================

function renderCheckout() {

  const container = document.getElementById("checkout-items");

  const totalEl = document.getElementById("checkout-total");

  if (!container) return;

  if (cart.length === 0) {

    container.innerHTML = `
      <div class="empty-cart">
        Your cart is empty 🛒
      </div>
    `;

    totalEl.innerText = "0";

    return;
  }

  let total = 0;

  container.innerHTML = cart.map(item => {

    total += item.price * item.qty;

    return `
      <div class="checkout-item">

        <img 
          src="${item.image}" 
          alt="${item.name}"
        >

        <div class="checkout-item-info">
          <h3>${item.name}</h3>

          <span>
            $${item.price} x ${item.qty}
          </span>
        </div>

      </div>
    `;
  }).join("");

  totalEl.innerText = total.toFixed(2);
}

// ============================
// PLACE ORDER
// ============================

async function placeOrder() {

  const name = document.getElementById("name").value;

  const address = document.getElementById("address").value;

  if (!name || !address) {
    alert("Isi semua data!");
    return;
  }

  try {

    const res = await fetch(`${BASE_URL}/orders`, {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        name,
        address,
        cart
      })
    });

    const data = await res.json();

    console.log(data);

    alert("Order berhasil! 🎉");

    localStorage.removeItem("cart");

    cart = [];

    window.location.href = "index.html";

  } catch (err) {

    console.error(err);

    alert("Gagal checkout");
  }
}

// ============================
// HOME PRODUCTS
// ============================

async function loadHomeProducts() {

  const products = await fetchProducts();

  const container = document.getElementById("home-products");

  if (!container) return;

  const limited = products.slice(0, 3);

  container.innerHTML = limited.map(p => `
    <article class="product-card">

      <div class="product-image">

        <img 
          src="${BASE_URL}${p.image_url}" 
          alt="${p.name}"
        >

        <div class="product-actions">

          <button class="icon-btn">
            <i class="fas fa-heart"></i>
          </button>

          <button
            class="cart-btn"
            onclick="addToCart(
              ${p.id},
              '${p.name}',
              ${p.price},
              '${BASE_URL}${p.image_url}'
            )"
          >
            Add to Cart
          </button>

          <button class="icon-btn">
            <i class="fas fa-share"></i>
          </button>

        </div>
      </div>

      <div class="product-content">
        <h3>${p.name}</h3>
        <p>${p.description}</p>
        <div class="price">$${p.price}</div>
      </div>

    </article>
  `).join("");
}

// ============================
// START
// ============================

document.addEventListener("DOMContentLoaded", () => {

  updateCartCount();

  renderCartPage();

  renderCheckout();

  initProducts();

  loadHomeProducts();
});