// ==========================================================================
// JALARAM KATHIYAWADI DHABA - REACT DIGITAL MENU APPLICATION
// Powered by React 18: Live Categories, Real-time Search & Diet Filters
// Pure Digital Menu Showcase with Exact Dish Focus & Highlighting
// ==========================================================================

(function () {
  'use strict';

  if (typeof React === 'undefined' || typeof ReactDOM === 'undefined') {
    console.warn('React or ReactDOM not found. Falling back to vanilla rendering.');
    return;
  }

  const { useState, useMemo, useEffect } = React;
  const e = React.createElement;

  // React Digital Menu Component
  function DigitalMenu() {
    const [selectedCategory, setSelectedCategory] = useState('all');
    const [dietFilter, setDietFilter] = useState('all'); // 'all' | 'jain' | 'special' | 'bestseller'
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedDish, setSelectedDish] = useState(null);

    // Quantity formatter: ensures Gram is always used instead of gsm/gms
    const formatQty = (qty) => {
      if (!qty) return '';
      return qty.replace(/\b(gsm|gms)\b/gi, 'Gram');
    };

    // Dynamic authentic highlights based on dish type & category
    const getPurityHighlights = (item) => {
      if (!item) return [];
      const id = item.id || '';
      const cat = item.category || '';
      const name = (item.name || '').toLowerCase();
      const gujName = item.gujName || '';

      // 1. Mineral Water Bottle
      if (id === 'sd-8' || name.includes('mineral water') || gujName.includes('મીનરલ') || gujName.includes('મિનરલ')) {
        return [
          { icon: '💧', text: '૧૦૦% શુદ્ધ પેકેજ્ડ પાણી' },
          { icon: '🛡️', text: 'સીલ્ડ હાઇજીનિક બોટલ' },
          { icon: '❄️', text: 'ચિલ્ડ / નોર્મલ ઉપલબ્ધ' }
        ];
      }

      // 2. Buttermilk / Chaas
      if (id === 'sd-5' || name.includes('butter milk') || name.includes('chaas') || gujName.includes('છાસ')) {
        return [
          { icon: '🥛', text: 'તાજી દેશી દહીંની છાસ' },
          { icon: '❄️', text: 'ઠંડાગાર પીરસાય' },
          { icon: '🌿', text: 'શેકેલું જીરું & મસાલા' }
        ];
      }

      // 3. Plain Dahi / Curd
      if (id === 'sd-6' || name.includes('dahi') || name.includes('curd') || gujName.includes('દહીં')) {
        return [
          { icon: '🥛', text: 'તાજું શુદ્ધ ક્રીમી દહીં' },
          { icon: '❄️', text: 'તાજું અને ઠંડુ' },
          { icon: '🌿', text: '૧૦૦% પ્યોર ડેરી' }
        ];
      }

      // 4. Pure Ghee
      if (id === 'sd-7' || name === 'ghee' || gujName === 'ઘી') {
        return [
          { icon: '🧈', text: '૧૦૦% શુદ્ધ દેશી ઘી' },
          { icon: '✨', text: 'સુગંધિત દેશી સ્વાદ' },
          { icon: '🌿', text: 'પરંપરાગત શુદ્ધતા' }
        ];
      }

      // 5. Roasted Papad (Oil-free)
      if (id === 'sd-1' || (name.includes('roasted') && name.includes('papad')) || gujName.includes('રોસ્ટેડ')) {
        return [
          { icon: '🫓', text: 'શેકેલો ક્રિસ્પી પાપડ' },
          { icon: '🌿', text: 'ઓઈલ-ફ્રી & ડાયજેસ્ટિવ' },
          { icon: '✨', text: 'એકદમ ક્રન્ચી' }
        ];
      }

      // 6. Fry Papad & Masala Papad
      if (cat === 'sides' && (name.includes('papad') || gujName.includes('પાપડ'))) {
        return [
          { icon: '🥜', text: '૧૦૦% શુદ્ધ સીંગતેલ' },
          { icon: '🥗', text: 'તાજા મસાલા & સલાડ' },
          { icon: '✨', text: 'ગરમાગરમ ક્રન્ચી' }
        ];
      }

      // 7. Sweets & Desserts
      if (cat === 'sweets' || id.startsWith('sw-')) {
        if (name.includes('mattho') || gujName.includes('મઠ્ઠો')) {
          return [
            { icon: '🥛', text: 'તાજું કેસર-ઈલાયચી દહીં' },
            { icon: '❄️', text: 'ઠંડાગાર મિષ્ટાન્ન' },
            { icon: '👑', text: 'રોયલ રાજભોગ સ્વાદ' }
          ];
        }
        if (name.includes('churmu') || gujName.includes('ચુરમું')) {
          return [
            { icon: '🧈', text: 'શુદ્ધ દેશી ઘી' },
            { icon: '🍯', text: 'ઓર્ગેનિક દેશી ગોળ' },
            { icon: '✨', text: 'અસલ કાઠીયાવાડી મિષ્ટાન' }
          ];
        }
        if (name.includes('jamun') || gujName.includes('જાંબુ')) {
          return [
            { icon: '🥛', text: 'તાજો માવો & કેસર' },
            { icon: '✨', text: 'નરમ અને રસદાર' },
            { icon: '🔥', text: 'ગરમાગરમ પીરસાય' }
          ];
        }
        return [
          { icon: '🧈', text: 'શુદ્ધ દેશી ઘી' },
          { icon: '🍯', text: 'દેશી ગોળ / સાકર' },
          { icon: '✨', text: 'પરંપરાગત મિષ્ટાન્ન' }
        ];
      }

      // 8. Roti & Rotla (Angaro Ki Mehfil)
      if (cat === 'angaro-ki-mehfil' || id.startsWith('akm-')) {
        return [
          { icon: '🪵', text: 'માટીના ચૂલ્હા પર તૈયાર' },
          { icon: '🧈', text: 'શુદ્ધ ઘી / માખણ' },
          { icon: '🔥', text: 'ગરમાગરમ ફૂલેલા' }
        ];
      }

      // 9. Standard Kathiyawadi Shak, Khichdi, Dal, Kadhi
      return [
        { icon: '🥜', text: '૧૦૦% શુદ્ધ સીંગતેલ' },
        { icon: '💧', text: 'મિનરલ વોટર રસોઈ' },
        { icon: '🔥', text: 'ગરમાગરમ તાજું' }
      ];
    };

    // Handle Escape key and preserve exact scroll position while locking background
    useEffect(() => {
      if (selectedDish) {
        const savedScrollY = window.pageYOffset || document.documentElement.scrollTop;
        document.body.classList.add('modal-open');
        document.body.style.overflow = 'hidden';

        const handleKeyDown = (ev) => {
          if (ev.key === 'Escape') setSelectedDish(null);
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => {
          window.removeEventListener('keydown', handleKeyDown);
          document.body.classList.remove('modal-open');
          document.body.style.overflow = '';
          if (typeof window.scrollTo === 'function') {
            window.scrollTo({ top: savedScrollY, behavior: 'instant' });
          }
        };
      }
    }, [selectedDish]);

    // Handle exact dish focus event (from footer or anywhere)
    useEffect(() => {
      const handleFocusDish = (event) => {
        const dishId = event.detail ? event.detail.dishId : null;
        const catId = event.detail ? event.detail.catId : null;
        if (!dishId) return;

        // If category is currently filtered out, reset category to 'all' or that dish's category
        setSelectedCategory(prev => {
          if (prev !== 'all' && prev !== catId) {
            return 'all';
          }
          return prev;
        });

        // Clear search & diet filters so target dish is visible
        setSearchQuery('');
        setDietFilter('all');

        // Scroll to dish card smoothly with offset
        setTimeout(() => {
          const el = document.getElementById(`dish-${dishId}`);
          if (el) {
            const headerHeight = document.getElementById('siteHeader')?.offsetHeight || 70;
            const top = el.getBoundingClientRect().top + window.pageYOffset - headerHeight - 24;
            window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
            el.classList.remove('dish-highlight');
            void el.offsetWidth; // trigger reflow
            el.classList.add('dish-highlight');
            setTimeout(() => el.classList.remove('dish-highlight'), 3000);
          }
        }, 120);
      };

      window.addEventListener('jkd-focus-dish', handleFocusDish);

      // Check if page loaded with #dish-
      if (window.location.hash && window.location.hash.startsWith('#dish-')) {
        const dId = window.location.hash.replace('#dish-', '');
        setTimeout(() => {
          window.dispatchEvent(new CustomEvent('jkd-focus-dish', { detail: { dishId: dId } }));
        }, 350);
      }

      return () => window.removeEventListener('jkd-focus-dish', handleFocusDish);
    }, []);

    // Filter menu items
    const filteredItems = useMemo(() => {
      let items = (typeof RESTAURANT_DATA !== 'undefined' && RESTAURANT_DATA.menuItems) 
        ? RESTAURANT_DATA.menuItems 
        : [];

      // Category filter
      if (selectedCategory !== 'all') {
        items = items.filter(item => item.category === selectedCategory);
      }

      // Diet filter
      if (dietFilter === 'jain') {
        items = items.filter(item => item.isJain || item.jainOption);
      } else if (dietFilter === 'special') {
        items = items.filter(item => item.isSpecial);
      } else if (dietFilter === 'bestseller') {
        items = items.filter(item => item.isBestSeller);
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        items = items.filter(item =>
          (item.name && item.name.toLowerCase().includes(q)) ||
          (item.gujName && item.gujName.toLowerCase().includes(q)) ||
          (item.desc && item.desc.toLowerCase().includes(q))
        );
      }

      return items;
    }, [selectedCategory, dietFilter, searchQuery]);

    // Compute dish count per category
    const categoryCounts = useMemo(() => {
      const counts = { all: 0 };
      const items = (typeof RESTAURANT_DATA !== 'undefined' && RESTAURANT_DATA.menuItems) 
        ? RESTAURANT_DATA.menuItems 
        : [];
      counts.all = items.length;
      items.forEach(item => {
        counts[item.category] = (counts[item.category] || 0) + 1;
      });
      return counts;
    }, []);

    // Categories list from dataset
    const categories = (typeof RESTAURANT_DATA !== 'undefined' && RESTAURANT_DATA.categories) 
      ? RESTAURANT_DATA.categories 
      : [];

    return e(React.Fragment, null,
      // Section Header with Jain Notice
      e('div', { className: 'section-head' },
        e('div', null,
          e('span', { className: 'section-subhead' }, 'Our Authentic Kitchen • મેનુ'),
          e('h2', { className: 'section-title' }, 'Explore Complete Menu')
        ),
        e('div', {
          style: {
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            background: 'var(--bg-alt)',
            padding: '6px 14px',
            borderRadius: 'var(--radius-full)',
            fontWeight: '700'
          }
        }, '🍲 પનીરના દરેક શાક જૈન થશે (All Paneer dishes Jain available)')
      ),

      // Filter & Search Controls
      e('div', { className: 'menu-filter-bar' },
        // Category Tabs
        e('div', { className: 'menu-category-tabs', role: 'tablist' },
          categories.map(cat => {
            const isActive = selectedCategory === cat.id;
            const count = categoryCounts[cat.id] || 0;
            return e('button', {
              key: cat.id,
              role: 'tab',
              'aria-selected': isActive,
              className: `category-tab-btn cat-tab-btn ${isActive ? 'active' : ''}`,
              onClick: () => setSelectedCategory(cat.id)
            },
              e('span', { className: 'cat-icon' }, cat.icon || '🍲'),
              e('span', { className: 'cat-text' },
                e('span', { className: 'cat-name' }, cat.name),
                e('span', { className: 'cat-guj', style: { display: 'block', fontSize: '0.74rem', opacity: '0.85' } }, cat.gujName)
              ),
              e('span', {
                className: 'cat-count',
                style: {
                  marginLeft: '4px',
                  fontSize: '0.72rem',
                  padding: '2px 7px',
                  borderRadius: '10px',
                  background: isActive ? 'rgba(255,255,255,0.25)' : 'var(--bg-alt)',
                  color: isActive ? '#FFFFFF' : 'var(--text-muted)',
                  fontWeight: '700'
                }
              }, count)
            );
          })
        ),

        // Search & Diet Filters
        e('div', { className: 'menu-subfilters' },
          e('div', { className: 'search-box-wrapper' },
            e('svg', {
              className: 'search-icon',
              width: 18,
              height: 18,
              viewBox: '0 0 24 24',
              fill: 'currentColor'
            },
              e('path', {
                d: 'M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 14z'
              })
            ),
            e('input', {
              type: 'text',
              className: 'search-input',
              id: 'menuSearchInput',
              placeholder: 'Search dish (e.g. Ringan, Sev, Khichadi, Rotlo, Undhiyu)...',
              value: searchQuery,
              onChange: (e) => setSearchQuery(e.target.value)
            }),
            searchQuery ? e('button', {
              type: 'button',
              className: 'search-clear-btn',
              'aria-label': 'Clear search',
              style: {
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '16px',
                color: 'var(--text-muted)',
                padding: '0 8px'
              },
              onClick: () => setSearchQuery('')
            }, '✕') : null
          ),

          e('div', { className: 'diet-toggle-group' },
            e('button', {
              type: 'button',
              className: `diet-badge-btn ${dietFilter === 'all' ? 'active' : ''}`,
              onClick: () => setDietFilter('all')
            }, 'All Dishes'),
            e('button', {
              type: 'button',
              className: `diet-badge-btn jain-toggle ${dietFilter === 'jain' ? 'active' : ''}`,
              onClick: () => setDietFilter(dietFilter === 'jain' ? 'all' : 'jain')
            }, '🍲 Jain Friendly'),
            e('button', {
              type: 'button',
              className: `diet-badge-btn ${dietFilter === 'special' ? 'active' : ''}`,
              onClick: () => setDietFilter(dietFilter === 'special' ? 'all' : 'special')
            }, '⭐ Chef Special'),
            e('button', {
              type: 'button',
              className: `diet-badge-btn ${dietFilter === 'bestseller' ? 'active' : ''}`,
              onClick: () => setDietFilter(dietFilter === 'bestseller' ? 'all' : 'bestseller')
            }, '🔥 Most Popular')
          )
        )
      ),

      // Dishes Grid
      e('div', { className: 'menu-items-grid', id: 'menuItemsGrid', 'aria-live': 'polite' },
        filteredItems.length === 0 ? (
          e('div', {
            style: {
              gridColumn: '1 / -1',
              textAlign: 'center',
              padding: '48px 20px',
              background: '#FFF',
              borderRadius: '16px',
              border: '1px dashed var(--border-light)'
            }
          },
            e('span', { style: { fontSize: '2.5rem', display: 'block', marginBottom: '12px' } }, '🍲'),
            e('h3', { style: { fontFamily: 'var(--font-heading)', fontSize: '1.3rem', marginBottom: '6px' } }, 'No dishes found'),
            e('p', { style: { fontSize: '0.88rem', color: 'var(--text-muted)' } }, 'Try adjusting your search or category filter.')
          )
        ) : (
          filteredItems.map(item => {
            return e('div', {
              key: item.id,
              id: `dish-${item.id}`,
              className: 'menu-item-card',
              'data-item-id': item.id,
              role: 'button',
              tabIndex: 0,
              'aria-label': `View details for ${item.name}`,
              title: 'Touch to view dish details',
              onClick: (ev) => {
                if (ev) {
                  ev.preventDefault();
                  ev.stopPropagation();
                }
                setSelectedDish(item);
              },
              onKeyDown: (ev) => {
                if (ev.key === 'Enter' || ev.key === ' ') {
                  ev.preventDefault();
                  ev.stopPropagation();
                  setSelectedDish(item);
                }
              }
            },
              e('div', { className: 'menu-item-top' },
                e('img', {
                  src: item.image,
                  alt: item.name,
                  className: 'menu-item-thumb',
                  loading: 'lazy'
                }),
                e('div', { className: 'menu-item-info' },
                  e('div', { className: 'item-badges-row' },
                    e('span', { className: 'veg-indicator', title: '100% Pure Vegetarian' },
                      e('span', { className: 'veg-dot' })
                    ),
                    item.isJain ? e('span', { className: 'jain-badge' }, 'Jain Available') : null,
                    (!item.isJain && item.jainOption) ? e('span', { className: 'jain-badge', style: { opacity: '0.9' } }, 'Jain Option') : null,
                    item.isSpecial ? e('span', { className: 'special-badge' }, 'Chef Special') : null,
                    item.isSpicy ? e('span', { className: 'special-badge', style: { background: '#FEE2E2', color: '#DC2626' } }, '🌶️ Spicy') : null,
                    item.isBestSeller ? e('span', {
                      className: 'special-badge',
                      style: { background: '#FFF0D4', color: '#D97706' }
                    }, '★ Popular') : null
                  ),
                  e('h4', { className: 'menu-item-name' }, item.name),
                  e('p', { className: 'menu-item-guj' }, item.gujName),
                  e('p', { className: 'menu-item-desc' }, item.desc)
                )
              ),
              e('div', { className: 'menu-item-bottom' },
                e('div', { className: 'item-price-qty' },
                  e('span', { className: 'item-price' }, `₹${item.price}`),
                  item.qty ? e('span', { className: 'item-qty-tag' }, formatQty(item.qty)) : null
                )
              )
            );
          })
        )
      ),

      // Dish Detail Pop-up Modal (Shows when any dish is touched/clicked)
      selectedDish ? e('div', {
        className: 'modal-overlay dish-modal-overlay show active',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'dishModalTitle',
        onWheel: (ev) => {
          if (ev.target === ev.currentTarget) ev.preventDefault();
        },
        onTouchMove: (ev) => {
          if (ev.target === ev.currentTarget) ev.preventDefault();
        },
        onClick: (ev) => {
          if (ev.target === ev.currentTarget) setSelectedDish(null);
        }
      },
        e('div', {
          className: 'modal-dialog-box dish-detail-dialog',
          onClick: (ev) => ev.stopPropagation()
        },
          // Header
          e('div', { className: 'modal-header dish-modal-header' },
            e('div', { className: 'modal-title-group' },
              e('span', { className: 'modal-tag' }, `Authentic Saurashtra • ${selectedDish.category ? selectedDish.category.replace(/-/g, ' ').toUpperCase() : 'SPECIAL'}`),
              e('h3', { className: 'modal-title dish-modal-title', id: 'dishModalTitle' }, selectedDish.name),
              e('span', { className: 'dish-modal-guj' }, selectedDish.gujName)
            ),
            e('button', {
              type: 'button',
              className: 'modal-close-btn',
              'aria-label': 'Close dish popup',
              onClick: () => setSelectedDish(null)
            },
              e('svg', {
                width: 15,
                height: 15,
                viewBox: '0 0 24 24',
                fill: 'none',
                stroke: 'currentColor',
                strokeWidth: '2.5',
                strokeLinecap: 'round',
                strokeLinejoin: 'round',
                'aria-hidden': 'true'
              },
                e('line', { x1: '18', y1: '6', x2: '6', y2: '18' }),
                e('line', { x1: '6', y1: '6', x2: '18', y2: '18' })
              )
            )
          ),

          // Body
          e('div', { className: 'modal-body dish-modal-body' },
            // Hero Image with Badges
            e('div', { className: 'dish-modal-media' },
              e('img', {
                src: selectedDish.image,
                alt: selectedDish.name,
                className: 'dish-modal-img',
                onError: (ev) => {
                  ev.target.src = 'assets/kathiyawadi-thali-hero.jpg';
                }
              }),
              e('div', { className: 'dish-modal-badges' },
                e('span', { className: 'veg-indicator', title: '100% Pure Vegetarian' },
                  e('span', { className: 'veg-dot' })
                ),
                selectedDish.isJain ? e('span', { className: 'jain-badge' }, 'Jain Available') : null,
                (!selectedDish.isJain && selectedDish.jainOption) ? e('span', { className: 'jain-badge' }, 'Jain Option') : null,
                selectedDish.isSpecial ? e('span', { className: 'special-badge' }, '⭐ Chef Special') : null,
                selectedDish.isSpicy ? e('span', { className: 'special-badge', style: { background: '#FEE2E2', color: '#DC2626' } }, '🌶️ Spicy') : null,
                selectedDish.isBestSeller ? e('span', { className: 'special-badge', style: { background: '#FFF0D4', color: '#D97706' } }, '★ Popular') : null
              )
            ),

            // Price and Weight Badge
            e('div', { className: 'dish-modal-price-bar' },
              e('div', { className: 'dish-modal-price-wrap' },
                e('span', { className: 'dish-modal-price-label' }, 'Price / કિંમત:'),
                e('span', { className: 'dish-modal-price' }, `₹${selectedDish.price}`)
              ),
              selectedDish.qty ? e('div', { className: 'dish-modal-qty-wrap' },
                e('span', { className: 'dish-modal-qty-val' }, formatQty(selectedDish.qty))
              ) : null
            ),

            // Description Box
            e('div', { className: 'dish-modal-desc-card' },
              e('div', { className: 'dish-modal-desc-heading' },
                e('span', null, '📖'),
                e('span', null, 'Dish Description • વાનગીની સંપૂર્ણ વિગત')
              ),
              e('p', { className: 'dish-modal-desc-text' }, selectedDish.desc || 'Authentic Saurashtra Kathiyawadi delicacy prepared freshly on clay chulha with traditional hand-blended spices.')
            ),

            // Dynamic Authentic Highlights (Contextual to dish: water, chaas, papad, sweets, rotla, shak)
            (() => {
              const highlights = getPurityHighlights(selectedDish);
              return e('div', { className: 'dish-modal-purity-row' },
                highlights.map((h, idx) =>
                  e('div', { key: idx, className: 'dish-purity-pill' },
                    e('span', { className: 'purity-pill-icon' }, h.icon),
                    e('span', { className: 'purity-pill-text' }, h.text)
                  )
                )
              );
            })()
          )
        )
      ) : null
    );
  }

  // Global Helper: Focus and highlight exact dish
  window.focusDish = function(dishId, catId) {
    window.dispatchEvent(new CustomEvent('jkd-focus-dish', {
      detail: { dishId, catId }
    }));
  };

  // Mount React Menu App
  function mountReactMenu() {
    const rootEl = document.getElementById('react-menu-root');
    if (!rootEl) return;

    if (ReactDOM.createRoot) {
      if (!window.__jkdReactRoot) {
        window.__jkdReactRoot = ReactDOM.createRoot(rootEl);
      }
      window.__jkdReactRoot.render(e(DigitalMenu));
    } else if (ReactDOM.render) {
      ReactDOM.render(e(DigitalMenu), rootEl);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mountReactMenu);
  } else {
    mountReactMenu();
  }

  window.mountReactMenu = mountReactMenu;
})();
