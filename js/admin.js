/**
 * MACDONS HOTEL - Admin Dashboard JavaScript
 * Complete admin functionality with CRUD operations
 */

// ========================================
// AUTHENTICATION
// ========================================

function initAdminAuth() {
  const loginForm = document.querySelector('.login-form');
  if (!loginForm) return;

  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const username = loginForm.querySelector('#username')?.value;
    const password = loginForm.querySelector('#password')?.value;
    const errorEl = document.querySelector('.login-error');

    if (username === 'admin' && password === 'admin123') {
      sessionStorage.setItem('macdons_admin_logged_in', 'true');
      window.location.href = 'admin-dashboard.html';
    } else {
      if (errorEl) {
        errorEl.classList.add('active');
        errorEl.textContent = 'Invalid username or password';
      }
    }
  });
}

function checkAuth() {
  const isLoggedIn = sessionStorage.getItem('macdons_admin_logged_in') === 'true';
  const isDashboardPage = document.querySelector('.admin-body') !== null;

  if (isDashboardPage && !isLoggedIn) {
    window.location.href = 'admin-login.html';
    return false;
  }
  return true;
}

function logout() {
  sessionStorage.removeItem('macdons_admin_logged_in');
  window.location.href = 'admin-login.html';
}

// ========================================
// STORAGE HELPERS
// ========================================

const AdminStorage = {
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
  }
};

// ========================================
// NAVIGATION
// ========================================

function initAdminNav() {
  const navItems = document.querySelectorAll('.admin-nav-item');
  const sections = document.querySelectorAll('.admin-section');

  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const target = item.dataset.section;

      // Update nav active state
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');

      // Show target section
      sections.forEach(s => s.classList.remove('active'));
      const targetSection = document.querySelector(`.admin-section[data-section="${target}"]`);
      if (targetSection) {
        targetSection.classList.add('active');
      }

      // Update page title
      const headerTitle = document.querySelector('.admin-header h1');
      if (headerTitle) {
        headerTitle.textContent = item.querySelector('span')?.textContent || 'Dashboard';
      }

      // Refresh section data
      refreshSection(target);
    });
  });
}

function refreshSection(section) {
  switch (section) {
    case 'overview':
      loadOverviewStats();
      break;
    case 'rooms':
      loadRoomsTable();
      break;
    case 'bookings':
      loadBookingsTable();
      break;
    case 'orders':
      loadOrdersTable();
      break;
    case 'gallery':
      loadGalleryManager();
      break;
  }
}

// ========================================
// OVERVIEW STATS
// ========================================

function loadOverviewStats() {
  const bookings = AdminStorage.get('macdons_bookings', []);
  const orders = AdminStorage.get('macdons_orders', []);
  const rooms = AdminStorage.get('macdons_rooms', []);

  // Update stat cards
  const totalBookingsEl = document.querySelector('.stat-bookings');
  const totalOrdersEl = document.querySelector('.stat-orders');
  const totalRoomsEl = document.querySelector('.stat-rooms');
  const totalRevenueEl = document.querySelector('.stat-revenue');

  if (totalBookingsEl) totalBookingsEl.textContent = bookings.length;
  if (totalOrdersEl) totalOrdersEl.textContent = orders.length;
  if (totalRoomsEl) totalRoomsEl.textContent = rooms.length;

  const totalRevenue = bookings.reduce((sum, b) => sum + parseFloat(b.totalPrice || 0), 0) +
    orders.reduce((sum, o) => sum + parseFloat(o.total || 0), 0);
  if (totalRevenueEl) totalRevenueEl.textContent = `$${totalRevenue.toFixed(2)}`;

  // Load recent bookings table
  const recentBookingsBody = document.querySelector('.recent-bookings-body');
  if (recentBookingsBody) {
    const recentBookings = bookings.slice(-5).reverse();
    recentBookingsBody.innerHTML = recentBookings.length > 0
      ? recentBookings.map(b => `
        <tr>
          <td>${b.name}</td>
          <td>${b.roomName}</td>
          <td>${formatDate(b.checkIn)}</td>
          <td><span class="status-badge status-${b.status}">${b.status}</span></td>
          <td>$${b.totalPrice}</td>
        </tr>
      `).join('')
      : '<tr><td colspan="5" style="text-align:center;color:var(--cacao-600);padding:24px;">No bookings yet</td></tr>';
  }

  // Load recent orders table
  const recentOrdersBody = document.querySelector('.recent-orders-body');
  if (recentOrdersBody) {
    const recentOrders = orders.slice(-5).reverse();
    recentOrdersBody.innerHTML = recentOrders.length > 0
      ? recentOrders.map(o => `
        <tr>
          <td>#${o.id?.toString().slice(-6) || 'N/A'}</td>
          <td>${o.items?.length || 0} items</td>
          <td>${formatDate(o.createdAt)}</td>
          <td>$${o.total?.toFixed(2) || '0.00'}</td>
        </tr>
      `).join('')
      : '<tr><td colspan="4" style="text-align:center;color:var(--cacao-600);padding:24px;">No orders yet</td></tr>';
  }
}

