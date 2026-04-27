/**
 * MACDONS HOTEL - Main JavaScript
 * Shared functionality across all customer-facing pages
 */

// ========================================
// LOCAL STORAGE HELPERS
// ========================================

const Storage = {
  get(key, defaultValue = []) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : defaultValue;
    } catch {
      return defaultValue;
    }
  },

  set(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  },

  remove(key) {
    localStorage.removeItem(key);
  }
};

// Initialize default data
function initDefaultData() {
  // Default rooms
  if (!localStorage.getItem('macdons_rooms')) {
    const defaultRooms = [
      {
        id: 1,
        name: 'Deluxe King Room',
        type: 'standard',
        price: 299,
        image: 'images/room-1.jpg',
        description: 'A spacious room featuring a plush king bed, mountain views, and modern amenities for a comfortable stay.',
        features: ['King Bed', 'Mountain View', 'Free WiFi', 'Mini Bar', '40" TV'],
        maxGuests: 2,
        available: true
      },
      {
        id: 2,
        name: 'Premier Suite',
        type: 'deluxe',
        price: 459,
        image: 'images/room-2.jpg',
        description: 'Elevated luxury with separate living area, floor-to-ceiling windows, and panoramic city skyline views.',
        features: ['King Bed', 'City View', 'Living Room', 'Free WiFi', 'Mini Bar', '55" TV'],
        maxGuests: 3,
        available: true
      },
      {
        id: 3,
        name: 'Garden Villa',
        type: 'executive',
        price: 629,
        image: 'images/room-3.jpg',
        description: 'A private sanctuary surrounded by lush tropical gardens with direct pool access and outdoor terrace.',
        features: ['King Bed', 'Garden View', 'Private Pool', 'Butler Service', 'Free WiFi', '65" TV'],
        maxGuests: 4,
        available: true
      },
      {
        id: 4,
        name: 'Urban Retreat',
        type: 'standard',
        price: 329,
        image: 'images/room-4.jpg',
        description: 'Contemporary design meets comfort with platform bed, ambient lighting, and modern art accents.',
        features: ['Queen Bed', 'City View', 'Free WiFi', 'Work Desk', 'Smart TV'],
        maxGuests: 2,
        available: true
      },
      {
        id: 5,
        name: 'Presidential Suite',
        type: 'executive',
        price: 899,
        image: 'images/room-5.jpg',
        description: 'The pinnacle of luxury with infinity pool access, dedicated concierge, and breathtaking sunset views.',
        features: ['King Bed', 'Ocean View', 'Private Pool', 'Concierge', 'Free WiFi', '75" TV'],
        maxGuests: 4,
        available: true
      },
      {
        id: 6,
        name: 'Spa Suite',
        type: 'deluxe',
        price: 549,
        image: 'images/room-6.jpg',
        description: 'Indulge in marble finishes, freestanding bathtub, and in-room spa treatments for ultimate relaxation.',
        features: ['King Bed', 'Spa Access', 'Jacuzzi', 'Free WiFi', 'Mini Bar', '55" TV'],
        maxGuests: 2,
        available: true
      }
    ];
    Storage.set('macdons_rooms', defaultRooms);
  }

  // Default food menu
  if (!localStorage.getItem('macdons_food')) {
    const defaultFood = [
      {
        id: 1,
        name: 'Eggs Benedict',
        category: 'breakfast',
        price: 18,
        description: 'Poached eggs on toasted English muffins with hollandaise sauce and smoked salmon.',
        image: 'images/room-1.jpg'
      },
      {
        id: 2,
        name: 'Belgian Waffles',
        category: 'breakfast',
        price: 14,
        description: 'Fluffy waffles topped with fresh berries, whipped cream, and maple syrup.',
        image: 'images/room-2.jpg'
      },
      {
        id: 3,
        name: 'Avocado Toast',
        category: 'breakfast',
        price: 12,
        description: 'Sourdough toast with smashed avocado, poached eggs, and chili flakes.',
        image: 'images/room-3.jpg'
      },
      {
        id: 4,
        name: 'Grilled Salmon',
        category: 'lunch',
        price: 28,
        description: 'Atlantic salmon with lemon butter sauce, seasonal vegetables, and wild rice.',
        image: 'images/room-4.jpg'
      },
      {
        id: 5,
        name: 'Truffle Pasta',
        category: 'lunch',
        price: 24,
        description: 'Handmade fettuccine with black truffle cream sauce and parmesan shavings.',
        image: 'images/room-5.jpg'
      },
      {
        id: 6,
        name: 'Caesar Salad',
        category: 'lunch',
        price: 16,
        description: 'Crisp romaine lettuce with grilled chicken, croutons, and classic Caesar dressing.',
        image: 'images/room-6.jpg'
      },
      {
        id: 7,
        name: 'Filet Mignon',
        category: 'dinner',
        price: 48,
        description: 'Premium beef tenderloin with red wine reduction, mashed potatoes, and asparagus.',
        image: 'images/room-7.jpg'
      },
      {
        id: 8,
        name: 'Lobster Thermidor',
        category: 'dinner',
        price: 56,
        description: 'Whole lobster with creamy mustard-cognac sauce, gratinéed to perfection.',
        image: 'images/room-1.jpg'
      },
      {
        id: 9,
        name: 'Rack of Lamb',
        category: 'dinner',
        price: 42,
        description: 'Herb-crusted lamb with mint chimichurri, roasted vegetables, and couscous.',
        image: 'images/room-2.jpg'
      }
    ];
    Storage.set('macdons_food', defaultFood);
  }

  // Default gallery images
  if (!localStorage.getItem('macdons_gallery')) {
    const defaultGallery = [
      { id: 1, src: 'images/room-1.jpg', alt: 'Deluxe King Room' },
      { id: 2, src: 'images/room-2.jpg', alt: 'Premier Suite' },
      { id: 3, src: 'images/room-3.jpg', alt: 'Garden Villa' },
      { id: 4, src: 'images/room-4.jpg', alt: 'Urban Retreat' },
      { id: 5, src: 'images/room-5.jpg', alt: 'Resort Pool' },
      { id: 6, src: 'images/room-6.jpg', alt: 'Spa Bathroom' },
      { id: 7, src: 'images/room-7.jpg', alt: 'Garden Terrace' },
      { id: 8, src: 'images/dining-bg.jpg', alt: 'Restaurant' }
    ];
    Storage.set('macdons_gallery', defaultGallery);
  }

  // Initialize bookings and orders arrays if not exist
  if (!localStorage.getItem('macdons_bookings')) {
    Storage.set('macdons_bookings', []);
  }
  if (!localStorage.getItem('macdons_orders')) {
    Storage.set('macdons_orders', []);
  }
}

