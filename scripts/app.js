// ==========================================================================
// JALARAM KATHIYAWADI DHABA - APPLICATION LOGIC
// Digital Menu Showcase, Branch Switcher & Party Catering System
// ==========================================================================

// Global Transparent Fetch Wrapper
const _origFetch = window.fetch ? window.fetch.bind(window) : null;
if (_origFetch) {
  window.fetch = function(url, options = {}) {
    options = options || {};
    const headers = new Headers(options.headers || {});
    if (!headers.has('Bypass-Tunnel-Reminder') && !headers.has('bypass-tunnel-reminder')) {
      headers.set('Bypass-Tunnel-Reminder', 'true');
    }
    return _origFetch(url, { ...options, headers });
  };
}

document.addEventListener('DOMContentLoaded', () => {
  // State
  const state = {
    selectedOutletId: 'shilp-arcade', // Default to Main / Flagship Branch
    currentModal: null
  };

  window.appState = state;

  // Prevent empty anchor default jumps
  document.querySelectorAll('a[href="#"]').forEach(a => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
    });
  });

  // DOM Elements Cache
  const siteHeader = document.getElementById('siteHeader');
  const outletSelectBtn = document.getElementById('outletSelectBtn');
  const outletDropdown = document.getElementById('outletDropdown');
  const currentOutletName = document.getElementById('currentOutletName');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileNavDrawer = document.getElementById('mobileNavDrawer');
  const mobileNavBackdrop = document.getElementById('mobileNavBackdrop');
  const closeMobileNavBtn = document.getElementById('closeMobileNavBtn');
  const toastContainer = document.getElementById('toastContainer');
  const desktopNavLinks = document.querySelectorAll('.nav-menu .nav-link');
  const mobileBottomBtns = document.querySelectorAll('.mobile-bottom-bar .mobile-nav-btn');

  // Helper: Get Selected Outlet Object
  function getSelectedOutlet() {
    if (typeof RESTAURANT_DATA !== 'undefined' && RESTAURANT_DATA.outlets) {
      return RESTAURANT_DATA.outlets.find(o => o.id === state.selectedOutletId) || RESTAURANT_DATA.outlets[0];
    }
    return { id: 'shilp-arcade', name: 'Shilp Arcade (Main Flagship)', isMain: true };
  }

  // 1. Outlet Selection & Switcher
  function updateOutletUI(outletId) {
    state.selectedOutletId = outletId;
    const outlet = getSelectedOutlet();

    if (currentOutletName) {
      currentOutletName.textContent = outlet.isMain
        ? `${outlet.name} ★ Flagship`
        : outlet.name;
    }

    const mobileDrawerOutletName = document.getElementById('mobileDrawerOutletName');
    if (mobileDrawerOutletName) {
      mobileDrawerOutletName.textContent = outlet.isMain
        ? `${outlet.name} ★ Flagship`
        : outlet.name;
    }

    document.querySelectorAll('.outlet-item-btn, .drawer-outlet-chip').forEach(btn => {
      if (btn.getAttribute('data-outlet-id') === outletId) {
        btn.classList.add('selected');
      } else {
        btn.classList.remove('selected');
      }
    });

    const cateringSelect = document.getElementById('cateringBranchSelect');
    if (cateringSelect) {
      cateringSelect.value = outletId;
    }

    showToast(`📍 Selected Outlet: ${outlet.name}`, 'info');
  }

  if (outletSelectBtn && outletDropdown) {
    outletSelectBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = outletDropdown.classList.toggle('show');
      outletSelectBtn.setAttribute('aria-expanded', isExpanded ? 'true' : 'false');
    });

    document.addEventListener('click', (e) => {
      if (!outletSelectBtn.contains(e.target) && !outletDropdown.contains(e.target)) {
        outletDropdown.classList.remove('show');
        outletSelectBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  document.querySelectorAll('.outlet-item-btn, .drawer-outlet-chip').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const outletId = e.currentTarget.getAttribute('data-outlet-id');
      if (outletId) {
        updateOutletUI(outletId);
        if (outletDropdown) {
          outletDropdown.classList.remove('show');
          if (outletSelectBtn) outletSelectBtn.setAttribute('aria-expanded', 'false');
        }
      }
    });
  });

  // 2. Mobile Navigation Drawer
  function openMobileNav() {
    if (mobileNavDrawer && mobileNavBackdrop) {
      mobileNavDrawer.classList.add('open');
      mobileNavBackdrop.classList.add('show');
      document.body.style.overflow = 'hidden';
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
        mobileMenuBtn.classList.add('is-active');
      }
    }
  }

  function closeMobileNav() {
    if (mobileNavDrawer && mobileNavBackdrop) {
      mobileNavDrawer.classList.remove('open');
      mobileNavBackdrop.classList.remove('show');
      document.body.style.overflow = '';
      if (mobileMenuBtn) {
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
        mobileMenuBtn.classList.remove('is-active');
      }
    }
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openMobileNav);
  if (closeMobileNavBtn) closeMobileNavBtn.addEventListener('click', closeMobileNav);
  if (mobileNavBackdrop) mobileNavBackdrop.addEventListener('click', closeMobileNav);

  document.querySelectorAll('.mobile-drawer-link').forEach(link => {
    link.addEventListener('click', () => {
      closeMobileNav();
    });
  });

  // 3. Smooth Scrolling with Sticky Header Offset & Exact Dish Targeting
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;

      if (targetId === '#top') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      // Exact Dish Link (from footer, highlights, or direct hash)
      if (targetId.startsWith('#dish-')) {
        e.preventDefault();
        const dishId = this.getAttribute('data-dish-id') || targetId.replace('#dish-', '');
        const catId = this.getAttribute('data-cat-id');
        if (typeof window.focusDish === 'function') {
          window.focusDish(dishId, catId);
        } else {
          const targetEl = document.querySelector(targetId);
          if (targetEl) {
            const headerHeight = siteHeader ? siteHeader.offsetHeight : 70;
            const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 24;
            window.scrollTo({ top: Math.max(0, targetPos), behavior: 'smooth' });
            targetEl.classList.remove('dish-highlight');
            void targetEl.offsetWidth;
            targetEl.classList.add('dish-highlight');
            setTimeout(() => targetEl.classList.remove('dish-highlight'), 3000);
          }
        }
        return;
      }

      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        const headerHeight = siteHeader ? siteHeader.offsetHeight : 70;
        const targetPos = targetEl.getBoundingClientRect().top + window.pageYOffset - headerHeight - 12;
        window.scrollTo({
          top: Math.max(0, targetPos),
          behavior: 'smooth'
        });
      }
    });
  });

  // 4. ScrollSpy: Highlight Active Nav Link & Header Shadow
  const sectionsToTrack = [
    { id: 'hero', linkHref: '#introduction' },
    { id: 'introduction', linkHref: '#introduction' },
    { id: 'menu-section', linkHref: '#menu-section' },
    { id: 'highlights-section', linkHref: '#highlights-section' },
    { id: 'outlets-section', linkHref: '#outlets-section' },
    { id: 'reviews-section', linkHref: '#reviews-section' }
  ];

  function onScroll() {
    const scrollPos = window.pageYOffset || document.documentElement.scrollTop;

    // Header scrolled elevation
    if (siteHeader) {
      if (scrollPos > 30) {
        siteHeader.classList.add('scrolled');
      } else {
        siteHeader.classList.remove('scrolled');
      }
    }

    // Determine current section in viewport
    const headerHeight = siteHeader ? siteHeader.offsetHeight : 70;
    let currentSectionId = '';

    for (const sec of sectionsToTrack) {
      const el = document.getElementById(sec.id);
      if (el) {
        const top = el.offsetTop - headerHeight - 120;
        const bottom = top + el.offsetHeight;
        if (scrollPos >= top && scrollPos < bottom) {
          currentSectionId = sec.id;
        }
      }
    }

    if (!currentSectionId && scrollPos < 300) {
      currentSectionId = 'introduction';
    }

    // Update Desktop Nav Active Link
    const targetLinkHref = sectionsToTrack.find(s => s.id === currentSectionId)?.linkHref || '#introduction';
    desktopNavLinks.forEach(link => {
      const href = link.getAttribute('href');
      if (href === targetLinkHref) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Update Mobile Bottom Bar Active Link
    mobileBottomBtns.forEach(btn => {
      const href = btn.getAttribute('href');
      if (href && href === `#${currentSectionId}`) {
        btn.classList.add('active');
      } else if (href && href === '#top' && currentSectionId === 'top') {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // Initial run

  // 5. Modal Manager (Open / Close)
  function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    closeMobileNav();
    modal.classList.add('show', 'active');
    document.body.style.overflow = 'hidden';
    state.currentModal = modalId;
  }

  function closeModal(modalEl) {
    if (!modalEl) return;
    modalEl.classList.remove('show', 'active');
    document.body.style.overflow = '';
    state.currentModal = null;
  }

  document.querySelectorAll('[data-modal-close]').forEach(btn => {
    btn.addEventListener('click', () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) closeModal(modal);
    });
  });

  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        closeModal(overlay);
      }
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const activeModal = document.querySelector('.modal-overlay.show, .modal-overlay.active');
      if (activeModal) closeModal(activeModal);
      closeMobileNav();
      if (outletDropdown) outletDropdown.classList.remove('show');
    }
  });

  // 6. Branch Phone Call Modal
  document.querySelectorAll('.trigger-branch-call-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('branchCallModal');
    });
  });

  // 7. Party & Catering Inquiry Modal
  document.querySelectorAll('.trigger-catering-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal('cateringModal');
    });
  });


  // 7. Toast Notification Helper
  function showToast(message, type = 'info') {
    if (!toastContainer) return;
    const toast = document.createElement('div');
    toast.className = `toast-item toast-${type}`;
    toast.innerHTML = `
      <div class="toast-body">
        <span class="toast-icon">${type === 'success' ? '✅' : (type === 'error' ? '⚠️' : 'ℹ️')}</span>
        <span class="toast-text">${message}</span>
      </div>
    `;
    toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('show');
    }, 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
      }, 300);
    }, 4000);
  }

  window.showToast = showToast;
});
