/* UrbanStep storefront interactions. Contact delivery requires a configured endpoint. */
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
  const addToCart = (id, size = "") => {
    const product = products.find(item => item.id === id);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find(item => item.id === id && (item.size || "") === size);
    if (existing) existing.quantity += 1;
    else cart.push({id, quantity:1, size});
    saveCart(cart);
    const notice = document.getElementById("cart-notice");
    if (notice) notice.textContent = `${product.name}${size ? `, UK ${size}` : ""} added to your bag.`;
  };
  document.addEventListener("click", event => {
    const button = event.target.closest("[data-add]");
    if (button) {
      const sizeChoice = document.getElementById("size-choice");
      addToCart(button.dataset.add, sizeChoice?.value || "");
    }
    const remove = event.target.closest("[data-remove]");
    if (remove) {
      const [id, size] = remove.dataset.key.split(":");
      saveCart(getCart().filter(item => item.id !== id || (item.size || "") !== size));
      renderCart();
    }
    const qty = event.target.closest("[data-qty]");
    if (qty) {
      const cart = getCart();
      const [id, size] = qty.dataset.key.split(":");
      const item = cart.find(entry => entry.id === id && (entry.size || "") === size);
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
      detail.innerHTML = `<div class="detail-layout"><div class="detail-image"><img src="${product.image}" alt="${product.name} sneaker"></div><div class="detail-copy"><p class="eyebrow">${product.category} · ${product.tag}</p><h1>${product.name}</h1><p class="detail-price">${money(product.price)}</p><p>${product.description}</p><p class="detail-muted">Colour: ${product.colour}</p><label class="size-label" for="size-choice">Choose a size</label><select id="size-choice" class="size-select"><option value="7">UK 7</option><option value="8">UK 8</option><option value="9">UK 9</option><option value="10">UK 10</option></select><button class="button button-dark full-button" data-add="${product.id}" type="button">Add to bag</button><p id="cart-notice" class="form-feedback" role="status"></p><p class="demo-disclaimer">Fictional product and illustrative price. Checkout and payment are not set up.</p><a class="text-link" href="shop.html">← Back to collection</a></div></div>`;
    }
  }

  const cartRoot = document.getElementById("cart-content");
  const renderCart = () => {
    if (!cartRoot) return;
    const cart = getCart();
    const entries = cart.map(item => ({...item, product:products.find(p=>p.id===item.id)})).filter(item=>item.product);
    if (!entries.length) {
      cartRoot.innerHTML = `<section class="empty-state"><p class="eyebrow">NOTHING HERE — YET</p><h2>Your bag is taking<br><em>a breather.</em></h2><p>Explore the collection and add a pair to your bag.</p><a class="button button-dark" href="shop.html">Explore the shop</a></section>`;
      return;
    }
    const total = entries.reduce((sum,item)=>sum+item.product.price*item.quantity,0);
    cartRoot.innerHTML = `<div class="cart-layout"><div class="cart-items">${entries.map(item=>`<article class="cart-item"><img src="${item.product.image}" alt="${item.product.name}"><div class="cart-item-info"><p class="product-category">${item.product.category}</p><h3>${item.product.name}</h3><p class="product-category">${item.size ? `Size: UK ${item.size}` : "Size not selected"}</p><strong>${money(item.product.price)}</strong><div class="quantity-control"><button type="button" data-qty="-1" data-key="${item.id}:${item.size || ""}" aria-label="Decrease quantity">−</button><span>${item.quantity}</span><button type="button" data-qty="1" data-key="${item.id}:${item.size || ""}" aria-label="Increase quantity">+</button></div><button class="remove-link" data-remove data-key="${item.id}:${item.size || ""}" type="button">Remove</button></div></article>`).join("")}</div><aside class="cart-summary"><p class="eyebrow">BAG SUMMARY</p><div class="summary-line"><span>Subtotal</span><strong>${money(total)}</strong></div><div class="summary-line"><span>Shipping</span><span>Not available</span></div><div class="summary-line summary-total"><span>Estimated total</span><strong>${money(total)}</strong></div><button class="button button-dark full-button" type="button" disabled>Checkout not set up</button><small>Your bag is saved in this browser. Products are fictional; no orders or payments can be placed.</small></aside></div>`;
  };
  renderCart();

  const form = document.getElementById("contact-form");
  form?.addEventListener("submit", async event => {
    event.preventDefault();
    const feedback = document.getElementById("form-feedback");
    const endpoint = form.dataset.endpoint?.trim();
    if (!endpoint) {
      feedback.textContent = "This form is not connected yet. No message was sent.";
      return;
    }
    const submitButton = form.querySelector('[type="submit"]');
    submitButton.disabled = true;
    feedback.textContent = "Sending your message…";
    try {
      const response = await fetch(endpoint, {method:"POST", body:new FormData(form), headers:{Accept:"application/json"}});
      if (!response.ok) throw new Error(`Contact service returned HTTP ${response.status}`);
      form.reset();
      feedback.textContent = "Thanks — your message has been sent.";
    } catch (error) {
      feedback.textContent = "Your message could not be sent. Please try again later.";
      console.error("Contact form submission failed:", error);
    } finally {
      submitButton.disabled = false;
    }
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
