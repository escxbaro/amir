/**
 * KN STORE - Dual Option Checkout & Whish Money Order Modal
 * Option 1: Instant WhatsApp
 * Option 2: Whish Money (Manual Payment & Verification)
 */

const OrderModal = {
  activeService: null,
  selectedPackageIndex: 0,
  currentCreatedOrder: null,

  init() {
    this.createModalDOM();
    this.bindEvents();
  },

  createModalDOM() {
    const modalHTML = `
      <!-- Package Selection & Checkout Options Modal -->
      <div class="modal-overlay" id="orderModal">
        <div class="modal-card" style="max-width: 600px;">
          <button class="modal-close" id="closeModalBtn" aria-label="Close modal">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          
          <div class="modal-header-info">
            <span class="modal-service-platform" id="modalServicePlatform">Platform</span>
            <h3 class="modal-service-name" id="modalServiceName">Service Name</h3>
            <p style="color: var(--text-muted); font-size: 0.88rem;" id="modalServiceDesc">Delivery Details</p>
          </div>

          <form id="modalOrderForm" onsubmit="event.preventDefault();">
            <div class="form-group">
              <label class="form-label">1. Select Package / Quantity</label>
              <div class="package-selector" id="modalPackagesGrid">
                <!-- Package Options Rendered Here -->
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" id="modalHandleLabel">2. Profile Username / Target Link / Email</label>
              <input type="text" id="modalTargetInput" class="form-control" placeholder="@username or https://..." required />
              <small style="color: var(--text-muted); font-size: 0.78rem; display: block; margin-top: 0.4rem;">
                🔒 We NEVER ask for passwords or private keys.
              </small>
            </div>

            <div class="modal-summary-box" style="margin-bottom: 1.25rem;">
              <div>
                <span class="summary-total-lbl">Total Payable Price:</span>
                <div style="font-size: 0.78rem; color: var(--text-muted);">Choose your checkout method below</div>
              </div>
              <div class="summary-total-val" id="modalTotalPrice">$0.00</div>
            </div>

            <div class="form-group">
              <label class="form-label">3. Select Checkout Method</label>
              <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1rem; margin-top: 0.5rem;">
                
                <!-- OPTION 1: Instant WhatsApp -->
                <div style="background: rgba(37, 211, 102, 0.06); border: 1px solid rgba(37, 211, 102, 0.25); border-radius: var(--radius-md); padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between;">
                  <div>
                    <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.5rem;">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="#25D366"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.301-1.127z"/></svg>
                      <strong style="color: #FFFFFF; font-size: 1.05rem;">Instant WhatsApp</strong>
                    </div>
                    <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 1rem; line-height: 1.4;">
                      Order instantly through WhatsApp with live agent support.
                    </p>
                  </div>
                  <button type="button" class="btn btn-primary" onclick="OrderModal.checkoutInstantWhatsApp()" style="width: 100%; justify-content: center; background: #25D366; border-color: #25D366; color: #000; font-weight: 800;">
                    Continue with WhatsApp
                  </button>
                </div>

                <!-- OPTION 2: Whish Money -->
                <div style="background: rgba(204, 0, 30, 0.08); border: 1px solid rgba(204, 0, 30, 0.3); border-radius: var(--radius-md); padding: 1.25rem; display: flex; flex-direction: column; justify-content: space-between;">
                  <div>
                    <div style="display: flex; align-items: center; gap: 0.6rem; margin-bottom: 0.5rem; background: #FFFFFF; padding: 0.4rem 0.6rem; border-radius: 6px; width: fit-content;">
                      <img src="assets/whish_logo.png" alt="Whish Money Logo" style="height: 24px; width: auto; object-fit: contain;" />
                    </div>
                    <p style="font-size: 0.82rem; color: var(--text-muted); margin-bottom: 1rem; line-height: 1.4;">
                      Pay manually with Whish Money and send payment proof through WhatsApp.
                    </p>
                  </div>
                  <button type="button" class="btn btn-primary" onclick="OrderModal.checkoutWhishMoney()" style="width: 100%; justify-content: center; background: var(--primary-red); border-color: var(--primary-red); font-weight: 800;">
                    Pay with Whish Money
                  </button>
                </div>

              </div>
            </div>
          </form>
        </div>
      </div>

      <!-- Whish Money Payment Instructions Modal -->
      <div class="modal-overlay" id="whishPaymentModal">
        <div class="modal-card" style="max-width: 560px;">
          <button class="modal-close" onclick="OrderModal.closeWhishModal()" aria-label="Close modal">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          <div style="text-align: center; margin-bottom: 1.25rem;">
            <div style="background: #FFFFFF; display: inline-block; padding: 0.5rem 1rem; border-radius: 8px; margin-bottom: 0.75rem;">
              <img src="assets/whish_logo.png" alt="Whish Money Logo" style="height: 32px; width: auto; object-fit: contain;" />
            </div>
            <h3 style="font-size: 1.5rem; font-weight: 800; color: var(--text-white); margin-top: 0.2rem;">
              Pay with Whish Money
            </h3>
          </div>

          <!-- Order Summary Card -->
          <div style="background: rgba(255,255,255,0.03); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1.25rem;">
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.88rem;">
              <span style="color: var(--text-muted);">Platform:</span>
              <strong style="color: var(--text-white);" id="whishPlatform">-</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.88rem;">
              <span style="color: var(--text-muted);">Service:</span>
              <strong style="color: var(--text-white);" id="whishServiceName">-</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.88rem;">
              <span style="color: var(--text-muted);">Quantity:</span>
              <strong style="color: var(--text-white);" id="whishQuantity">-</strong>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.88rem;">
              <span style="color: var(--text-muted);">Username:</span>
              <code style="color: var(--primary-red-bright); font-weight: 700;" id="whishUsername">-</code>
            </div>
            <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem; font-size: 0.88rem;">
              <span style="color: var(--text-muted);">Amount to Pay:</span>
              <strong style="color: #10B981; font-size: 1.15rem;" id="whishAmount">-</strong>
            </div>
            <div style="display: flex; justify-content: space-between; font-size: 0.88rem;">
              <span style="color: var(--text-muted);">Payment Method:</span>
              <strong style="color: var(--text-white);">Whish Money</strong>
            </div>
          </div>

          <!-- Whish Transfer Target Number Box -->
          <div style="background: var(--primary-red-subtle); border: 1px solid rgba(204,0,30,0.4); border-radius: var(--radius-md); padding: 1.25rem; text-align: center; margin-bottom: 1.25rem;">
            <div style="font-size: 0.82rem; font-weight: 700; color: var(--text-muted); text-transform: uppercase; margin-bottom: 0.3rem;">
              Send Payment To
            </div>
            <div style="font-family: 'Outfit', sans-serif; font-size: 1.8rem; font-weight: 800; color: #FFFFFF; letter-spacing: 0.05em; margin-bottom: 0.75rem;">
              +961 71 469 839
            </div>
            <button class="btn btn-secondary btn-sm" onclick="OrderModal.copyWhishNumber()" style="margin: 0 auto; gap: 0.4rem;">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>
              Copy Number (+96171469839)
            </button>
          </div>

          <!-- Instructions Box -->
          <div style="background: rgba(0,0,0,0.4); border: 1px solid var(--border-color); border-radius: var(--radius-md); padding: 1.25rem; margin-bottom: 1.25rem; font-size: 0.88rem; line-height: 1.5;">
            <strong style="color: var(--text-white); display: block; margin-bottom: 0.6rem;">📋 Payment Instructions:</strong>
            <ol style="padding-left: 1.2rem; color: var(--text-light); display: flex; flex-direction: column; gap: 0.4rem;">
              <li>Send the exact required amount to our Whish Money number: <strong>+961 71 469 839</strong></li>
              <li>Make sure the amount matches the total shown above.</li>
              <li>After sending the payment, take a screenshot of the successful Whish Money transaction.</li>
              <li>Click the button below to contact us on WhatsApp.</li>
              <li>Send the payment screenshot in the WhatsApp conversation.</li>
              <li>KN Store will manually verify your payment and process your order.</li>
            </ol>
          </div>

          <!-- Important Warning Notice -->
          <div style="background: rgba(245, 158, 11, 0.15); border: 1px solid rgba(245, 158, 11, 0.3); border-radius: var(--radius-md); padding: 0.85rem 1rem; margin-bottom: 1.25rem; font-size: 0.82rem; color: #F59E0B; line-height: 1.4;">
            ⚠️ <strong>Notice:</strong> Your payment will remain <strong>Pending</strong> until KN Store verifies the payment.
          </div>

          <!-- Status Indicator -->
          <div style="display: flex; align-items: center; justify-content: space-between; background: var(--bg-surface); padding: 0.75rem 1rem; border-radius: var(--radius-md); border: 1px solid var(--border-color); margin-bottom: 1.25rem;">
            <span style="font-weight: 600; font-size: 0.88rem;">Current Payment Status:</span>
            <span class="badge-status badge-payment-pending">🟡 Pending (Waiting for verification)</span>
          </div>

          <!-- WhatsApp Screenshot Button -->
          <button class="btn btn-primary contact-whatsapp" onclick="OrderModal.sendWhatsAppProof()" style="width: 100%; justify-content: center; background: #25D366; border-color: #25D366; color: #000; font-weight: 800; font-size: 1rem; padding: 0.9rem;">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.301-1.127z"/></svg>
            Send Payment Proof on WhatsApp
          </button>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
  },

  bindEvents() {
    const overlay = document.getElementById('orderModal');
    const closeBtn = document.getElementById('closeModalBtn');

    closeBtn.addEventListener('click', () => this.close());
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) this.close();
    });
  },

  open(serviceId) {
    const service = SITE_CONFIG.services.find(s => s.id === serviceId);
    this.activeService = service || SITE_CONFIG.services[0];
    this.selectedPackageIndex = 0;

    document.getElementById('modalServicePlatform').innerText = this.activeService.platform;
    document.getElementById('modalServiceName').innerText = this.activeService.name;
    document.getElementById('modalServiceDesc').innerText = `${this.activeService.deliveryInfo} | ${this.activeService.description}`;

    const handleLabel = document.getElementById('modalHandleLabel');
    if (this.activeService.category === 'subscriptions' || this.activeService.category === 'digital-tools') {
      handleLabel.innerText = "2. Your Email Address / Preferred Handle";
      document.getElementById('modalTargetInput').placeholder = "name@example.com";
    } else {
      handleLabel.innerText = "2. Profile Username / Video Link";
      document.getElementById('modalTargetInput').placeholder = "@your_username or link";
    }

    this.renderPackages();
    this.updatePrice();

    document.getElementById('orderModal').classList.add('active');
    document.getElementById('modalTargetInput').focus();
  },

  close() {
    document.getElementById('orderModal').classList.remove('active');
  },

  closeWhishModal() {
    document.getElementById('whishPaymentModal').classList.remove('active');
  },

  renderPackages() {
    const container = document.getElementById('modalPackagesGrid');
    const pkgs = this.activeService.packages || [
      { label: this.activeService.unit, price: this.activeService.startingPrice }
    ];

    container.innerHTML = pkgs.map((pkg, idx) => `
      <div class="package-option ${idx === this.selectedPackageIndex ? 'selected' : ''}" onclick="OrderModal.selectPackage(${idx})">
        <span class="pkg-label">${pkg.label}</span>
        <span class="pkg-price">$${pkg.price.toFixed(2)}</span>
      </div>
    `).join('');
  },

  selectPackage(idx) {
    this.selectedPackageIndex = idx;
    this.renderPackages();
    this.updatePrice();
  },

  updatePrice() {
    const pkgs = this.activeService.packages || [
      { label: this.activeService.unit, price: this.activeService.startingPrice }
    ];
    const selectedPkg = pkgs[this.selectedPackageIndex] || pkgs[0];
    document.getElementById('modalTotalPrice').innerText = `$${selectedPkg.price.toFixed(2)}`;
  },

  /**
   * OPTION 1 — Instant WhatsApp Checkout
   */
  async checkoutInstantWhatsApp() {
    const inputVal = document.getElementById('modalTargetInput').value.trim();
    if (!inputVal) {
      App.showToast("Please enter your target username or link.", "warning");
      return;
    }

    const pkgs = this.activeService.packages || [
      { label: this.activeService.unit, price: this.activeService.startingPrice }
    ];
    const selectedPkg = pkgs[this.selectedPackageIndex] || pkgs[0];

    // Log order to Supabase database if available
    if (typeof SupabaseService !== 'undefined') {
      try {
        await SupabaseService.saveOrder({
          serviceId: this.activeService.id,
          serviceName: this.activeService.name,
          platform: this.activeService.platform,
          packageLabel: selectedPkg.label,
          price: selectedPkg.price,
          targetHandle: inputVal
        });
      } catch (err) {
        console.warn("WhatsApp order db log note:", err);
      }
    }

    const message = `Hello KN Store,

I want to place an order.

Platform: ${this.activeService.platform}
Service: ${this.activeService.name}
Quantity: ${selectedPkg.label}
Username: ${inputVal}

Please process my order.`;

    const encodedMsg = encodeURIComponent(message);
    const waUrl = `https://wa.me/96171469839?text=${encodedMsg}`;

    window.open(waUrl, '_blank');
    App.showToast("Order details formatted! Opening WhatsApp...", "success");
    this.close();
  },

  /**
   * OPTION 2 — Whish Money Checkout
   */
  async checkoutWhishMoney() {
    const inputVal = document.getElementById('modalTargetInput').value.trim();
    if (!inputVal) {
      App.showToast("Please enter your target username or link.", "warning");
      return;
    }

    const pkgs = this.activeService.packages || [
      { label: this.activeService.unit, price: this.activeService.startingPrice }
    ];
    const selectedPkg = pkgs[this.selectedPackageIndex] || pkgs[0];

    App.showToast("Creating order in system...", "info");

    let createdOrder = null;

    // Save Order to Supabase public.orders
    if (typeof SupabaseService !== 'undefined') {
      try {
        createdOrder = await SupabaseService.saveOrder({
          serviceId: this.activeService.id,
          serviceName: this.activeService.name,
          platform: this.activeService.platform,
          packageLabel: selectedPkg.label,
          price: selectedPkg.price,
          targetHandle: inputVal
        });
      } catch (err) {
        console.warn("Save order error:", err);
      }
    }

    // Fallback order object if offline or saving fails
    if (!createdOrder) {
      const randomShortId = 'kn-' + Math.random().toString(36).substr(2, 6);
      createdOrder = {
        id: randomShortId,
        platform: this.activeService.platform,
        service_name: this.activeService.name,
        package_label: selectedPkg.label,
        price: selectedPkg.price,
        total_amount: selectedPkg.price,
        target_handle: inputVal,
        payment_status: 'pending',
        order_status: 'pending'
      };
    }

    this.currentCreatedOrder = createdOrder;

    // Close package selection modal
    this.close();

    // Display Whish Money Payment Instructions Screen
    this.showWhishPaymentScreen(createdOrder, this.activeService.platform, this.activeService.name, selectedPkg.label, inputVal, selectedPkg.price);
  },

  showWhishPaymentScreen(order, platform, serviceName, quantity, username, amount) {
    document.getElementById('whishPlatform').innerText = platform;
    document.getElementById('whishServiceName').innerText = serviceName;
    document.getElementById('whishQuantity').innerText = quantity;
    document.getElementById('whishUsername').innerText = username;
    document.getElementById('whishAmount').innerText = `$${Number(amount).toFixed(2)}`;

    document.getElementById('whishPaymentModal').classList.add('active');
  },

  copyWhishNumber() {
    const num = "+96171469839";
    navigator.clipboard.writeText(num).then(() => {
      App.showToast("Copied +96171469839 to clipboard!", "success");
    }).catch(() => {
      App.showToast("Whish Number: +96171469839", "info");
    });
  },

  sendWhatsAppProof() {
    if (!this.currentCreatedOrder) return;

    const ordId = this.currentCreatedOrder.id || 'N/A';
    const platform = this.currentCreatedOrder.platform || (this.activeService ? this.activeService.platform : 'Platform');
    const sName = this.currentCreatedOrder.service_name || (this.activeService ? this.activeService.name : 'Service');
    const qty = this.currentCreatedOrder.package_label || 'Quantity';
    const username = this.currentCreatedOrder.target_handle || 'Username';
    const amt = this.currentCreatedOrder.total_amount ? Number(this.currentCreatedOrder.total_amount).toFixed(2) : (this.currentCreatedOrder.price ? Number(this.currentCreatedOrder.price).toFixed(2) : '0.00');

    const message = `Hello KN Store,

I paid for my order using Whish Money.

Order ID: ${ordId}
Platform: ${platform}
Service: ${sName}
Quantity: ${qty}
Username: ${username}
Amount: $${amt}

I will send the Whish Money payment screenshot here.

Please verify my payment.`;

    const encodedMsg = encodeURIComponent(message);
    const waUrl = `https://wa.me/96171469839?text=${encodedMsg}`;

    window.open(waUrl, '_blank');
    App.showToast("Opening WhatsApp... Send your payment screenshot now.", "info");
  }
};
