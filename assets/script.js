/* UrbanStep demo interactions. No analytics, tracking or personal-data transmission is enabled. */
(() => {
  const products = window.URBANSTEP_PRODUCTS || [];
  const money = value => new Intl.NumberFormat("en-IN", {style:"currency", currency:"INR", maximumFractionDigits:0}).format(value);
  const getCart = () => {
    try { return JSON.parse(localStorage.getItem("urbanstep-cart") || "[]"); }
    catch { return []; }
  };
  const saveCart = cart => {
    localStorage.setItem("urbanstep-cart", JSON.stringify(cart));
    updateCartCount();
  };
  const updateCartCount = () => {
    const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll(".cart-count").forEach(node => node.textContent = count);
  };
  const productCard = product => `
    <article class="product-card">
      <a class="product-image" href="product.html?id=${encodeURIComponent(product.id)}">
        <img src="${product.image}" alt="${product.name} sneaker" loading="lazy">
        <span class="product-tag">${product.tag}</span>
      </a>
      <div class="product-info"><div><p class="product-category">${product.category}</p><h3><a href="product.html?id=${encodeURIComponent(product.id)}">${product.name}</a></h3></div><strong>${money(product.price)}</strong></div>
      <button class="quick-add" data-add="${product.id}" type="button">Add to bag <span>+</span></button>
    </article>`;
  const addToCart = id => {
    const product = products.find(item => item.id === id);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find(item => item.id === id);
    if (existing) existing.quantity += 1;
    else cart.push({id, quantity:1});
    saveCart(cart);
    const notice = document.getElementById("cart-notice");
    if (notice) notice.textContent = `${product.name} added to your demo bag.`;
  };
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) addToCart(button.dataset.add);
    const remove = event.target.closest("[data-remove]");
    if (remove) {
      saveCart(getCart().filter(item => item.id !== remove.dataset.remove));
      renderCart();
    }
    const qty = event.target.closest("[data-qty]");
    if (qty) {
      const cart = getCart();
      const item = cart.find(entry => entry.id === qty.dataset.id);
      if (item) item.quantity = Math.max(1, item.quantity + Number(qty.dataset.qty));
      saveCart(cart); renderCart();
    }
  });

  const featured = document.getElementById("featured-products");
  if (featured) featured.innerHTML = products.slice(0,3).map(productCard).join("");
  const allProducts = document.getElementById("all-products");
  const sortSelect = document.getElementById("sort-products");
  const renderProducts = () => {
    if (!allProducts) return;
    let sorted = [...products];
    if (sortSelect?.value === "low") sorted.sort((a,b)=>a.price-b.price);
    if (sortSelect?.value === "high") sorted.sort((a,b)=>b.price-a.price);
    allProducts.innerHTML = sorted.map(productCard).join("");
    const total = document.getElementById("product-total");
    if (total) total.textContent = `${sorted.length} considered essentials`;
  };
  if (allProducts) { renderProducts(); sortSelect?.addEventListener("change", renderProducts); }

  const detail = document.getElementById("product-detail");
  if (detail) {
    const id = new URLSearchParams(location.search).get("id");
    const product = products.find(item => item.id === id);
    if (!product) {
      detail.innerHTML = `<section class="empty-state"><p class="eyebrow">PRODUCT NOT FOUND</p><h1>That pair has<br><em>stepped away.</em></h1><a class="button button-dark" href="shop.html">Back to shop</a></section>`;
    } else {
      document.title = `${product.name} — UrbanStep`;
      detail.innerHTML = `<div class="detail-layout"><div class="detail-image"><img src="${product.image}" alt="${product.name} sneaker"></div><div class="detail-copy"><p class="eyebrow">${product.category} · ${product.tag}</p><h1>${product.name}</h1><p class="detail-price">${money(product.price)}</p><p>${product.description}</p><p class="detail-muted">Colour: ${product.colour}</p><label class="size-label" for="size-choice">Choose a demo size</label><select id="size-choice" class="size-select"><option value="7">UK 7</option><option value="8">UK 8</option><option value="9">UK 9</option><option value="10">UK 10</option></select><button class="button button-dark full-button" data-add="${product.id}" type="button">Add to demo bag</button><p id="cart-notice" class="form-feedback" role="status"></p><p class="demo-disclaimer">Fictional product and illustrative price. No real purchase or payment is available.</p><a class="text-link" href="shop.html">← Back to collection</a></div></div>`;
    }
  }

  const cartRoot = document.getElementById("cart-content");
  const renderCart = () => {
    if (!cartRoot) return;
    const cart = getCart();
    const entries = cart.map(item => ({...item, product:products.find(p=>p.id===item.id)})).filter(item=>item.product);
    if (!entries.length) {
      cartRoot.innerHTML = `<section class="empty-state"><p class="eyebrow">NOTHING HERE — YET</p><h2>Your bag is taking<br><em>a breather.</em></h2><p>Explore the collection and add a pair to see how the demo cart works.</p><a class="button button-dark" href="shop.html">Explore the shop</a></section>`;
      return;
    }
    const total = entries.reduce((sum,item)=>sum+item.product.price*item.quantity,0);
    cartRoot.innerHTML = `<div class="cart-layout"><div class="cart-items">${entries.map(item=>`<article class="cart-item"><img src="${item.product.image}" alt="${item.product.name}"><div class="cart-item-info"><p class="product-category">${item.product.category}</p><h3>${item.product.name}</h3><strong>${money(item.product.price)}</strong><div class="quantity-control"><button type="button" data-qty="-1" data-id="${item.id}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-qty="1" data-id="${item.id}" aria-label="Increase quantity">+</button></div><button class="remove-link" data-remove="${item.id}" type="button">Remove</button></div></article>`).join("")}</div><aside class="cart-summary"><p class="eyebrow">DEMO SUMMARY</p><div class="summary-line"><span>Subtotal</span><strong>${money(total)}</strong></div><div class="summary-line"><span>Shipping</span><span>Demo only</span></div><div class="summary-line summary-total"><span>Estimated total</span><strong>${money(total)}</strong></div><button class="button button-dark full-button" id="demo-checkout" type="button">Simulate checkout</button><p id="checkout-message" class="form-feedback" role="status"></p><small>No order is placed and no payment is taken. This is a learning simulation.</small></aside></div>`;
    document.getElementById("demo-checkout")?.addEventListener("click",()=>{document.getElementById("checkout-message").textContent="Demo complete! No order was submitted and no payment was processed.";});
  };
  renderCart();

  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", event => {
    event.preventDefault();
    document.getElementById("form-feedback").textContent = "Demo form checked successfully. Nothing was sent or stored.";
    form.reset();
  });

  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  menuButton?.addEventListener("click",()=>{
    const open = nav.classList.toggle("nav-open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });
  document.querySelectorAll(".year").forEach(node=>node.textContent=new Date().getFullYear());
  updateCartCount();
})();
