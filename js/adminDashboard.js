/**
 * KN STORE - Standalone Admin Panel Controller (js/adminDashboard.js)
 * Robust error handling, Supabase is_admin() verification, table filters, and status badges.
 */

const AdminDashboard = {
  orders: [],
  filteredOrders: [],
  currentOrder: null,
  activeSection: 'dashboard',
  ordFilter: 'all',
  payFilter: 'all',
  searchQuery: '',

  async init() {
    try {
      console.log("Initializing KN STORE Admin Dashboard...");

      // Initialize Supabase if needed
      if (typeof SupabaseService !== 'undefined') {
        SupabaseService.init();
      }

      // Listen for network reconnect events
      if (typeof window !== 'undefined') {
        window.addEventListener('online', () => {
          console.log("Network online state restored. Re-syncing database...");
          this.loadOrdersData();
        });
      }

      // Check authentication clearance
      await this.verifyAdminAccess();

      // Bind hash navigation if present
      this.handleHashNavigation();

      // Load Orders data from Supabase
      await this.loadOrdersData();
    } catch (err) {
      console.error("Admin Dashboard init error:", err);
      this.showNotification("Admin dashboard failed to initialize: " + (err.message || err), "danger");
    }
  },

  async verifyAdminAccess() {
    const TARGET_ADMIN_ID = "b03ab33b-8e56-4c26-a5d9-921a640fcfb2";

    if (typeof SupabaseService === 'undefined' || !SupabaseService.client) {
      console.warn("Supabase client not initialized yet for admin verification.");
      return;
    }

    try {
      await SupabaseService.getSession();
      const user = SupabaseService.currentUser;

      if (!user) {
        this.showNotification("Authentication required. Redirecting to home...", "danger");
        setTimeout(() => { window.location.href = 'index.html'; }, 1500);
        throw new Error("Authentication required");
      }

      // Check user ID match and execute is_admin() RPC
      const isAdminRPC = await SupabaseService.checkIsAdmin();
      const isTargetAdmin = (user.id === TARGET_ADMIN_ID) && isAdminRPC;

      if (!isTargetAdmin) {
        this.showNotification("Access Denied: Admin privileges required. Redirecting...", "danger");
        setTimeout(() => { window.location.href = 'index.html'; }, 1500);
        throw new Error("Access Denied: Admin privileges required");
      }

      // Update badge
      const badge = document.getElementById('admUserBadge');
      if (badge && user) {
        const name = (user.user_metadata && (user.user_metadata.full_name || user.user_metadata.name)) || user.email;
        badge.innerHTML = `<span class="badge-dot"></span> Admin: ${name}`;
      }
    } catch (err) {
      console.warn("Verification check:", err.message);
      if (err.message.includes("Access Denied") || err.message.includes("Authentication required")) {
        throw err;
      }
    }
  },

  showSection(secName) {
    this.activeSection = secName;

    // Update nav link active highlights
    const links = document.querySelectorAll('.admin-nav-link');
    links.forEach(link => {
      link.classList.toggle('active', link.id === `nav-${secName}`);
    });

    // Update visible section
    const sections = document.querySelectorAll('.admin-section');
    sections.forEach(sec => {
      sec.classList.toggle('active', sec.id === `sec-${secName}`);
    });

    // Close mobile menu if open
    const sidebar = document.getElementById('adminSidebar');
    if (sidebar) sidebar.classList.remove('mobile-open');

    // Update header title text
    const titleMap = {
      dashboard: "Dashboard",
      orders: "Orders Management",
      customers: "Customers",
      services: "Services Management",
      settings: "Settings"
    };

    const titleEl = document.getElementById('pageTitleText');
    if (titleEl) titleEl.innerText = titleMap[secName] || "KN STORE ADMIN PANEL";

    if (secName === 'customers') {
      this.renderCustomersSection();
    }
  },

  handleHashNavigation() {
    const hash = window.location.hash.replace('#', '');
    if (['dashboard', 'orders', 'customers', 'services', 'settings'].includes(hash)) {
      this.showSection(hash);
    }
  },

  async loadOrdersData() {
    this.showNotification("Connecting to Supabase database...", "info");

    try {
      if (typeof SupabaseService === 'undefined') {
        throw new Error("Supabase service module missing");
      }

      let client = SupabaseService.client;
      if (!client) {
        client = SupabaseService.init();
      }

      if (!client) {
        throw new Error("Supabase client is offline or SDK failed to load. Please check your internet connection.");
      }

      const { data, error } = await client
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        console.error("Supabase load orders error:", error);
        this.renderErrorState("Could not load orders: " + error.message);
        this.orders = [];
      } else {
        this.orders = data || [];
        this.hideNotification();
      }

      this.applyFiltersAndRender();
    } catch (err) {
      console.error("loadOrdersData error:", err);
      this.renderErrorState("Supabase connection error: " + (err.message || err));
      this.orders = [];
      this.applyFiltersAndRender();
    }
  },

  renderErrorState(errorMessage) {
    const box = document.getElementById('adminNotificationBox');
    if (!box) return;

    box.className = 'admin-alert admin-alert-danger';
    box.innerHTML = `
      <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 0.8rem; width: 100%;">
        <div style="display: flex; align-items: center; gap: 0.6rem;">
          <span style="font-size: 1.1rem;">⚠️</span>
          <span>${errorMessage}</span>
        </div>
        <button onclick="AdminDashboard.loadOrdersData()" class="btn-header-action" style="background: rgba(255,255,255,0.15); border-color: rgba(255,255,255,0.3); color: #FFF; font-weight: 700; padding: 0.35rem 0.85rem; font-size: 0.82rem; cursor: pointer;">
          🔄 Retry Connection
        </button>
      </div>
    `;
    box.style.display = 'flex';
  },

  applyFiltersAndRender() {
    let result = [...this.orders];

    // Order status filter
    if (this.ordFilter !== 'all') {
      result = result.filter(o => (o.order_status || o.status || 'pending').toLowerCase() === this.ordFilter.toLowerCase());
    }

    // Payment status filter
    if (this.payFilter !== 'all') {
      result = result.filter(o => (o.payment_status || 'pending').toLowerCase() === this.payFilter.toLowerCase());
    }

    // Search query
    if (this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase();
      result = result.filter(o => 
        (o.id && o.id.toLowerCase().includes(q)) ||
        (o.service_name && o.service_name.toLowerCase().includes(q)) ||
        (o.target_handle && o.target_handle.toLowerCase().includes(q))
      );
    }

    this.filteredOrders = result;

    this.renderKPIs();
    this.renderRecentOrders();
    this.renderFullOrdersTable();
  },

  renderKPIs() {
    const totalOrders = this.orders.length;
    const pendingOrders = this.orders.filter(o => (o.order_status || o.status || 'pending').toLowerCase() === 'pending').length;
    const processingOrders = this.orders.filter(o => (o.order_status || o.status || '').toLowerCase() === 'processing').length;
    const completedOrders = this.orders.filter(o => (o.order_status || o.status || '').toLowerCase() === 'completed').length;
    const pendingPayments = this.orders.filter(o => (o.payment_status || 'pending').toLowerCase() === 'pending').length;

    document.getElementById('cardTotalOrders').innerText = totalOrders;
    document.getElementById('cardPendingOrders').innerText = pendingOrders;
    document.getElementById('cardProcessingOrders').innerText = processingOrders;
    document.getElementById('cardCompletedOrders').innerText = completedOrders;
    document.getElementById('cardPendingPayments').innerText = pendingPayments;
  },

  renderRecentOrders() {
    const container = document.getElementById('recentOrdersContainer');
    if (!container) return;

    const recent = this.orders.slice(0, 5);

    if (recent.length === 0) {
      container.innerHTML = `
        <div class="admin-empty-state">
          <span class="empty-icon">📦</span>
          <div class="empty-title">No orders yet</div>
          <div class="empty-sub">New customer orders will appear here automatically.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="admin-table-container">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Platform</th>
              <th>Service</th>
              <th>Quantity</th>
              <th>Username</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Order Status</th>
              <th>Date</th>
              <th style="text-align: center;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${recent.map(o => this.buildOrderRow(o)).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  renderFullOrdersTable() {
    const container = document.getElementById('fullOrdersContainer');
    if (!container) return;

    if (this.filteredOrders.length === 0) {
      container.innerHTML = `
        <div class="admin-empty-state">
          <span class="empty-icon">📦</span>
          <div class="empty-title">No orders yet</div>
          <div class="empty-sub">New customer orders will appear here automatically.</div>
        </div>
      `;
      return;
    }

    container.innerHTML = `
      <div class="admin-table-container">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Platform</th>
              <th>Service</th>
              <th>Quantity</th>
              <th>Username</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Order Status</th>
              <th>Date</th>
              <th style="text-align: center;">Action</th>
            </tr>
          </thead>
          <tbody>
            ${this.filteredOrders.map(o => this.buildOrderRow(o)).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  buildOrderRow(o) {
    const shortId = o.id ? o.id : 'N/A';
    const platform = o.platform || 'SMM';
    const serviceName = o.service_name || 'Service';
    const quantity = o.package_label || 'Standard';
    const username = o.target_handle || 'N/A';
    const amount = o.total_amount ? `$${Number(o.total_amount).toFixed(2)}` : (o.price ? `$${Number(o.price).toFixed(2)}` : '$0.00');
    const createdDate = o.created_at ? new Date(o.created_at).toLocaleString() : 'N/A';

    const payBadge = this.getPaymentBadge(o.payment_status);
    const ordBadge = this.getOrderBadge(o.order_status || o.status);

    return `
      <tr>
        <td><code style="color: var(--admin-red-bright); font-weight: 700;">${shortId}</code></td>
        <td><span class="badge-status" style="background: rgba(255,255,255,0.06);">${platform}</span></td>
        <td><strong>${serviceName}</strong></td>
        <td>${quantity}</td>
        <td><code style="color: var(--admin-text-white);">${username}</code></td>
        <td><strong style="color: var(--admin-text-white);">${amount}</strong></td>
        <td>${payBadge}</td>
        <td>${ordBadge}</td>
        <td style="font-size: 0.8rem; color: var(--admin-text-muted);">${createdDate}</td>
        <td style="text-align: center;">
          <button class="btn-manage-order" onclick="AdminDashboard.openManageModal('${o.id}')">
            Manage
          </button>
        </td>
      </tr>
    `;
  },

  getPaymentBadge(status) {
    const s = (status || 'pending').toLowerCase();
    if (s === 'pending') return `<span class="badge-status badge-pay-pending">Pending</span>`;
    if (s === 'paid') return `<span class="badge-status badge-pay-paid">Paid</span>`;
    if (s === 'rejected') return `<span class="badge-status badge-pay-rejected">Rejected</span>`;
    return `<span class="badge-status badge-pay-unknown">${s.toUpperCase()}</span>`;
  },

  getOrderBadge(status) {
    const s = (status || 'pending').toLowerCase();
    if (s === 'pending') return `<span class="badge-status badge-ord-pending">Pending</span>`;
    if (s === 'processing') return `<span class="badge-status badge-ord-processing">Processing</span>`;
    if (s === 'completed') return `<span class="badge-status badge-ord-completed">Completed</span>`;
    if (s === 'cancelled') return `<span class="badge-status badge-ord-cancelled">Cancelled</span>`;
    return `<span class="badge-status badge-pay-unknown">${s.toUpperCase()}</span>`;
  },

  filterOrders(status) {
    this.ordFilter = status;
    const btns = document.querySelectorAll('#orderStatusFilters .btn-filter');
    btns.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-ordfilter') === status);
    });
    this.applyFiltersAndRender();
  },

  filterPayments(status) {
    this.payFilter = status;
    const btns = document.querySelectorAll('#paymentStatusFilters .btn-filter');
    btns.forEach(b => {
      b.classList.toggle('active', b.getAttribute('data-payfilter') === status);
    });
    this.applyFiltersAndRender();
  },

  searchOrders() {
    const input = document.getElementById('orderSearchInput');
    this.searchQuery = input ? input.value : '';
    this.applyFiltersAndRender();
  },

  openManageModal(orderId) {
    const order = this.orders.find(o => String(o.id) === String(orderId));
    if (!order) return;

    this.currentOrder = order;

    document.getElementById('modOrderId').innerText = order.id;
    document.getElementById('modServiceName').innerText = order.service_name || 'N/A';
    document.getElementById('modOrderAmount').innerText = order.total_amount ? `$${Number(order.total_amount).toFixed(2)}` : (order.price ? `$${Number(order.price).toFixed(2)}` : '$0.00');
    document.getElementById('modOrderDate').innerText = order.created_at ? new Date(order.created_at).toLocaleString() : 'N/A';

    document.getElementById('modPaymentBadge').innerHTML = this.getPaymentBadge(order.payment_status);
    document.getElementById('modOrderStatusBadge').innerHTML = this.getOrderBadge(order.order_status || order.status);

    const modal = document.getElementById('manageOrderModal');
    if (modal) modal.classList.add('active');
  },

  closeManageModal() {
    const modal = document.getElementById('manageOrderModal');
    if (modal) modal.classList.remove('active');
    this.currentOrder = null;
  },

  async executeAction(actionType) {
    if (!this.currentOrder) return;

    const orderId = this.currentOrder.id;

    if (actionType === 'confirm_payment') {
      await this.updateOrderInSupabase(orderId, { payment_status: 'paid', order_status: 'processing', status: 'processing' });
    } else if (actionType === 'mark_processing') {
      await this.updateOrderInSupabase(orderId, { order_status: 'processing', status: 'processing' });
    } else if (actionType === 'complete_order') {
      if (!confirm("Are you sure you want to complete this order?")) return;
      await this.updateOrderInSupabase(orderId, { order_status: 'completed', status: 'completed' });
    } else if (actionType === 'reject_payment') {
      if (!confirm("Are you sure you want to reject this payment?")) return;
      await this.updateOrderInSupabase(orderId, { payment_status: 'rejected' });
    } else if (actionType === 'cancel_order') {
      if (!confirm("Are you sure you want to cancel this order?")) return;
      await this.updateOrderInSupabase(orderId, { order_status: 'cancelled', status: 'cancelled' });
    }
  },

  async updateOrderInSupabase(orderId, updatePayload) {
    try {
      if (typeof SupabaseService === 'undefined' || !SupabaseService.client) {
        throw new Error("Supabase client offline");
      }

      const { data, error } = await SupabaseService.client
        .from('orders')
        .update(updatePayload)
        .eq('id', orderId)
        .select();

      if (error) throw error;

      this.showNotification("Order status updated successfully!", "info");
      this.closeManageModal();
      await this.loadOrdersData();
    } catch (err) {
      console.error("updateOrderInSupabase error:", err);
      alert("Failed to update order: " + (err.message || err));
    }
  },

  renderCustomersSection() {
    const container = document.getElementById('customersTableContainer');
    if (!container) return;

    if (this.orders.length === 0) {
      container.innerHTML = `
        <div class="admin-empty-state">
          <span class="empty-icon">👥</span>
          <div class="empty-title">Customers</div>
          <div class="empty-sub">Customer management will become available after customer profiles are connected to orders.</div>
        </div>
      `;
      return;
    }

    // Derive customer entries safely from orders
    const customerMap = {};
    this.orders.forEach(o => {
      const key = o.user_id || o.target_handle || 'Guest';
      if (!customerMap[key]) {
        customerMap[key] = {
          name: o.target_handle || 'Customer',
          id: key,
          ordersCount: 0,
          totalSpent: 0
        };
      }
      customerMap[key].ordersCount += 1;
      customerMap[key].totalSpent += Number(o.total_amount || o.price || 0);
    });

    const customers = Object.values(customerMap);

    container.innerHTML = `
      <div class="admin-table-container">
        <table class="admin-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Identifier / Handle</th>
              <th>Total Orders</th>
              <th>Total Amount</th>
            </tr>
          </thead>
          <tbody>
            ${customers.map(c => `
              <tr>
                <td><strong>${c.name}</strong></td>
                <td><code>${c.id}</code></td>
                <td><span class="badge-status badge-ord-processing">${c.ordersCount} Orders</span></td>
                <td><strong style="color: #10B981;">$${c.totalSpent.toFixed(2)}</strong></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    `;
  },

  showNotification(msg, type = 'info') {
    const box = document.getElementById('adminNotificationBox');
    if (!box) return;

    box.className = `admin-alert admin-alert-${type}`;
    box.innerHTML = `<span>${msg}</span>`;
    box.style.display = 'flex';
  },

  hideNotification() {
    const box = document.getElementById('adminNotificationBox');
    if (box) box.style.display = 'none';
  },

  async logout() {
    try {
      if (typeof SupabaseService !== 'undefined' && SupabaseService.client) {
        await SupabaseService.signOut();
      }
    } catch (err) {
      console.warn("Logout note:", err);
    }
    window.location.href = 'index.html';
  }
};

// Initialize on DOM load if on admin page
document.addEventListener('DOMContentLoaded', () => {
  if (document.body && document.body.classList.contains('admin-body')) {
    AdminDashboard.init();
  }
});
