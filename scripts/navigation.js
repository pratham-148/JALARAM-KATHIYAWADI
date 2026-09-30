/**
 * JKD Shared Navigation, Cart, and Global State Manager
 * Ensures consistent behavior across all 8 pages + Admin/Super Admin portals
 */

(function () {
  // 1. Initial State
  const OUTLETS = [
    { id: 'shilp-arcade', name: 'Shilp Arcade, Bapunagar (Main Flagship)', short: 'Shilp Arcade', phone: '+91 9712397130' },
    { id: 'naroda', name: 'Haridarshan Society, Naroda', short: 'Naroda Branch', phone: '+91 9824052961' },
    { id: 'vastral', name: 'Vastral Ring Road', short: 'Vastral Branch', phone: '+91 9722568652' }
  ];

  // Helper for localStorage
  function getStorage(key, def) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : def;
    } catch (e) {
      return def;
    }
  }

  function setStorage(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  // Active Outlet
  let currentOutlet = getStorage('jkd_selected_outlet', OUTLETS[0]);

  // Cart: array of { id, name, gujName, portion, price, quantity }
  let cart = getStorage('jkd_cart', []);

  // Customer User
  let currentUser = getStorage('jkd_user', null);

  // Admin Session
  let currentAdmin = getStorage('jkd_admin', null);

  // Expose to window
  window.JKD = {
    outlets: OUTLETS,
    getOutlet: () => currentOutlet,
    setOutlet: (outletId) => {
      const found = OUTLETS.find(o => o.id === outletId) || OUTLETS[0];
      currentOutlet = found;
      setStorage('jkd_selected_outlet', found);
      updateOutletUi();
      window.dispatchEvent(new CustomEvent('jkd:outlet-changed', { detail: found }));
    },
    getCart: () => cart,
    addToCart: (item) => {
      const existing = cart.find(c => c.id === item.id);
      if (existing) {
        existing.quantity = (existing.quantity || 1) + 1;
      } else {
        cart.push({
          id: item.id,
          name: item.name,
          gujName: item.gujName || '',
          portion: item.portion || item.qty || 'Standard',
          price: Number(item.price) || 0,
          quantity: 1
        });
      }
      setStorage('jkd_cart', cart);
      updateCartUi();
      showToast(`Added ${item.name} to cart!`);
    },
    updateCartQuantity: (itemId, delta) => {
      const idx = cart.findIndex(c => c.id === itemId);
      if (idx !== -1) {
        cart[idx].quantity = (cart[idx].quantity || 1) + delta;
        if (cart[idx].quantity <= 0) {
          cart.splice(idx, 1);
        }
      }
      setStorage('jkd_cart', cart);
      updateCartUi();
    },
    clearCart: () => {
      cart = [];
      setStorage('jkd_cart', cart);
      updateCartUi();
    },
    getUser: () => currentUser,
    setUser: (u) => {
      currentUser = u;
      setStorage('jkd_user', u);
      updateUserUi();
    },
    logoutUser: () => {
      currentUser = null;
      localStorage.removeItem('jkd_user');
      updateUserUi();
      window.location.reload();
    },
    getAdmin: () => currentAdmin,
    setAdmin: (a) => {
      currentAdmin = a;
      setStorage('jkd_admin', a);
      checkAndApplyAdminUi();
    },
    logoutAdmin: (redirectPath) => {
      currentAdmin = null;
      localStorage.removeItem('jkd_admin');
      if (redirectPath) {
        window.location.href = redirectPath;
      } else {
        window.location.reload();
      }
    },
    openCart: () => openCartDrawer(),
    closeCart: () => closeCartDrawer()
  };

  // Toast Notification
  function showToast(msg) {
    let toast = document.getElementById('jkdToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'jkdToast';
      toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: #1C1917;
        color: #FFF;
        padding: 12px 20px;
        border-radius: 9999px;
        font-size: 0.88rem;
        font-weight: 600;
        box-shadow: 0 10px 25px rgba(0,0,0,0.25);
        z-index: 9999;
        display: none;
        align-items: center;
        gap: 8px;
        border-left: 4px solid #E5890A;
        transition: transform 0.2s, opacity 0.2s;
      `;
      document.body.appendChild(toast);
    }
    toast.textContent = `🍛 ${msg}`;
    toast.style.display = 'flex';
    toast.style.opacity = '1';
    toast.style.transform = 'translateY(0)';
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(10px)';
      setTimeout(() => { toast.style.display = 'none'; }, 200);
    }, 2400);
  }
  window.JKD.showToast = showToast;

  // Refresh SVG icons if Lucide is loaded
  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === 'function') {
      window.lucide.createIcons();
    }
  }
  window.JKD.refreshIcons = refreshIcons;

  // DOM Content Loaded Handler
  document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initOutletSelector();
    initCartDrawer();
    initUserMenu();
    initMobileDock();
    checkAndApplyAdminUi();
    fetchOffersTicker();
    refreshIcons();
  });

  // Inject Mobile Bottom Navigation Dock for Native Mobile App Feel
  function initMobileDock() {
    // Don't duplicate if already exists
    if (document.querySelector('.mobile-bottom-dock')) return;

    const dock = document.createElement('nav');
    dock.className = 'mobile-bottom-dock';
    dock.setAttribute('aria-label', 'Mobile Dock Navigation');
    
    const p = window.location.pathname.toLowerCase();
    const isSuper = p.includes('/superadmin');
    const isAdmin = p.includes('/admin') && !isSuper;

    if (isSuper) {
      dock.innerHTML = `
        <a href="/dashboard" class="mobile-dock-btn" title="Back to Customer Site">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <span>Site</span>
        </a>
        <button type="button" class="mobile-dock-btn" id="dockSuperCharts" onclick="window.switchSuperTab && window.switchSuperTab('charts')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg>
          <span>Charts</span>
        </button>
        <button type="button" class="mobile-dock-btn" id="dockSuperOrders" onclick="window.switchSuperTab && window.switchSuperTab('orders')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
          <span>Orders</span>
        </button>
        <button type="button" class="mobile-dock-btn" id="dockSuperTxns" onclick="window.switchSuperTab && window.switchSuperTab('txns')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
          <span>Phone Txns</span>
        </button>
        <button type="button" class="mobile-dock-btn" id="dockSuperAdmins" onclick="window.switchSuperTab && window.switchSuperTab('admins')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          <span>Admins</span>
        </button>
      `;
    } else if (isAdmin) {
      dock.innerHTML = `
        <a href="/dashboard" class="mobile-dock-btn" title="Back to Customer Site">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <span>Site</span>
        </a>
        <button type="button" class="mobile-dock-btn active" id="dockAdminOrders" onclick="window.switchAdminSection && window.switchAdminSection('orders')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
          <span>Orders</span>
        </button>
        <button type="button" class="mobile-dock-btn" id="dockAdminTxns" onclick="window.switchAdminSection && window.switchAdminSection('txns')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"></rect><line x1="1" y1="10" x2="23" y2="10"></line></svg>
          <span>Phone Txns</span>
        </button>
        <button type="button" class="mobile-dock-btn" id="dockAdminSales" onclick="window.switchAdminSection && window.switchAdminSection('sales')">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          <span>Sales</span>
        </button>
        <button type="button" class="mobile-dock-btn" onclick="window.showOutletSelector && window.showOutletSelector()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <span>Switch</span>
        </button>
      `;
    } else {
      const isDashboard = p === '/' || p.includes('/dashboard');
      const isMenu = p.includes('/menu');
      const isOrder = p.includes('/order');
      const isCust = p.includes('/customer');

      dock.innerHTML = `
        <a href="/dashboard" class="mobile-dock-btn ${isDashboard ? 'active' : ''}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
          <span>Home</span>
        </a>
        <a href="/menu" class="mobile-dock-btn ${isMenu ? 'active' : ''}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2v20"></path><path d="M18 6h3a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-3"></path><path d="M6 2v6a3 3 0 0 0 6 0V2"></path><path d="M9 8v14"></path></svg>
          <span>Menu</span>
        </a>
        <button type="button" class="mobile-dock-btn" onclick="window.JKD.openCart()" aria-label="Open Takeaway Bag">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path><line x1="3" y1="6" x2="21" y2="6"></line><path d="M16 10a4 4 0 0 1-8 0"></path></svg>
          <span class="mobile-dock-cart-badge" style="display: none;">0</span>
          <span>Cart</span>
        </button>
        <a href="/order" class="mobile-dock-btn ${isOrder ? 'active' : ''}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"></line><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
          <span>Orders</span>
        </a>
        <a href="/customer" class="mobile-dock-btn ${isCust ? 'active' : ''}">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
          <span>Account</span>
        </a>
      `;
    }

    document.body.appendChild(dock);
    updateCartUi();
  }

  // Mark Active Nav Links based on location.pathname
  function initNavigation() {
    const path = window.location.pathname.toLowerCase();
    const navLinks = document.querySelectorAll('.nav-item-link, .drawer-link');
    navLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href) {
        const cleanHref = href.split('?')[0].toLowerCase();
        if (cleanHref === path || (path === '/' && cleanHref === '/dashboard')) {
          link.classList.add('active');
        } else {
          link.classList.remove('active');
        }
      }
    });

    // Mobile drawer toggles
    const mobileBtn = document.getElementById('mobileMenuBtn');
    const drawer = document.getElementById('mobileDrawer');
    const backdrop = document.getElementById('drawerBackdrop');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');

    if (mobileBtn && drawer && backdrop) {
      mobileBtn.addEventListener('click', () => {
        drawer.classList.add('open');
        backdrop.classList.add('active');
      });
      const close = () => {
        drawer.classList.remove('open');
        backdrop.classList.remove('active');
      };
      if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', close);
      backdrop.addEventListener('click', close);
    }
  }

  // Outlet UI & Dropdown
  function initOutletSelector() {
    const btn = document.getElementById('outletPickerBtn');
    const menu = document.getElementById('outletPickerMenu');
    const label = document.getElementById('selectedOutletName');

    if (label && currentOutlet) {
      label.textContent = currentOutlet.short || currentOutlet.name;
    }

    if (btn && menu) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        menu.classList.toggle('active');
      });

      document.addEventListener('click', () => {
        menu.classList.remove('active');
      });

      const options = menu.querySelectorAll('.outlet-option-item');
      options.forEach(opt => {
        opt.addEventListener('click', (e) => {
          e.stopPropagation();
          const oId = opt.getAttribute('data-outlet');
          window.JKD.setOutlet(oId);
          menu.classList.remove('active');
        });
      });
    }
  }

  function updateOutletUi() {
    const label = document.getElementById('selectedOutletName');
    if (label && currentOutlet) {
      label.textContent = currentOutlet.short || currentOutlet.name;
    }
    const options = document.querySelectorAll('.outlet-option-item');
    options.forEach(opt => {
      if (opt.getAttribute('data-outlet') === currentOutlet.id) {
        opt.classList.add('selected');
      } else {
        opt.classList.remove('selected');
      }
    });
  }

  // Cart Drawer UI & Events
  function initCartDrawer() {
    const cartBtns = document.querySelectorAll('.trigger-cart-btn, #headerCartBtn');
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    const closeBtn = document.getElementById('closeCartBtn');
    const checkoutBtn = document.getElementById('cartCheckoutBtn');

    cartBtns.forEach(b => {
      b.addEventListener('click', (e) => {
        e.preventDefault();
        openCartDrawer();
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
    if (backdrop) backdrop.addEventListener('click', closeCartDrawer);

    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (!cart.length) {
          alert('Your cart is empty. Please add delicious dishes first!');
          return;
        }
        window.location.href = '/order';
      });
    }

    updateCartUi();
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (drawer && backdrop) {
      drawer.classList.add('open');
      backdrop.classList.add('active');
      renderCartDrawerItems();
    }
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cartDrawer');
    const backdrop = document.getElementById('cartBackdrop');
    if (drawer && backdrop) {
      drawer.classList.remove('open');
      backdrop.classList.remove('active');
    }
  }

  function updateCartUi() {
    const bubbles = document.querySelectorAll('.cart-bubble-count, .cart-count-badge, .mobile-dock-cart-badge');
    const totalCount = cart.reduce((acc, c) => acc + (c.quantity || 1), 0);
    bubbles.forEach(b => {
      b.textContent = totalCount;
      b.style.display = totalCount > 0 ? 'inline-block' : 'none';
    });
    renderCartDrawerItems();
  }

  function renderCartDrawerItems() {
    const container = document.getElementById('cartDrawerBody');
    const subtotalEl = document.getElementById('cartSubtotal');
    const gstEl = document.getElementById('cartGst');
    const totalEl = document.getElementById('cartTotal');
    const checkoutBtn = document.getElementById('cartCheckoutBtn');

    if (!container) return;

    if (!cart.length) {
      container.innerHTML = `
        <div style="text-align: center; padding: 40px 10px; color: var(--text-muted);">
          <div style="margin-bottom: 16px;">
            <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" style="filter: drop-shadow(0 4px 12px rgba(245, 158, 11, 0.3));">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <path d="M16 10a4 4 0 0 1-8 0"></path>
            </svg>
          </div>
          <h4 style="font-size: 1.1rem; color: var(--text-main); margin-bottom: 6px;">Your Takeaway Bag is Empty</h4>
          <p style="font-size: 0.84rem; margin-bottom: 20px;">Explore authentic Saurashtra Kathiyawadi Shak, Hot Bajra Rotla, and Today's Specials.</p>
          <a href="/menu" class="btn-primary" style="padding: 9px 18px; font-size: 0.85rem;">Browse Menu</a>
        </div>
      `;
      if (subtotalEl) subtotalEl.textContent = '₹0';
      if (gstEl) gstEl.textContent = '₹0';
      if (totalEl) totalEl.textContent = '₹0';
      if (checkoutBtn) checkoutBtn.disabled = true;
      return;
    }

    if (checkoutBtn) checkoutBtn.disabled = false;

    let subtotal = 0;
    container.innerHTML = cart.map(item => {
      const itemTot = item.price * item.quantity;
      subtotal += itemTot;
      return `
        <div class="cart-item-row">
          <div class="cart-item-info">
            <div class="cart-item-name">${item.name}</div>
            <div class="cart-item-guj">${item.gujName || ''} • <span style="color: var(--text-light);">${item.portion}</span></div>
            <div class="cart-item-price">₹${item.price} × ${item.quantity} = ₹${itemTot}</div>
          </div>
          <div class="cart-qty-ctrl">
            <button class="cart-qty-btn" onclick="window.JKD.updateCartQuantity('${item.id}', -1)">−</button>
            <span class="cart-qty-num">${item.quantity}</span>
            <button class="cart-qty-btn" onclick="window.JKD.updateCartQuantity('${item.id}', 1)">+</button>
          </div>
        </div>
      `;
    }).join('');

    const gst = Math.round(subtotal * 0.05);
    const grandTotal = subtotal + gst;

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
    if (gstEl) gstEl.textContent = `₹${gst}`;
    if (totalEl) totalEl.textContent = `₹${grandTotal}`;
  }

  // User State UI
  function initUserMenu() {
    updateUserUi();
  }

  function updateUserUi() {
    const userBtnText = document.getElementById('navUserBtnText');
    if (userBtnText) {
      if (currentUser && currentUser.name) {
        userBtnText.textContent = currentUser.name.split(' ')[0];
      } else {
        userBtnText.textContent = 'Sign In';
      }
    }
  // Ticker fetch
  function fetchOffersTicker() {
    fetch('/api/admin/offers')
      .then(r => r.json())
      .then(data => {
        const tickerEl = document.getElementById('tickerMarqueeText');
        if (tickerEl && data.ticker) {
          tickerEl.textContent = data.ticker;
        }
      })
      .catch(() => {});
  }

  // Admin UI State & Dynamic Sales Visibility
  function checkAndApplyAdminUi() {
    const admin = window.JKD ? window.JKD.getAdmin() : null;
    const path = window.location.pathname.toLowerCase();
    const isSalesPage = path.includes('/sales');
    const isAdminPage = path.includes('/admin') || path.includes('/superadmin');

    if (admin && (admin.role === 'admin' || admin.role === 'super_admin' || admin.role === 'branch_admin')) {
      // 1. Show sleek top admin banner across public pages
      if (!document.getElementById('adminSessionBanner') && !isAdminPage) {
        const banner = document.createElement('div');
        banner.id = 'adminSessionBanner';
        banner.style.cssText = `
          background: #1C1917;
          color: #FEF3C7;
          font-size: 0.8rem;
          font-weight: 700;
          padding: 8px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 10px;
          border-bottom: 2px solid #F59E0B;
          z-index: 10000;
          position: relative;
        `;
        banner.innerHTML = `
          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="background: #F59E0B; color: #1C1917; padding: 2px 7px; border-radius: 4px; font-size: 0.7rem; font-weight: 900; letter-spacing: 0.5px;">STAFF SESSION</span>
            <span>Logged in: <strong style="color: #FFF;">${admin.name || 'Admin'}</strong> <span style="opacity: 0.8;">(${(admin.role || '').toUpperCase()})</span></span>
          </div>
          <div style="display: flex; align-items: center; gap: 14px;">
            <a href="/sales" style="color: #FBBF24; text-decoration: underline; font-weight: 800; display: inline-flex; align-items: center; gap: 4px;">
              📊 Sales Portal
            </a>
            <span style="opacity: 0.4;">|</span>
            <a href="/admin" style="color: #FFF; text-decoration: none;">
              🔑 Admin Desk
            </a>
            <span style="opacity: 0.4;">|</span>
            <button type="button" onclick="window.JKD.logoutAdmin()" style="background: none; border: none; color: #F87171; font-weight: 700; font-size: 0.8rem; cursor: pointer; text-decoration: underline; padding: 0;">
              Log Out
            </button>
          </div>
        `;
        document.body.insertBefore(banner, document.body.firstChild);
      }

      // 2. Add Sales link to navbar
      const navMenu = document.querySelector('.nav-links-menu');
      if (navMenu && !navMenu.querySelector('a[href="/sales"]')) {
        const li = document.createElement('li');
        li.className = 'admin-only-item';
        li.innerHTML = `<a href="/sales" class="nav-item-link ${isSalesPage ? 'active' : ''}" style="color: var(--saffron-dark); font-weight: 800;"><svg class="nav-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="20" x2="18" y2="10"></line><line x1="12" y1="20" x2="12" y2="4"></line><line x1="6" y1="20" x2="6" y2="14"></line></svg> Sales</a>`;
        navMenu.appendChild(li);
      }

      // 3. Add Sales link to mobile drawer
      const drawerList = document.querySelector('.drawer-nav-list');
      if (drawerList && !drawerList.querySelector('a[href="/sales"]')) {
        const li = document.createElement('li');
        li.className = 'admin-only-item';
        li.innerHTML = `<a href="/sales" class="drawer-link ${isSalesPage ? 'active' : ''}" style="color: var(--saffron-dark); font-weight: 800;">📊 Sales Analytics (Admin)</a>`;
        drawerList.appendChild(li);
      }
    } else {
      // Admin NOT logged in: remove any sales link or banner
      const banner = document.getElementById('adminSessionBanner');
      if (banner) banner.remove();

      if (!isSalesPage && !isAdminPage) {
        document.querySelectorAll('a[href="/sales"]').forEach(el => {
          const parentLi = el.closest('li');
          if (parentLi) parentLi.remove();
          else el.remove();
        });
      }
    }
  }
  window.JKD.checkAndApplyAdminUi = checkAndApplyAdminUi;

})();