// ========================================
// NAVIGATION
// ========================================

function initNavigation() {
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (!navbar) return;

  // Scroll effect
  let lastScroll = 0;
  window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;

    if (currentScroll > 100) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    lastScroll = currentScroll;
  });

  // Mobile menu toggle
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('active');
      document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }
}

// ========================================
// SCROLL ANIMATIONS
// ========================================

function initScrollAnimations() {
  const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -80px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

// ========================================
// HERO CAROUSEL
// ========================================

function initHeroCarousel() {
  const carousel = document.querySelector('.hero-carousel');
  if (!carousel) return;

  const images = carousel.querySelectorAll('img');
  const dotsContainer = carousel.querySelector('.carousel-dots');

  if (images.length === 0) return;

  let currentIndex = 0;

  // Create dots
  if (dotsContainer) {
    images.forEach((_, i) => {
      const dot = document.createElement('span');
      dot.classList.add('carousel-dot');
      if (i === 0) dot.classList.add('active');
      dot.addEventListener('click', () => goToSlide(i));
      dotsContainer.appendChild(dot);
    });
  }

  const dots = carousel.querySelectorAll('.carousel-dot');

  function goToSlide(index) {
    images[currentIndex].classList.remove('active');
    dots[currentIndex]?.classList.remove('active');

    currentIndex = index;

    images[currentIndex].classList.add('active');
    dots[currentIndex]?.classList.add('active');
  }

  function nextSlide() {
    const next = (currentIndex + 1) % images.length;
    goToSlide(next);
  }

  // Auto-advance
  setInterval(nextSlide, 5000);
}

// ========================================
// PAGE LOADER
// ========================================

function initPageLoader() {
  const loader = document.querySelector('.page-loader');
  if (!loader) return;

  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
    }, 1500);
  });
}

// ========================================
// TOAST NOTIFICATIONS
// ========================================