// ========================================
// ROOMS MANAGEMENT
// ========================================

function loadRoomsTable() {
  const tbody = document.querySelector('.rooms-table-body');
  if (!tbody) return;

  const rooms = AdminStorage.get('macdons_rooms', []);
  tbody.innerHTML = rooms.map(room => `
    <tr>
      <td><img src="${room.image}" alt="${room.name}" style="width:60px;height:45px;object-fit:cover;border-radius:8px;"></td>
      <td>${room.name}</td>
      <td><span style="text-transform:capitalize;">${room.type}</span></td>
      <td>$${room.price}</td>
      <td>${room.maxGuests}</td>
      <td><span class="status-badge ${room.available ? 'status-confirmed' : 'status-cancelled'}">${room.available ? 'Available' : 'Unavailable'}</span></td>
      <td>
        <button class="btn-action btn-edit" onclick="editRoom(${room.id})">Edit</button>
        <button class="btn-action btn-delete" onclick="deleteRoom(${room.id})">Delete</button>
      </td>
    </tr>
  `).join('');
}

function openRoomModal(roomId = null) {
  const modal = document.querySelector('#room-modal');
  const form = document.querySelector('#room-form');
  if (!modal || !form) return;

  form.reset();

  if (roomId) {
    const rooms = AdminStorage.get('macdons_rooms', []);
    const room = rooms.find(r => r.id === roomId);
    if (room) {
      form.querySelector('#room-id').value = room.id;
      form.querySelector('#room-name').value = room.name;
      form.querySelector('#room-type').value = room.type;
      form.querySelector('#room-price').value = room.price;
      form.querySelector('#room-guests').value = room.maxGuests;
      form.querySelector('#room-image').value = room.image;
      form.querySelector('#room-desc').value = room.description;
      form.querySelector('#room-available').checked = room.available;
    }
  } else {
    form.querySelector('#room-id').value = '';
  }

  modal.classList.add('active');
}

function saveRoom() {
  const form = document.querySelector('#room-form');
  if (!form) return;

  const roomId = form.querySelector('#room-id')?.value;
  const rooms = AdminStorage.get('macdons_rooms', []);

  const roomData = {
    id: roomId ? parseInt(roomId) : Date.now(),
    name: form.querySelector('#room-name')?.value,
    type: form.querySelector('#room-type')?.value,
    price: parseFloat(form.querySelector('#room-price')?.value),
    maxGuests: parseInt(form.querySelector('#room-guests')?.value),
    image: form.querySelector('#room-image')?.value || 'images/room-1.jpg',
    description: form.querySelector('#room-desc')?.value,
    available: form.querySelector('#room-available')?.checked,
    features: ['Free WiFi', 'Mini Bar', 'TV']
  };

  if (roomId) {
    const index = rooms.findIndex(r => r.id === parseInt(roomId));
    if (index !== -1) {
      rooms[index] = { ...rooms[index], ...roomData };
    }
  } else {
    rooms.push(roomData);
  }

  AdminStorage.set('macdons_rooms', rooms);
  closeModal('room-modal');
  loadRoomsTable();
  showToast('Room saved successfully', 'success');
}

