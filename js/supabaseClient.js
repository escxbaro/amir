/**
 * KN STORE - Supabase Client Initialization & Database Helper Services
 * Production ready for Cloudflare Pages & Custom Domains
 */

let supabaseClient = null;

const SupabaseService = {
  currentUser: null,
  currentSession: null,

  get client() {
    if (!supabaseClient) {
      this.init();
    }
    return supabaseClient;
  },

  init() {
    if (supabaseClient) return supabaseClient;

    if (typeof window === 'undefined') return null;

    if (typeof window.supabase === 'undefined') {
      console.warn('Supabase SDK JS library not loaded yet. Attempting lazy init...');
      return null;
    }

    const envConfig = window.ENV || (typeof ENV !== 'undefined' ? ENV : null);
    if (!envConfig || !envConfig.SUPABASE_URL || !envConfig.SUPABASE_ANON_KEY) {
      console.error('Supabase environment configuration missing (SUPABASE_URL / SUPABASE_ANON_KEY).');
      return null;
    }

    // Clean project URL (removing /rest/v1/ or trailing slashes if present)
    const cleanUrl = envConfig.SUPABASE_URL.replace(/\/rest\/v1\/?$/, '').replace(/\/$/, '');

    try {
      supabaseClient = window.supabase.createClient(cleanUrl, envConfig.SUPABASE_ANON_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true
        }
      });

      // Listen to session changes
      supabaseClient.auth.onAuthStateChange((event, session) => {
        this.currentSession = session;
        this.currentUser = session ? session.user : null;

        // Notify Auth UI
        if (typeof AuthModal !== 'undefined') {
          AuthModal.onAuthStateChanged(event, session);
        }

        // Check for password recovery hash event
        if (event === 'PASSWORD_RECOVERY') {
          if (typeof AuthModal !== 'undefined') {
            AuthModal.openPasswordReset();
          }
        }
      });
    } catch (err) {
      console.error("Failed to initialize Supabase client:", err);
      supabaseClient = null;
    }

    return supabaseClient;
  },

  async checkConnection() {
    const client = this.client;
    if (!client) {
      return { ok: false, message: "Supabase SDK script or environment credentials missing." };
    }
    try {
      const { error } = await client.from('orders').select('id', { count: 'exact', head: true });
      if (error) {
        return { ok: false, message: error.message };
      }
      return { ok: true, message: "Connected" };
    } catch (err) {
      return { ok: false, message: err.message || "Network request failed" };
    }
  },

  async getSession() {
    const client = this.client;
    if (!client) return null;
    const { data, error } = await client.auth.getSession();
    if (error) {
      console.warn("Get session error:", error.message);
      return null;
    }
    this.currentSession = data.session;
    this.currentUser = data.session ? data.session.user : null;
    return data.session;
  },

  async signUp(email, password, fullName = '') {
    const client = this.client;
    if (!client) throw new Error("Supabase client failed to initialize.");

    const redirectUrl = window.location.origin + window.location.pathname;

    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        emailRedirectTo: redirectUrl,
        data: {
          full_name: fullName
        }
      }
    });

    if (error) throw error;

    // Create user profile if user is returned
    if (data.user) {
      try {
        await this.upsertProfile({
          id: data.user.id,
          full_name: fullName,
          email: email,
          updated_at: new Date().toISOString()
        });
      } catch (err) {
        console.warn("Profile creation note:", err.message);
      }
    }

    return data;
  },

  async signIn(email, password) {
    const client = this.client;
    if (!client) throw new Error("Supabase client failed to initialize.");
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password
    });

    if (error) throw error;
    this.currentUser = data.user;
    this.currentSession = data.session;
    return data;
  },

  async signInWithGoogle() {
    const client = this.client;
    if (!client) throw new Error("Supabase client failed to initialize.");
    const redirectUrl = window.location.origin + window.location.pathname;
    const { data, error } = await client.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: redirectUrl
      }
    });

    if (error) throw error;
    return data;
  },

  async signOut() {
    const client = this.client;
    if (!client) return;
    const { error } = await client.auth.signOut();
    if (error) throw error;
    this.currentUser = null;
    this.currentSession = null;
  },

  async resetPasswordForEmail(email) {
    const client = this.client;
    if (!client) throw new Error("Supabase client failed to initialize.");
    const redirectUrl = window.location.origin + window.location.pathname;
    const { data, error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: redirectUrl
    });
    if (error) throw error;
    return data;
  },

  async updatePassword(newPassword) {
    const client = this.client;
    if (!client) throw new Error("Supabase client failed to initialize.");
    const { data, error } = await client.auth.updateUser({
      password: newPassword
    });
    if (error) throw error;
    return data;
  },

  async checkIsAdmin() {
    const client = this.client;
    if (!client || !this.currentUser) return false;
    try {
      const { data, error } = await client.rpc('is_admin');
      if (error) {
        console.warn("RPC is_admin check note:", error.message);
        return false;
      }
      return data === true;
    } catch (err) {
      console.warn("is_admin error:", err);
      return false;
    }
  },

  async saveOrder(orderData) {
    const client = this.client;
    if (!client) throw new Error("Supabase client failed to initialize.");

    const payload = {
      user_id: this.currentUser ? this.currentUser.id : null,
      service_id: orderData.serviceId,
      service_name: orderData.serviceName,
      platform: orderData.platform,
      package_label: orderData.packageLabel,
      price: orderData.price,
      total_amount: orderData.price,
      target_handle: orderData.targetHandle,
      payment_status: 'pending',
      order_status: 'pending',
      status: 'pending',
      created_at: new Date().toISOString()
    };

    const { data, error } = await client
      .from('orders')
      .insert([payload])
      .select();

    if (error) {
      console.warn("Supabase Order save note:", error.message);
      return null;
    }
    return data && data[0] ? data[0] : null;
  },

  async getUserOrders() {
    const client = this.client;
    if (!client || !this.currentUser) return [];

    const { data, error } = await client
      .from('orders')
      .select('*')
      .eq('user_id', this.currentUser.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.warn("Fetch orders note:", error.message);
      return [];
    }
    return data || [];
  },

  async getAdminOrders() {
    const client = this.client;
    if (!client) return [];
    const { data, error } = await client
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn("Fetch admin orders error:", error.message);
      return [];
    }
    return data || [];
  },

  async updateOrderStatus(orderId, updateFields) {
    const client = this.client;
    if (!client) throw new Error("Supabase client failed to initialize.");
    const { data, error } = await client
      .from('orders')
      .update(updateFields)
      .eq('id', orderId)
      .select();

    if (error) throw error;
    return data;
  },

  async getAdminCustomers() {
    const client = this.client;
    if (!client) return [];
    
    // Fetch profiles
    const { data: profiles, error: pErr } = await client
      .from('profiles')
      .select('*');

    if (pErr) {
      console.warn("Fetch profiles note:", pErr.message);
    }

    // Fetch all orders
    const orders = await this.getAdminOrders();

    const customerMap = {};

    // Group profiles
    (profiles || []).forEach(p => {
      customerMap[p.id] = {
        id: p.id,
        name: p.full_name || 'Customer',
        email: p.email || 'N/A',
        createdAt: p.updated_at || new Date().toISOString(),
        orderCount: 0,
        totalSpent: 0,
        orders: []
      };
    });

    // Aggregate from orders
    orders.forEach(ord => {
      if (ord.user_id && customerMap[ord.user_id]) {
        customerMap[ord.user_id].orderCount += 1;
        customerMap[ord.user_id].totalSpent += Number(ord.price || 0);
        customerMap[ord.user_id].orders.push(ord);
      } else {
        const guestKey = ord.user_id || ord.target_handle || 'Guest';
        if (!customerMap[guestKey]) {
          customerMap[guestKey] = {
            id: guestKey,
            name: ord.target_handle || 'Guest Customer',
            email: 'N/A',
            createdAt: ord.created_at,
            orderCount: 0,
            totalSpent: 0,
            orders: []
          };
        }
        customerMap[guestKey].orderCount += 1;
        customerMap[guestKey].totalSpent += Number(ord.price || 0);
        customerMap[guestKey].orders.push(ord);
      }
    });

    return Object.values(customerMap);
  },

  async upsertProfile(profile) {
    const client = this.client;
    if (!client) return;
    const { data, error } = await client
      .from('profiles')
      .upsert(profile, { onConflict: 'id' });

    if (error) {
      console.warn("Upsert profile note:", error.message);
    }
    return data;
  }
};

// Auto-initialize if SDK is loaded
if (typeof window !== 'undefined' && typeof window.supabase !== 'undefined') {
  SupabaseService.init();
}