function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;

  const iconSvg = type === 'success'
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#366c0f" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>'
    : type === 'error'
    ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#991f1f" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
    : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a14a" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>';

  toast.innerHTML = `${iconSvg}<span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.add('show');
  });

  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3000);
}

// ========================================
// CART SYSTEM
// ========================================

const Cart = {
  items: Storage.get('macdons_cart', []),

  save() {
    Storage.set('macdons_cart', this.items);
  },

  add(item) {
    const existing = this.items.find(i => i.id === item.id);
    if (existing) {
      existing.qty += 1;
    } else {
      this.items.push({ ...item, qty: 1 });
    }
    this.save();
    this.updateUI();
    showToast(`${item.name} added to cart`, 'success');
  },

  remove(id) {
    this.items = this.items.filter(i => i.id !== id);
    this.save();
    this.updateUI();
  },

  updateQty(id, qty) {
    const item = this.items.find(i => i.id === id);
    if (item) {
      if (qty <= 0) {
        this.remove(id);
      } else {
        item.qty = qty;
        this.save();
        this.updateUI();
      }
    }
  },

  getTotal() {
    return this.items.reduce((sum, item) => sum + item.price * item.qty, 0);
  },

  getCount() {
    return this.items.reduce((sum, item) => sum + item.qty, 0);
  },

  clear() {
    this.items = [];
    this.save();
    this.updateUI();
  },

  updateUI() {
    const countEl = document.querySelector('.cart-float-count');
    if (countEl) {
      countEl.textContent = this.getCount();
      countEl.style.display = this.getCount() > 0 ? 'flex' : 'none';
    }

    const cartItems = document.querySelector('.cart-items');
    if (cartItems) {
      cartItems.innerHTML = this.items.map(item => `
        <div class="cart-item">
          <div class="cart-item-image">
            <img src="${item.image}" alt="${item.name}">
          </div>
          <div class="cart-item-details">
            <h4>${item.name}</h4>
            <span class="cart-item-price">$${item.price}</span>
            <div class="cart-item-actions">
              <button class="cart-qty-btn" onclick="Cart.updateQty(${item.id}, ${item.qty - 1})">-</button>
              <span>${item.qty}</span>
              <button class="cart-qty-btn" onclick="Cart.updateQty(${item.id}, ${item.qty + 1})">+</button>
              <button class="cart-item-remove" onclick="Cart.remove(${item.id})">Remove</button>
            </div>
          </div>
        </div>
      `).join('') || '<p style="text-align:center;color:var(--cacao-600);padding:40px 0;">Your cart is empty</p>';
    }

    const totalEl = document.querySelector('.cart-total span:last-child');
    if (totalEl) {
      totalEl.textContent = `$${this.getTotal().toFixed(2)}`;
    }
  }
};

function initCart() {
  Cart.updateUI();

  const cartFloat = document.querySelector('.cart-float');
  const cartSidebar = document.querySelector('.cart-sidebar');
  const cartOverlay = document.querySelector('.cart-overlay');
  const cartClose = document.querySelector('.cart-close');

  if (cartFloat) {
    cartFloat.addEventListener('click', () => {
      cartSidebar?.classList.add('active');
      cartOverlay?.classList.add('active');
    });
  }

  const closeCart = () => {
    cartSidebar?.classList.remove('active');
    cartOverlay?.classList.remove('active');
  };

  cartClose?.addEventListener('click', closeCart);
  cartOverlay?.addEventListener('click', closeCart);
}

// ========================================
// ROOM FILTERING
// ========================================

function initRoomFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const roomCards = document.querySelectorAll('.room-card[data-type]');

  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      roomCards.forEach(card => {
        if (filter === 'all' || card.dataset.type === filter) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.5s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ========================================
// BOOKING FORM
// ========================================

function initBookingForm() {
  const form = document.querySelector('.booking-form');
  if (!form) return;

  const roomSelect = form.querySelector('#room-type');
  const checkIn = form.querySelector('#check-in');
  const checkOut = form.querySelector('#check-out');
  const guests = form.querySelector('#guests');

  // Populate room select
  if (roomSelect) {
    const rooms = Storage.get('macdons_rooms', []);
    roomSelect.innerHTML = '<option value="">Select a room</option>' +
      rooms.map(room => `<option value="${room.id}" data-price="${room.price}">${room.name} - $${room.price}/night</option>`).join('');
  }

  // Update summary on change
  function updateSummary() {
    const roomOption = roomSelect?.selectedOptions[0];
    const roomPrice = parseFloat(roomOption?.dataset.price || 0);
    const checkInDate = checkIn?.value ? new Date(checkIn.value) : null;
    const checkOutDate = checkOut?.value ? new Date(checkOut.value) : null;
    const numGuests = parseInt(guests?.value || 1);

    let nights = 0;
    if (checkInDate && checkOutDate) {
      nights = Math.max(0, Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)));
    }

    const subtotal = roomPrice * nights;
    const taxes = subtotal * 0.12;
    const total = subtotal + taxes;

    const summaryRoom = document.querySelector('.summary-room');
    const summaryNights = document.querySelector('.summary-nights');
    const summaryGuests = document.querySelector('.summary-guests');
    const summarySubtotal = document.querySelector('.summary-subtotal');
    const summaryTaxes = document.querySelector('.summary-taxes');
    const summaryTotal = document.querySelector('.summary-total-price');

    if (summaryRoom) summaryRoom.textContent = roomOption?.text?.split(' - ')[0] || '-';
    if (summaryNights) summaryNights.textContent = nights > 0 ? `${nights} night${nights > 1 ? 's' : ''}` : '-';
    if (summaryGuests) summaryGuests.textContent = numGuests;
    if (summarySubtotal) summarySubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (summaryTaxes) summaryTaxes.textContent = `$${taxes.toFixed(2)}`;
    if (summaryTotal) summaryTotal.textContent = `$${total.toFixed(2)}`;
  }

  [roomSelect, checkIn, checkOut, guests].forEach(el => {
    el?.addEventListener('change', updateSummary);
  });

  // Form submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const roomOption = roomSelect?.selectedOptions[0];
    const roomPrice = parseFloat(roomOption?.dataset.price || 0);
    const checkInDate = checkIn?.value ? new Date(checkIn.value) : null;
    const checkOutDate = checkOut?.value ? new Date(checkOut.value) : null;
    const nights = checkInDate && checkOutDate
      ? Math.max(0, Math.ceil((checkOutDate - checkInDate) / (1000 * 60 * 60 * 24)))
      : 0;

    const booking = {
      id: Date.now(),
      name: formData.get('name'),
      email: formData.get('email'),
      phone: formData.get('phone'),
      roomId: parseInt(formData.get('room-type')),
      roomName: roomOption?.text?.split(' - ')[0] || '',
      checkIn: formData.get('check-in'),
      checkOut: formData.get('check-out'),
      guests: parseInt(formData.get('guests')),
      nights: nights,
      totalPrice: (roomPrice * nights * 1.12).toFixed(2),
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    const bookings = Storage.get('macdons_bookings', []);
    bookings.push(booking);
    Storage.set('macdons_bookings', bookings);

    showToast('Booking submitted successfully!', 'success');
    form.reset();
    updateSummary();
  });
}

// ========================================
// GALLERY LIGHTBOX
// ========================================

function initLightbox() {
  const galleryItems = document.querySelectorAll('.gallery-item');
  const lightbox = document.querySelector('.lightbox');
  const lightboxImg = lightbox?.querySelector('img');
  const lightboxClose = document.querySelector('.lightbox-close');

  if (!lightbox || !lightboxImg) return;

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      if (img) {
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  };

  lightboxClose?.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
}

// ========================================
// SVG STROKE ANIMATION
// ========================================

function initSvgStrokeAnimation() {
  const path = document.querySelector('#palm-path');
  const section = document.querySelector('#svg-section');
  const overlayText = document.querySelector('#overlay-text');

  if (!path || !section) return;

  const pathLength = path.getTotalLength();
  path.style.strokeDasharray = pathLength;
  path.style.strokeDashoffset = pathLength;

  const updateStroke = () => {
    const rect = section.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const sectionHeight = rect.height;

    // Calculate progress: 0 when section top hits 60% of viewport, 1 when bottom hits 40%
    const startTrigger = windowHeight * 0.6;
    const endTrigger = windowHeight * 0.4;
    const totalDistance = startTrigger - endTrigger + sectionHeight;
    const currentProgress = startTrigger - rect.top;
    let progress = currentProgress / totalDistance;
    progress = Math.max(0, Math.min(1, progress));

    path.style.strokeDashoffset = pathLength * (1 - progress);

    if (overlayText) {
      if (progress > 0.5) {
        overlayText.style.opacity = '1';
        overlayText.style.transform = 'translate(-50%, -50%) translateY(0)';
      } else {
        overlayText.style.opacity = '0';
        overlayText.style.transform = 'translate(-50%, -50%) translateY(20px)';
      }
    }
  };

  window.addEventListener('scroll', updateStroke);
  updateStroke();
}

// ========================================
// NEWSLETTER FORM
// ========================================

function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('input[type="email"]')?.value;

    if (email) {
      showToast('Thank you for subscribing!', 'success');
      form.reset();
    }
  });
}

// ========================================
// CONTACT FORM
// ========================================

function initContactForm() {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('Message sent successfully! We will get back to you soon.', 'success');
    form.reset();
  });
}

// ========================================
// SCROLL INDICATOR
// ========================================

function initScrollIndicator() {
  const indicator = document.querySelector('.scroll-indicator');
  if (!indicator) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 100) {
      indicator.style.opacity = '0';
    } else {
      indicator.style.opacity = '1';
    }
  });
}

// ========================================
// INITIALIZE ALL
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  initDefaultData();
  initNavigation();
  initScrollAnimations();
  initHeroCarousel();
  initPageLoader();
  initCart();
  initRoomFilter();
  initBookingForm();
  initLightbox();
  initSvgStrokeAnimation();
  initNewsletterForm();
  initContactForm();
  initScrollIndicator();
});