function editRoom(roomId) {
  openRoomModal(roomId);
}

function deleteRoom(roomId) {
  if (!confirm('Are you sure you want to delete this room?')) return;

  const rooms = AdminStorage.get('macdons_rooms', []);
  const filtered = rooms.filter(r => r.id !== roomId);
  AdminStorage.set('macdons_rooms', filtered);
  loadRoomsTable();
  showToast('Room deleted successfully', 'success');
}

// ========================================
// BOOKINGS MANAGEMENT
// ========================================

function loadBookingsTable() {
  const tbody = document.querySelector('.bookings-table-body');
  if (!tbody) return;

  const bookings = AdminStorage.get('macdons_bookings', []);
  const searchTerm = document.querySelector('.bookings-search')?.value?.toLowerCase() || '';

  const filtered = bookings.filter(b =>
    !searchTerm ||
    b.name?.toLowerCase().includes(searchTerm) ||
    b.roomName?.toLowerCase().includes(searchTerm) ||
    b.email?.toLowerCase().includes(searchTerm)
  );

  tbody.innerHTML = filtered.length > 0
    ? filtered.slice().reverse().map(b => `
      <tr>
        <td>${b.name}</td>
        <td>${b.email}</td>
        <td>${b.roomName}</td>
        <td>${formatDate(b.checkIn)}</td>
        <td>${formatDate(b.checkOut)}</td>
        <td>${b.guests}</td>
        <td><span class="status-badge status-${b.status}">${b.status}</span></td>
        <td>$${b.totalPrice}</td>
        <td>
          <select onchange="updateBookingStatus(${b.id}, this.value)" style="padding:6px 10px;border-radius:6px;border:1px solid var(--cacao-400);font-size:0.8125rem;">
            <option value="pending" ${b.status === 'pending' ? 'selected' : ''}>Pending</option>
            <option value="confirmed" ${b.status === 'confirmed' ? 'selected' : ''}>Confirmed</option>
            <option value="cancelled" ${b.status === 'cancelled' ? 'selected' : ''}>Cancelled</option>
          </select>
        </td>
      </tr>
    `).join('')
    : '<tr><td colspan="9" style="text-align:center;color:var(--cacao-600);padding:24px;">No bookings found</td></tr>';
}

function updateBookingStatus(bookingId, newStatus) {
  const bookings = AdminStorage.get('macdons_bookings', []);
  const booking = bookings.find(b => b.id === bookingId);
  if (booking) {
    booking.status = newStatus;
    AdminStorage.set('macdons_bookings', bookings);
    loadBookingsTable();
    showToast(`Booking status updated to ${newStatus}`, 'success');
  }
}

// ========================================
// ORDERS MANAGEMENT
// ========================================

function loadOrdersTable() {
  const tbody = document.querySelector('.orders-table-body');
  if (!tbody) return;

  const orders = AdminStorage.get('macdons_orders', []);
  const searchTerm = document.querySelector('.orders-search')?.value?.toLowerCase() || '';

  const filtered = orders.filter(o =>
    !searchTerm ||
    o.customerName?.toLowerCase().includes(searchTerm) ||
    o.id?.toString().includes(searchTerm)
  );

  tbody.innerHTML = filtered.length > 0
    ? filtered.slice().reverse().map(o => `
      <tr>
        <td>#${o.id?.toString().slice(-8) || 'N/A'}</td>
        <td>${o.customerName || 'Guest'}</td>
        <td>${o.items?.length || 0} items</td>
        <td>$${o.total?.toFixed(2) || '0.00'}</td>
        <td>${formatDate(o.createdAt)}</td>
        <td>
          <button class="btn-action btn-delete" onclick="deleteOrder(${o.id})">Delete</button>
        </td>
      </tr>
    `).join('')
    : '<tr><td colspan="6" style="text-align:center;color:var(--cacao-600);padding:24px;">No orders found</td></tr>';
}

