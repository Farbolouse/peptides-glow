/* ============================================================
   PEPTIDES GLOW — common JS (header, footer, age gate, cart,
   chat widget, toasts). Static demo — no backend.
   ============================================================ */
(function () {
  'use strict';

  var BRAND = 'FYRSTREN';
  var CART_KEY = 'pg_cart';
  var AGE_KEY = 'pg_age_verified';

  /* ---------- helpers ---------- */
  function $(sel, ctx) { return (ctx || document).querySelector(sel); }
  function $$(sel, ctx) { return Array.prototype.slice.call((ctx || document).querySelectorAll(sel)); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- icons (inline SVG, stroke currentColor) ---------- */
  var ICONS = {
    cart: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>',
    menu: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>',
    close: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    chat: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
    send: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
    shield: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    flask: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31L4.5 20.5a1.5 1.5 0 0 0 1.31 2.5h12.38a1.5 1.5 0 0 0 1.31-2.5L14 9.31V2"/><path d="M8.5 2h7"/><path d="M7 15h10"/></svg>',
    check: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    truck: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18h-5"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35a1 1 0 0 0-.78-.38H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>',
    lab: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3h8"/><path d="M10 3v6.5L4.5 19a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L14 9.5V3"/><path d="M7.5 15h9"/></svg>',
    clock: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
    arrow: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>',
    chevron: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    plus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    minus: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>',
    alert: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    search: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>'
  };

  /* ---------- products cache ---------- */
  var PRODUCTS = [];
  function loadProducts(cb) {
    if (PRODUCTS.length) { cb(PRODUCTS); return; }
    fetch('products.json').then(function (r) { return r.json(); }).then(function (d) {
      PRODUCTS = d; cb(d);
    }).catch(function () {
      // fallback inline minimal (page will show empty state if missing)
      cb([]);
    });
  }
  window.PGProducts = function () { return PRODUCTS; };

  /* ---------- cart ---------- */
  function getCart() {
    try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; } catch (e) { return []; }
  }
  function saveCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); updateCartBadge(); }
  function updateCartBadge() {
    var cart = getCart();
    var n = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    $$('.cart-badge').forEach(function (b) { b.textContent = n; b.style.display = n ? 'flex' : 'none'; });
  }
  window.PGAddToCart = function (id, name, price, size, img, qty) {
    var cart = getCart();
    var found = cart.find(function (i) { return i.id === id; });
    if (found) found.qty += (qty || 1); else cart.push({ id: id, name: name, price: price, size: size, img: img, qty: qty || 1 });
    saveCart(cart);
    showToast('Added to cart', 'View cart');
  };
  window.PGCartCount = function () { return getCart().reduce(function (s, i) { return s + i.qty; }, 0); };
  window.PGCartItems = getCart;

  /* ---------- toast ---------- */
  var toastEl = null;
  function showToast(msg, actionLabel) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    var cart = getCart();
    var n = cart.reduce(function (s, i) { return s + i.qty; }, 0);
    toastEl.innerHTML = '<span>' + esc(msg) + ' (' + n + ')</span>' +
      (actionLabel ? '<span class="toast-actions"><button class="toast-link" id="toastViewCart">' + esc(actionLabel) + '</button></span>' : '');
    toastEl.classList.add('show');
    var vc = $('#toastViewCart');
    if (vc) vc.onclick = function () { openCartDrawer(); };
    clearTimeout(toastEl._t);
    toastEl._t = setTimeout(function () { toastEl.classList.remove('show'); }, 3000);
  }
  window.PGToast = showToast;

  /* ---------- cart drawer ---------- */
  function openCartDrawer() {
    var overlay = $('#cartDrawer');
    if (!overlay) return;
    overlay.classList.remove('hidden');
    renderCart();
  }
  function renderCart() {
    var overlay = $('#cartDrawer');
    if (!overlay) return;
    var cart = getCart();
    var itemsEl = $('#cartItems');
    var totalEl = $('#cartTotal');
    if (!itemsEl) return;
    if (!cart.length) {
      itemsEl.innerHTML = '<div class="cart-empty"><h2>Your cart is empty</h2><p>Browse our catalog to find the right peptides for your research.</p><a class="btn btn-primary" href="catalog.html">Browse Catalog</a></div>';
    } else {
      itemsEl.innerHTML = cart.map(function (i) {
        return '<div class="cart-item">' +
          '<div class="cart-item-img"><img src="' + esc(i.img) + '" alt="' + esc(i.name) + '"></div>' +
          '<div class="cart-item-info">' +
            '<div class="cart-item-name">' + esc(i.name) + '</div>' +
            '<div class="cart-item-size">' + esc(i.size || '') + '</div>' +
            '<div class="cart-item-price">$' + esc(i.price) + '</div>' +
            '<div class="cart-qty">' +
              '<button class="qty-btn" data-act="minus" data-id="' + esc(i.id) + '">' + ICONS.minus + '</button>' +
              '<span>' + i.qty + '</span>' +
              '<button class="qty-btn" data-act="plus" data-id="' + esc(i.id) + '">' + ICONS.plus + '</button>' +
            '</div>' +
          '</div>' +
          '<button class="cart-remove" data-act="remove" data-id="' + esc(i.id) + '" aria-label="Remove">' + ICONS.trash + '</button>' +
        '</div>';
      }).join('');
      var total = cart.reduce(function (s, i) { return s + i.qty * i.price; }, 0);
      if (totalEl) totalEl.textContent = '$' + total.toFixed(2);
    }
    $$('#cartItems [data-act]').forEach(function (btn) {
      btn.onclick = function () {
        var act = btn.getAttribute('data-act');
        var id = btn.getAttribute('data-id');
        var cart = getCart();
        var item = cart.find(function (i) { return i.id === id; });
        if (!item) return;
        if (act === 'plus') item.qty++;
        if (act === 'minus') { item.qty--; if (item.qty < 1) item.qty = 1; }
        if (act === 'remove') cart = cart.filter(function (i) { return i.id !== id; });
        saveCart(cart); renderCart();
      };
    });
    var free = total >= 150;
    var shipEl = $('#cartShipping');
    if (shipEl) shipEl.textContent = free ? 'Free' : (150 - total).toFixed(2) > 0 ? '$' + (150 - total).toFixed(2) + ' to go' : 'Free';
  }
  function closeCartDrawer() {
    var overlay = $('#cartDrawer');
    if (overlay) overlay.classList.add('hidden');
  }

  /* ---------- age gate ---------- */
  function initAgeGate() {
    var overlay = $('#ageGate');
    if (!overlay) return;
    if (localStorage.getItem(AGE_KEY) === '1') { overlay.classList.add('hidden'); return; }
    var c1 = $('#ageCheck1'), c2 = $('#ageCheck2');
    var enter = $('#ageEnter'), deny = $('#ageDeny');
    function updateEnter() {
      if (enter) enter.disabled = !(c1 && c1.checked && c2 && c2.checked);
    }
    if (c1) c1.onchange = updateEnter;
    if (c2) c2.onchange = updateEnter;
    if (enter) enter.onclick = function () {
      localStorage.setItem(AGE_KEY, '1');
      overlay.classList.add('hidden');
    };
    if (deny) deny.onclick = function () {
      document.body.innerHTML = '<div class="empty-state" style="padding-top:20vh"><h2>Access Denied</h2><p>You must be at least 21 years of age to enter this site.</p></div>';
    };
    updateEnter();
  }

  /* ---------- chat widget ---------- */
  var CHAT_RESPONSES = [
    { k: ['product', 'tell', 'peptide'], a: 'We carry 15 research-grade compounds: BPC-157, GHK-Cu, GLP-3RT, Tesamorelin, Sermorelin, Ipamorelin, CJC-1295 (NO DAC), Semaglutide, DSIP, Semax, Selank, MT-1, NAD+, and the Wolverine stack. Every batch is third-party tested at 99.4%+ purity. Browse the catalog for full details.' },
    { k: ['choose', 'help', 'recommend'], a: 'Happy to help! Tell me what research area you\'re exploring: tissue repair (BPC-157, Wolverine), metabolic (GLP-3RT, Tesamorelin, Sermorelin, Ipamorelin), skin science (GHK-Cu, MT-1), neuroprotection (DSIP, Semax, Selank), or longevity (NAD+).' },
    { k: ['ship', 'delivery', 'order'], a: 'Orders are processed within 24-48 hours. Standard shipping arrives in 3-5 business days via USPS, UPS, or FedEx. Free shipping on all orders over $150. Insurance is included on every order.' },
    { k: ['subscription', 'monthly', 'plan'], a: 'We offer 3 subscription tiers: Basic ($189/mo — 2 peptides), Standard ($329/mo — 4 peptides), and Max ($529/mo — 6 peptides). Delivered monthly at a discount. Pause or cancel anytime.' },
    { k: ['purity', 'test', 'coa', 'verified'], a: 'Every batch undergoes independent, US-based third-party testing to verify a minimum purity of 99.4%. Certificates of Analysis are available for all products.' },
    { k: ['price', 'cost', 'how much'], a: 'Our compounds range from $65 (MT-1) to $198 (NAD+ 500mg). Most 10mg peptides are $75–$109. Check the catalog for exact pricing.' },
    { k: ['sale', 'discount', 'promo'], a: 'Right now: free shipping on orders over $150, plus bundle pricing on the Wolverine stack (BPC-157 + TB-500).' },
    { k: ['hello', 'hi', 'hey'], a: 'Hello! I\'m the Peptides Glow Research Assistant. Ask me about our products, purity testing, shipping, or subscriptions.' }
  ];
  function chatReply(text) {
    var t = text.toLowerCase();
    for (var i = 0; i < CHAT_RESPONSES.length; i++) {
      for (var j = 0; j < CHAT_RESPONSES[i].k.length; j++) {
        if (t.indexOf(CHAT_RESPONSES[i].k[j]) !== -1) return CHAT_RESPONSES[i].a;
      }
    }
    return 'For research use only. I can help with product selection, purity verification, shipping, and subscriptions. Try asking: "Tell me about your products" or "Help me choose the right peptides".';
  }
  function initChat() {
    var panel = $('#chatPanel');
    if (!panel) return;
    var toggle = $('#chatToggle');
    var body = $('#chatBody');
    var input = $('#chatInput');
    var send = $('#chatSend');
    toggle.onclick = function () { panel.classList.toggle('hidden'); if (!panel.classList.contains('hidden')) input.focus(); };
    function push(text, who) {
      var d = document.createElement('div');
      d.className = 'chat-msg ' + who;
      d.textContent = text;
      body.appendChild(d);
      body.scrollTop = body.scrollHeight;
    }
    function ask(q) {
      push(q, 'user');
      setTimeout(function () { push(chatReply(q), 'bot'); }, 400);
    }
    if (send) send.onclick = function () { var v = input.value.trim(); if (!v) return; input.value = ''; ask(v); };
    if (input) input.onkeydown = function (e) { if (e.key === 'Enter') { var v = input.value.trim(); if (!v) return; input.value = ''; ask(v); } };
    $$('.chat-suggestion').forEach(function (s) {
      s.onclick = function () { ask(s.textContent); };
    });
  }

  /* ---------- header / footer injection ---------- */
  var NAV = [
    { href: 'index.html', label: 'Home' },
    { href: 'catalog.html', label: 'Catalog' },
    { href: 'subscriptions.html', label: 'Subscriptions' },
    { href: 'blog.html', label: 'Research Journal' }
  ];
  function currentPage() {
    var p = location.pathname.split('/').pop() || 'index.html';
    return p;
  }
  function buildHeader() {
    var host = $('#headerHost');
    if (!host) return;
    var cur = currentPage();
    var links = NAV.map(function (n) {
      return '<a class="nav-link' + (n.href === cur ? ' active' : '') + '" href="' + n.href + '">' + n.label + '</a>';
    }).join('');
    host.innerHTML =
      '<div class="announcement">Free shipping on all orders over $150 · For laboratory research use only. Not for human consumption.</div>' +
      '<header class="site-header">' +
        '<div class="container header-inner">' +
          '<a class="logo" href="index.html">' +
            '<img class="logo-img" src="images/logo.svg" alt="' + BRAND + '" onerror="this.style.display=\'none\'">' +
            '<span class="logo-text">FYRSTREN <span class="text-primary">PEPTIDES</span></span>' +
          '</a>' +
          '<nav class="nav-desktop">' + links + '</nav>' +
          '<div class="header-actions">' +
            '<a class="btn btn-outline btn-sm" href="catalog.html" style="display:none" id="headerShopBtn">Shop</a>' +
            '<button class="icon-btn" onclick="window.PGOpenCart()" aria-label="Cart">' + ICONS.cart + '<span class="cart-badge" style="display:none">0</span></button>' +
            '<button class="icon-btn mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">' + ICONS.menu + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="mobile-nav" id="mobileNav">' +
          NAV.map(function (n) { return '<a href="' + n.href + '">' + n.label + '</a>'; }).join('') +
        '</div>' +
      '</header>';
    var mm = $('#mobileMenuBtn');
    if (mm) mm.onclick = function () { $('#mobileNav').classList.toggle('open'); };
    updateCartBadge();
  }
  function buildFooter() {
    var host = $('#footerHost');
    if (!host) return;
    host.innerHTML =
      '<footer class="site-footer">' +
        '<div class="container footer-inner">' +
          '<div class="footer-grid">' +
            '<div class="footer-brand">' +
              '<a class="logo" href="index.html">' +
                '<img class="logo-img" src="images/logo.svg" alt="' + BRAND + '" onerror="this.style.display=\'none\'">' +
                '<span class="logo-text">FYRSTREN <span class="text-primary">PEPTIDES</span></span>' +
              '</a>' +
              '<p>Premium research-grade peptides with third-party verification. For laboratory research use only.</p>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Shop</h4>' +
              '<ul>' +
                '<li><a href="catalog.html">Catalog</a></li>' +
                '<li><a href="subscriptions.html">Subscriptions</a></li>' +
                '<li><a href="blog.html">Research Journal</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Support</h4>' +
              '<ul>' +
                '<li><a href="shipping-returns.html">Shipping & Returns</a></li>' +
                '<li><a href="terms.html">Terms & Conditions</a></li>' +
                '<li><a href="privacy-policy.html">Privacy Policy</a></li>' +
              '</ul>' +
            '</div>' +
            '<div class="footer-col">' +
              '<h4>Contact</h4>' +
              '<ul>' +
                '<li><a href="mailto:support@peptidesglow.com">support@peptidesglow.com</a></li>' +
              '</ul>' +
            '</div>' +
          '</div>' +
          '<div class="footer-disclaimer">' +
            '<h4>FDA &amp; Legal Disclaimer</h4>' +
            '<p>The statements made within this website have not been evaluated by the US Food and Drug Administration. The products offered by Peptides Glow are not intended to diagnose, treat, cure, or prevent any disease.</p>' +
            '<p>All products are sold for in-vitro research and laboratory development use only. They are not for human consumption or diagnostic use.</p>' +
            '<p>Regulatory classification details are provided in our Terms &amp; Conditions to keep this page focused on product and support information.</p>' +
            '<p>The customer acknowledges the risks associated with handling these products and certifies that they have the proper equipment, facilities, and trained personnel to manage those risks. The customer knowingly accepts these risks and agrees to indemnify and hold Peptides Glow harmless from any claims arising from the misuse or misapplication of these products outside of their intended, stated purpose.</p>' +
          '</div>' +
          '<div class="footer-bottom">' +
            '<span>© 2026 ' + BRAND + '. All rights reserved.</span>' +
            '<span>For laboratory research use only. Not for human consumption.</span>' +
          '</div>' +
        '</div>' +
      '</footer>' +
      '<div class="cart-drawer-overlay hidden" id="cartDrawer" onclick="if(event.target===this)window.PGCloseCart()">' +
        '<div class="cart-drawer">' +
          '<div class="cart-head"><h2>Your Cart</h2><button class="icon-btn" onclick="window.PGCloseCart()">' + ICONS.close + '</button></div>' +
          '<div class="cart-items" id="cartItems"></div>' +
          '<div class="cart-foot">' +
            '<div class="cart-total"><span>Total</span><span id="cartTotal">$0.00</span></div>' +
            '<div style="font-size:.75rem;color:hsl(var(--muted-foreground));margin-bottom:1rem">Free shipping on orders over $150 · For research use only.</div>' +
            '<a class="btn btn-primary w-full" href="checkout.html" style="width:100%">Secure Checkout</a>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  /* ---------- age gate markup ---------- */
  function buildAgeGate() {
    if ($('#ageGate')) return;
    var d = document.createElement('div');
    d.id = 'ageGate';
    d.className = 'modal-overlay';
    d.innerHTML =
      '<div class="modal">' +
        '<img class="modal-logo" src="images/logo.svg" alt="' + BRAND + '" onerror="this.style.display=\'none\'">' +
        '<h2>Age Verification Required</h2>' +
        '<p>You must be at least <strong>21 years of age</strong> to enter this site.</p>' +
        '<label class="modal-check"><input type="checkbox" id="ageCheck1"><span>I confirm I am at least 21 years of age</span></label>' +
        '<label class="modal-check"><input type="checkbox" id="ageCheck2"><span>I am a qualified researcher and will use these products strictly for in-vitro laboratory research — not for human or animal consumption</span></label>' +
        '<p class="modal-note">By entering, you confirm you have read and agree to our <a href="terms.html" style="color:hsl(var(--primary));text-decoration:underline">Terms &amp; Conditions</a>. All products are sold strictly for in-vitro research use only.</p>' +
        '<div class="modal-btns">' +
          '<button class="btn btn-primary w-full" id="ageEnter" disabled>I Agree &amp; Enter</button>' +
          '<button class="btn btn-outline w-full" id="ageDeny">I Do Not Agree</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(d);
  }

  /* ---------- chat markup ---------- */
  function buildChat() {
    if ($('#chatWidget')) return;
    var d = document.createElement('div');
    d.id = 'chatWidget';
    d.className = 'chat-widget';
    d.innerHTML =
      '<div class="chat-panel hidden" id="chatPanel">' +
        '<div class="chat-head">' +
          '<div class="chat-head-avatar">' + ICONS.chat + '</div>' +
          '<div><h3>Peptide Research Assistant</h3><p>For research use only. Not medical advice.</p></div>' +
        '</div>' +
        '<div class="chat-suggestions">' +
          '<button class="chat-suggestion">Tell me about your products</button>' +
          '<button class="chat-suggestion">Help me choose the right peptides</button>' +
          '<button class="chat-suggestion">How does the monthly service work?</button>' +
        '</div>' +
        '<div class="chat-body" id="chatBody">' +
          '<div class="chat-msg bot">Hello! I\'m the Peptide Research Assistant. Ask me about our compounds, purity testing, shipping, or subscriptions.</div>' +
        '</div>' +
        '<div class="chat-input-row">' +
          '<input class="chat-input" id="chatInput" placeholder="Ask about products..." aria-label="Message">' +
          '<button class="chat-send" id="chatSend" aria-label="Send">' + ICONS.send + '</button>' +
        '</div>' +
        '<div class="chat-foot">For laboratory research use only. This assistant does not provide medical advice.</div>' +
      '</div>' +
      '<button class="chat-toggle" id="chatToggle" aria-label="Chat">' + ICONS.chat + '</button>';
    document.body.appendChild(d);
  }

  /* ---------- global openers ---------- */
  window.PGOpenCart = openCartDrawer;
  window.PGCloseCart = closeCartDrawer;

  /* ---------- init ---------- */
  document.addEventListener('DOMContentLoaded', function () {
    buildHeader();
    buildFooter();
    buildAgeGate();
    buildChat();
    initAgeGate();
    initChat();
    // cart button in header
    var drawer = $('#cartDrawer');
    if (drawer) {
      drawer.addEventListener('click', function (e) { if (e.target === drawer) closeCartDrawer(); });
    }
  });
})();
