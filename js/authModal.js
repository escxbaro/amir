/**
 * KN STORE - Authentication & User Account UI Controller
 */

const AuthModal = {
  activeTab: 'login',

  init() {
    this.createAuthModalDOM();
    this.createResetModalDOM();
    this.createProfileModalDOM();
    this.bindEvents();
    
    // Check initial session
    SupabaseService.getSession().then(() => {
      this.updateHeaderAuthUI();
    });
  },

  createAuthModalDOM() {
    const modalHTML = `
      <div class="modal-overlay" id="authModal">
        <div class="modal-card" style="max-width: 460px;">
          <button class="modal-close" onclick="AuthModal.closeAuthModal()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          <div class="auth-tabs">
            <button class="auth-tab active" id="tabBtnLogin" onclick="AuthModal.switchTab('login')">Sign In</button>
            <button class="auth-tab" id="tabBtnSignup" onclick="AuthModal.switchTab('signup')">Create Account</button>
          </div>

          <!-- LOGIN FORM -->
          <form id="loginForm" class="auth-form" onsubmit="event.preventDefault(); AuthModal.handleLogin();">
            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" id="loginEmail" class="form-control" placeholder="name@example.com" required />
            </div>

            <div class="form-group">
              <div style="display: flex; justify-content: space-between; align-items: center;">
                <label class="form-label">Password</label>
                <a href="javascript:void(0)" onclick="AuthModal.switchTab('forgot')" style="font-size: 0.8rem; color: var(--primary-red-bright);">Forgot Password?</a>
              </div>
              <input type="password" id="loginPassword" class="form-control" placeholder="••••••••" required />
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 0.5rem;" id="loginSubmitBtn">
              Sign In to Account
            </button>

            <div class="auth-divider">
              <span>OR</span>
            </div>

            <button type="button" class="btn-google" onclick="AuthModal.handleGoogleLogin()">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"/>
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
                <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"/>
                <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"/>
              </svg>
              Continue with Google
            </button>
          </form>

          <!-- SIGNUP FORM -->
          <form id="signupForm" class="auth-form" style="display: none;" onsubmit="event.preventDefault(); AuthModal.handleSignup();">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" id="signupName" class="form-control" placeholder="John Doe" required />
            </div>

            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" id="signupEmail" class="form-control" placeholder="name@example.com" required />
            </div>

            <div class="form-group">
              <label class="form-label">Password</label>
              <input type="password" id="signupPassword" class="form-control" placeholder="Minimum 6 characters" minlength="6" required />
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 0.5rem;" id="signupSubmitBtn">
              Create KN STORE Account
            </button>

            <div class="auth-divider">
              <span>OR</span>
            </div>

            <button type="button" class="btn-google" onclick="AuthModal.handleGoogleLogin()">
              <svg width="18" height="18" viewBox="0 0 24 24">
                <path fill="#EA4335" d="M12 5c1.6 0 3 .6 4.1 1.6l3.1-3.1C17.3 1.8 14.8 1 12 1 7.5 1 3.7 3.6 1.9 7.3l3.7 2.9C6.5 7.3 9 5 12 5z"/>
                <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5c-.3 1.5-1.1 2.8-2.4 3.7l3.7 2.9c2.2-2 3.7-5 3.7-8.8z"/>
                <path fill="#FBBC05" d="M5.6 14.8c-.2-.7-.4-1.5-.4-2.3s.2-1.6.4-2.3L1.9 7.3C.7 9.7 0 12.3 0 15s.7 5.3 1.9 7.7l3.7-2.9z"/>
                <path fill="#34A853" d="M12 23c3.2 0 6-1.1 8-3l-3.7-2.9c-1.1.7-2.5 1.2-4.3 1.2-3 0-5.5-2.3-6.4-5.2L1.9 16C3.7 19.7 7.5 23 12 23z"/>
              </svg>
              Continue with Google
            </button>
          </form>

          <!-- FORGOT PASSWORD FORM -->
          <form id="forgotForm" class="auth-form" style="display: none;" onsubmit="event.preventDefault(); AuthModal.handleForgot();">
            <h4 style="margin-bottom: 0.5rem;">Reset Your Password</h4>
            <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 1.25rem;">
              Enter your email address and we will send you a password reset link.
            </p>

            <div class="form-group">
              <label class="form-label">Email Address</label>
              <input type="email" id="forgotEmail" class="form-control" placeholder="name@example.com" required />
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 0.5rem;" id="forgotSubmitBtn">
              Send Reset Link
            </button>

            <div style="text-align: center; margin-top: 1rem;">
              <a href="javascript:void(0)" onclick="AuthModal.switchTab('login')" style="font-size: 0.85rem; color: var(--text-muted);">
                ← Back to Sign In
              </a>
            </div>
          </form>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
  },

  createResetModalDOM() {
    const modalHTML = `
      <div class="modal-overlay" id="resetPasswordModal">
        <div class="modal-card" style="max-width: 440px;">
          <button class="modal-close" onclick="document.getElementById('resetPasswordModal').classList.remove('active');">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          <h3 style="margin-bottom: 0.5rem;">Set New Password</h3>
          <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 1.5rem;">
            Please enter your new password below.
          </p>

          <form onsubmit="event.preventDefault(); AuthModal.handleUpdatePassword();">
            <div class="form-group">
              <label class="form-label">New Password</label>
              <input type="password" id="newPasswordInput" class="form-control" placeholder="Minimum 6 characters" minlength="6" required />
            </div>

            <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 0.5rem;">
              Update Password
            </button>
          </form>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
  },

  createProfileModalDOM() {
    const modalHTML = `
      <div class="modal-overlay" id="profileModal">
        <div class="modal-card" style="max-width: 580px;">
          <button class="modal-close" onclick="AuthModal.closeProfileModal()">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>

          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 1px solid var(--border-color);">
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="width: 52px; height: 52px; border-radius: 50%; background: var(--primary-red-subtle); border: 2px solid var(--primary-red); display: flex; align-items: center; justify-content: center; font-size: 1.4rem; color: var(--primary-red-bright); font-weight: 700;" id="profileAvatarLetter">
                U
              </div>
              <div>
                <h3 id="profileName" style="font-size: 1.3rem;">User Profile</h3>
                <p id="profileEmail" style="color: var(--text-muted); font-size: 0.88rem;">user@example.com</p>
              </div>
            </div>
          </div>

          <div id="profileAdminArea" style="display: none; margin-bottom: 1.25rem;">
            <button class="btn btn-outline-red" style="width: 100%; justify-content: center; background: rgba(204, 0, 30, 0.15);" onclick="AuthModal.closeProfileModal(); window.location.href='admin.html';">
              🛡️ Admin Dashboard
            </button>
          </div>

          <div style="margin-bottom: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
              <h4 style="font-size: 1.1rem; display: flex; align-items: center; gap: 0.5rem;">
                📦 My Orders History
              </h4>
              <button class="btn btn-secondary btn-sm" onclick="AuthModal.loadUserOrders()">Refresh</button>
            </div>

            <div id="userOrdersList" style="max-height: 240px; overflow-y: auto; display: flex; flex-direction: column; gap: 0.75rem;">
              <div style="text-align: center; color: var(--text-muted); padding: 1.5rem;">Loading orders...</div>
            </div>
          </div>

          <button class="btn btn-outline-red" style="width: 100%; justify-content: center;" onclick="AuthModal.handleLogout()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
            Sign Out
          </button>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
  },

  bindEvents() {
    const authOverlay = document.getElementById('authModal');
    if (authOverlay) {
      authOverlay.addEventListener('click', (e) => {
        if (e.target === authOverlay) this.closeAuthModal();
      });
    }

    const profileOverlay = document.getElementById('profileModal');
    if (profileOverlay) {
      profileOverlay.addEventListener('click', (e) => {
        if (e.target === profileOverlay) this.closeProfileModal();
      });
    }
  },

  switchTab(tab) {
    this.activeTab = tab;
    const loginForm = document.getElementById('loginForm');
    const signupForm = document.getElementById('signupForm');
    const forgotForm = document.getElementById('forgotForm');
    const tabBtnLogin = document.getElementById('tabBtnLogin');
    const tabBtnSignup = document.getElementById('tabBtnSignup');

    loginForm.style.display = tab === 'login' ? 'block' : 'none';
    signupForm.style.display = tab === 'signup' ? 'block' : 'none';
    forgotForm.style.display = tab === 'forgot' ? 'block' : 'none';

    if (tabBtnLogin && tabBtnSignup) {
      tabBtnLogin.classList.toggle('active', tab === 'login');
      tabBtnSignup.classList.toggle('active', tab === 'signup');
    }
  },

  openAuthModal(defaultTab = 'login') {
    this.switchTab(defaultTab);
    document.getElementById('authModal').classList.add('active');
  },

  closeAuthModal() {
    document.getElementById('authModal').classList.remove('active');
  },

  async openProfileModal() {
    const user = SupabaseService.currentUser;
    if (!user) {
      this.openAuthModal('login');
      return;
    }

    const meta = user.user_metadata || {};
    const name = meta.full_name || meta.name || user.email.split('@')[0];
    const avatarUrl = meta.avatar_url || meta.picture;

    document.getElementById('profileName').innerText = name;
    document.getElementById('profileEmail').innerText = user.email;

    const avatarBox = document.getElementById('profileAvatarLetter');
    if (avatarBox) {
      if (avatarUrl) {
        avatarBox.innerHTML = `<img src="${avatarUrl}" alt="${name}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;" />`;
      } else {
        avatarBox.innerText = name.charAt(0).toUpperCase();
      }
    }

    // Check if user is admin via is_admin() RPC and target user ID
    const adminArea = document.getElementById('profileAdminArea');
    if (adminArea) {
      const TARGET_ADMIN_ID = "b03ab33b-8e56-4c26-a5d9-921a640fcfb2";
      const user = SupabaseService.currentUser;
      const isAdminRPC = await SupabaseService.checkIsAdmin();
      const isTargetAdmin = user && user.id === TARGET_ADMIN_ID && isAdminRPC;
      adminArea.style.display = isTargetAdmin ? 'block' : 'none';
    }

    document.getElementById('profileModal').classList.add('active');
    this.loadUserOrders();
  },

  closeProfileModal() {
    document.getElementById('profileModal').classList.remove('active');
  },

  openPasswordReset() {
    document.getElementById('resetPasswordModal').classList.add('active');
  },

  onAuthStateChanged(event, session) {
    this.updateHeaderAuthUI();
    if (event === 'SIGNED_IN') {
      this.closeAuthModal();
    }
  },

  async updateHeaderAuthUI() {
    const user = SupabaseService.currentUser;
    const authBtnWrap = document.getElementById('headerAuthWidget');
    const mobileAuthWrap = document.getElementById('mobileAuthWidget');

    if (user) {
      const meta = user.user_metadata || {};
      const displayName = meta.full_name || meta.name || user.email.split('@')[0];
      const avatarUrl = meta.avatar_url || meta.picture;

      const avatarIcon = avatarUrl
        ? `<img src="${avatarUrl}" alt="${displayName}" style="width: 20px; height: 20px; border-radius: 50%; object-fit: cover;" />`
        : `<span style="width: 8px; height: 8px; background: #10B981; border-radius: 50%;"></span>`;

      // Verify admin status dynamically via is_admin() RPC & exact user ID
      const TARGET_ADMIN_ID = "b03ab33b-8e56-4c26-a5d9-921a640fcfb2";
      const isAdminRPC = await SupabaseService.checkIsAdmin();
      const isTargetAdmin = user && user.id === TARGET_ADMIN_ID && isAdminRPC;
      const adminBadgeBtn = isTargetAdmin
        ? `<button class="btn btn-outline-red btn-sm" onclick="window.location.href='admin.html'" style="gap: 0.35rem; font-size: 0.82rem; padding: 0.5rem 0.85rem; background: rgba(204,0,30,0.15);">
             🛡️ Admin Dashboard
           </button>`
        : '';

      if (authBtnWrap) {
        authBtnWrap.innerHTML = `
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            ${adminBadgeBtn}
            <button class="btn btn-secondary btn-sm" onclick="AuthModal.openProfileModal()" style="gap: 0.5rem;">
              ${avatarIcon}
              <span>${displayName}</span>
            </button>
          </div>
        `;
      }

      if (mobileAuthWrap) {
        mobileAuthWrap.innerHTML = `
          <div style="display: flex; flex-direction: column; gap: 0.75rem; width: 100%; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
            ${isAdmin ? `<button class="btn btn-outline-red" style="width: 100%; justify-content: center; background: rgba(204,0,30,0.15);" onclick="document.getElementById('mobileDrawer').classList.remove('active'); window.location.href='admin.html';">🛡️ Admin Dashboard</button>` : ''}
            <button class="btn btn-secondary" style="width: 100%; justify-content: center;" onclick="document.getElementById('mobileDrawer').classList.remove('active'); AuthModal.openProfileModal();">
              ${avatarIcon} Account & My Orders
            </button>
            <button class="btn btn-outline-red" style="width: 100%; justify-content: center;" onclick="document.getElementById('mobileDrawer').classList.remove('active'); AuthModal.handleLogout();">
              Sign Out
            </button>
          </div>
        `;
      }
    } else {
      // LOGGED OUT STATE: Show both Sign In and Sign Up buttons
      if (authBtnWrap) {
        authBtnWrap.innerHTML = `
          <div style="display: flex; align-items: center; gap: 0.5rem;">
            <button class="btn btn-secondary btn-sm" onclick="AuthModal.openAuthModal('login')">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>
              Sign In
            </button>
            <button class="btn btn-outline-red btn-sm" onclick="AuthModal.openAuthModal('signup')">
              Sign Up
            </button>
          </div>
        `;
      }

      if (mobileAuthWrap) {
        mobileAuthWrap.innerHTML = `
          <div style="display: flex; gap: 0.75rem; width: 100%; margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--border-color);">
            <button class="btn btn-secondary" style="flex: 1; justify-content: center;" onclick="document.getElementById('mobileDrawer').classList.remove('active'); AuthModal.openAuthModal('login');">
              Sign In
            </button>
            <button class="btn btn-outline-red" style="flex: 1; justify-content: center;" onclick="document.getElementById('mobileDrawer').classList.remove('active'); AuthModal.openAuthModal('signup');">
              Sign Up
            </button>
          </div>
        `;
      }
    }
  },

  async handleGoogleLogin() {
    try {
      App.showToast("Redirecting to Google Sign-In...", "info");
      await SupabaseService.signInWithGoogle();
    } catch (err) {
      App.showToast(err.message || "Failed to sign in with Google", "warning");
    }
  },

  async handleLogin() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;
    const btn = document.getElementById('loginSubmitBtn');

    try {
      btn.innerText = "Signing In...";
      btn.disabled = true;
      await SupabaseService.signIn(email, password);
      App.showToast("Signed in successfully!", "success");
      this.closeAuthModal();
    } catch (err) {
      App.showToast(err.message || "Failed to sign in", "warning");
    } finally {
      btn.innerText = "Sign In to Account";
      btn.disabled = false;
    }
  },

  async handleSignup() {
    const fullName = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value;
    const btn = document.getElementById('signupSubmitBtn');

    try {
      btn.innerText = "Creating Account...";
      btn.disabled = true;
      const res = await SupabaseService.signUp(email, password, fullName);
      App.showToast("Account created successfully! Check your email if verification is enabled.", "success");
      this.closeAuthModal();
    } catch (err) {
      App.showToast(err.message || "Failed to create account", "warning");
    } finally {
      btn.innerText = "Create KN STORE Account";
      btn.disabled = false;
    }
  },

  async handleForgot() {
    const email = document.getElementById('forgotEmail').value.trim();
    const btn = document.getElementById('forgotSubmitBtn');

    try {
      btn.innerText = "Sending Link...";
      btn.disabled = true;
      await SupabaseService.resetPasswordForEmail(email);
      App.showToast("Password reset link sent to your email!", "success");
      this.switchTab('login');
    } catch (err) {
      App.showToast(err.message || "Failed to send reset link", "warning");
    } finally {
      btn.innerText = "Send Reset Link";
      btn.disabled = false;
    }
  },

  async handleUpdatePassword() {
    const newPassword = document.getElementById('newPasswordInput').value;

    try {
      await SupabaseService.updatePassword(newPassword);
      App.showToast("Password updated successfully!", "success");
      document.getElementById('resetPasswordModal').classList.remove('active');
    } catch (err) {
      App.showToast(err.message || "Failed to update password", "warning");
    }
  },

  async handleLogout() {
    try {
      await SupabaseService.signOut();
      App.showToast("Signed out successfully.", "info");
      this.closeProfileModal();
    } catch (err) {
      App.showToast(err.message, "warning");
    }
  },

  async loadUserOrders() {
    const container = document.getElementById('userOrdersList');
    if (!container) return;

    try {
      const orders = await SupabaseService.getUserOrders();
      if (!orders || orders.length === 0) {
        container.innerHTML = `
          <div style="text-align: center; color: var(--text-muted); padding: 1.5rem; background: rgba(0,0,0,0.3); border-radius: var(--radius-md);">
            No orders found yet. Place your first service order!
          </div>
        `;
        return;
      }

      container.innerHTML = orders.map(ord => {
        const pStatus = (ord.payment_status || 'pending').toLowerCase();
        const oStatus = (ord.order_status || ord.status || 'pending').toLowerCase();
        const priceVal = ord.total_amount ? Number(ord.total_amount).toFixed(2) : (ord.price ? Number(ord.price).toFixed(2) : '0.00');
        const createdDate = ord.created_at ? new Date(ord.created_at).toLocaleDateString() : '';

        const pBadgeClass = pStatus === 'paid' ? 'badge-payment-paid' : (pStatus === 'rejected' ? 'badge-payment-rejected' : 'badge-payment-pending');
        const oBadgeClass = oStatus === 'completed' ? 'badge-order-completed' : (oStatus === 'processing' ? 'badge-order-processing' : (oStatus === 'cancelled' ? 'badge-order-cancelled' : 'badge-order-pending'));

        return `
          <div style="background: rgba(0,0,0,0.4); border: 1px solid var(--border-color); padding: 0.9rem 1rem; border-radius: var(--radius-md); display: flex; flex-direction: column; gap: 0.5rem; margin-bottom: 0.75rem;">
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <code style="font-size: 0.78rem; color: var(--primary-red-bright);">${ord.id ? ord.id.substring(0,8) : 'N/A'}</code>
              <span style="font-size: 0.75rem; color: var(--text-muted);">${createdDate}</span>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <div>
                <div style="font-weight: 700; font-size: 0.95rem;">${ord.service_name}</div>
                <div style="font-size: 0.78rem; color: var(--text-muted);">${ord.package_label} • ${ord.target_handle}</div>
                <div style="font-size: 0.78rem; color: #10B981; margin-top: 0.2rem;">Method: Whish Money</div>
              </div>
              <div style="text-align: right; display: flex; flex-direction: column; gap: 0.3rem; align-items: flex-end;">
                <div style="font-weight: 800; font-size: 1.1rem; color: var(--text-white);">$${priceVal}</div>
                <span class="badge-status ${pBadgeClass}">Payment: ${pStatus.toUpperCase()}</span>
                <span class="badge-status ${oBadgeClass}">Order: ${oStatus.toUpperCase()}</span>
              </div>
            </div>
          </div>
        `;
      }).join('');
    } catch (err) {
      container.innerHTML = `<div style="color: var(--primary-red-bright); text-align: center;">Failed to load orders.</div>`;
    }
  }
};