function deleteOrder(orderId) {
  if (!confirm('Are you sure you want to delete this order?')) return;

  const orders = AdminStorage.get('macdons_orders', []);
  const filtered = orders.filter(o => o.id !== orderId);
  AdminStorage.set('macdons_orders', filtered);
  loadOrdersTable();
  showToast('Order deleted successfully', 'success');
}

// ========================================
// GALLERY MANAGEMENT
// ========================================

function loadGalleryManager() {
  const grid = document.querySelector('.admin-gallery-grid');
  if (!grid) return;

  const gallery = AdminStorage.get('macdons_gallery', []);

  let html = gallery.map(img => `
    <div class="admin-gallery-item">
      <img src="${img.src}" alt="${img.alt}">
      <button class="gallery-item-delete" onclick="deleteGalleryImage(${img.id})">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
      </button>
    </div>
  `).join('');

  // Add "Add Image" button
  html += `
    <div class="gallery-add-btn" onclick="openGalleryModal()">
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
      <span>Add Image</span>
    </div>
  `;

  grid.innerHTML = html;
}

function openGalleryModal() {
  const modal = document.querySelector('#gallery-modal');
  if (modal) {
    document.querySelector('#gallery-form')?.reset();
    modal.classList.add('active');
  }
}

function saveGalleryImage() {
  const form = document.querySelector('#gallery-form');
  if (!form) return;

  const src = form.querySelector('#gallery-src')?.value;
  const alt = form.querySelector('#gallery-alt')?.value;

  if (!src) {
    showToast('Please enter an image URL', 'error');
    return;
  }

  const gallery = AdminStorage.get('macdons_gallery', []);
  gallery.push({
    id: Date.now(),
    src: src,
    alt: alt || 'Gallery Image'
  });

  AdminStorage.set('macdons_gallery', gallery);
  closeModal('gallery-modal');
  loadGalleryManager();
  showToast('Image added successfully', 'success');
}

function deleteGalleryImage(imageId) {
  if (!confirm('Are you sure you want to remove this image?')) return;

  const gallery = AdminStorage.get('macdons_gallery', []);
  const filtered = gallery.filter(img => img.id !== imageId);
  AdminStorage.set('macdons_gallery', filtered);
  loadGalleryManager();
  showToast('Image removed successfully', 'success');
}

// ========================================
// MODAL UTILITIES
// ========================================

function closeModal(modalId) {
  const modal = document.querySelector(`#${modalId}`);
  if (modal) {
    modal.classList.remove('active');
  }
}

function initModals() {
  // Close modal on overlay click
  document.querySelectorAll('.modal-overlay').forEach(overlay => {
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  // Close modal on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(m => {
        m.classList.remove('active');
      });
    }
  });
}

// ========================================
// SEARCH & FILTER
// ========================================

function initSearchFilters() {
  // Bookings search
  const bookingsSearch = document.querySelector('.bookings-search');
  if (bookingsSearch) {
    bookingsSearch.addEventListener('input', () => {
      loadBookingsTable();
    });
  }

  // Orders search
  const ordersSearch = document.querySelector('.orders-search');
  if (ordersSearch) {
    ordersSearch.addEventListener('input', () => {
      loadOrdersTable();
    });
  }
}

// ========================================
// UTILITY FUNCTIONS
// ========================================

function formatDate(dateString) {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  if (isNaN(date.getTime())) return dateString;
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

// ========================================
// MOBILE SIDEBAR
// ========================================

function initMobileSidebar() {
  const toggle = document.querySelector('.admin-mobile-toggle');
  const sidebar = document.querySelector('.admin-sidebar');

  if (toggle && sidebar) {
    toggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }
}

// ========================================
// TOAST NOTIFICATIONS (Admin)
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
// INITIALIZE ALL
// ========================================

document.addEventListener('DOMContentLoaded', () => {
  initAdminAuth();

  if (checkAuth()) {
    initAdminNav();
    initModals();
    initSearchFilters();
    initMobileSidebar();

    // Load initial overview
    loadOverviewStats();

    // Load all tables
    loadRoomsTable();
    loadBookingsTable();
    loadOrdersTable();
    loadGalleryManager();
  }
});
