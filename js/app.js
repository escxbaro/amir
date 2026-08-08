/**
 * KN STORE - Main Application UI Controller
 */

const App = {
  activeCategoryFilter: 'all',
  searchQuery: '',

  init() {
    this.renderBrandInfo();
    this.renderCategories();
    this.renderServices();
    this.renderHowItWorks();
    this.renderAdvantages();
    this.renderStats();
    this.renderTestimonials();
    this.renderFAQs();
    this.renderFooter();
    this.bindGlobalEvents();

    // Initialize Supabase & Auth
    if (typeof SupabaseService !== 'undefined') SupabaseService.init();
    if (typeof AuthModal !== 'undefined') AuthModal.init();

    // Initialize Order Modal
    OrderModal.init();

    // Trigger Counter Animations on scroll
    this.setupCounterObserver();
  },

  renderBrandInfo() {
    document.title = `${SITE_CONFIG.brand.name} | ${SITE_CONFIG.brand.tagline}`;

    const heroSubtitle = document.getElementById('heroSubtitleText');
    if (heroSubtitle) {
      heroSubtitle.innerText = "Grow your social presence and access premium digital services at competitive prices — all in one place.";
    }

    const waLinks = document.querySelectorAll('.wa-direct-link');
    const cleanNumber = SITE_CONFIG.brand.whatsappNumber.replace(/[^0-9]/g, '');
    waLinks.forEach(link => {
      link.href = `https://wa.me/${cleanNumber}?text=${encodeURIComponent("Hello KN STORE! I need help choosing a digital service.")}`;
    });
  },

  renderCategories() {
    const grid = document.getElementById('categoriesGrid');
    if (!grid) return;

    grid.innerHTML = SITE_CONFIG.categories.map(cat => `
      <div class="category-card" onclick="App.filterByCategory('${cat.id}')">
        <div class="category-header">
          <div class="category-icon">${cat.icon}</div>
          <span class="category-count">${cat.count}</span>
        </div>
        <h3 class="category-title">${cat.name}</h3>
        <p class="category-desc">${cat.description}</p>
      </div>
    `).join('');
  },

  renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    let filtered = SITE_CONFIG.services;

    // Filter by Category
    if (this.activeCategoryFilter !== 'all') {
      filtered = filtered.filter(s => s.category === this.activeCategoryFilter);
    }

    // Filter by Search Query
    if (this.searchQuery.trim() !== '') {
      const q = this.searchQuery.toLowerCase();
      filtered = filtered.filter(s => 
        s.name.toLowerCase().includes(q) || 
        s.platform.toLowerCase().includes(q) || 
        s.description.toLowerCase().includes(q)
      );
    }

    if (filtered.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 4rem 1rem; background: var(--bg-card); border-radius: var(--radius-lg);">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="color: var(--text-muted); margin-bottom: 1rem;"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
          <h3>No services found</h3>
          <p style="color: var(--text-muted);">Try adjusting your search or category filter.</p>
        </div>
      `;
      return;
    }

    grid.innerHTML = filtered.map(service => `
      <div class="service-card">
        <div class="service-card-top">
          <div class="service-meta">
            <span class="platform-badge">
              <span class="status-dot"></span> ${service.platform}
            </span>
            ${service.badge ? `<span class="service-badge">${service.badge}</span>` : ''}
          </div>
          <h3 class="service-name">${service.name}</h3>
          <p class="service-desc">${service.description}</p>
          
          <div class="service-price-block">
            <div>
              <span class="price-lbl">Starting Price</span>
              <div class="price-val">$${service.startingPrice.toFixed(2)} <span>/ ${service.unit}</span></div>
            </div>
          </div>

          <div class="delivery-info">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
            ${service.deliveryInfo}
          </div>

          <ul class="service-features">
            ${service.features.map(feat => `
              <li class="service-feature-item">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
                ${feat}
              </li>
            `).join('')}
          </ul>
        </div>

        <button class="btn btn-primary btn-sm" style="width: 100%;" onclick="OrderModal.open('${service.id}')">
          Order Now
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </button>
      </div>
    `).join('');
  },

  filterByCategory(catId) {
    this.activeCategoryFilter = catId;

    // Update Tab UI
    const tabs = document.querySelectorAll('.filter-tab');
    tabs.forEach(tab => {
      if (tab.dataset.category === catId) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    this.renderServices();

    // Scroll smoothly to popular services section if clicked from categories card
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  },

  handleSearch(e) {
    this.searchQuery = e.target.value;
    this.renderServices();
  },

  renderHowItWorks() {
    const grid = document.getElementById('howItWorksGrid');
    if (!grid) return;

    grid.innerHTML = SITE_CONFIG.howItWorks.map(step => `
      <div class="step-card">
        <span class="step-number">${step.step}</span>
        <div class="step-icon-wrap">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </div>
        <h3 class="step-title">${step.title}</h3>
        <p class="step-desc">${step.description}</p>
      </div>
    `).join('');
  },

  renderAdvantages() {
    const grid = document.getElementById('advantagesGrid');
    if (!grid) return;

    grid.innerHTML = SITE_CONFIG.advantages.map(adv => `
      <div class="advantage-card">
        <div class="advantage-icon">${adv.icon}</div>
        <div class="advantage-content">
          <h3>${adv.title}</h3>
          <p>${adv.description}</p>
        </div>
      </div>
    `).join('');
  },

  renderStats() {
    const grid = document.getElementById('statsGrid');
    if (!grid) return;

    grid.innerHTML = SITE_CONFIG.stats.map((stat, idx) => `
      <div class="stat-item">
        <div class="stat-number">
          <span class="counter" data-target="${stat.value}">0</span>
          <span class="suffix">${stat.suffix}</span>
        </div>
        <div class="stat-label">${stat.label}</div>
      </div>
    `).join('');
  },

  renderTestimonials() {
    const grid = document.getElementById('testimonialsGrid');
    if (!grid) return;

    grid.innerHTML = SITE_CONFIG.testimonials.map(t => `
      <div class="testimonial-card">
        <div>
          <div class="testimonial-stars">
            ${'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>'.repeat(t.rating)}
          </div>
          <p class="testimonial-text">"${t.comment}"</p>
        </div>
        <div class="testimonial-author">
          <img src="${t.avatar}" alt="${t.name}" class="author-avatar" />
          <div class="author-info">
            <h4>${t.name}</h4>
            <p>${t.role} • <span style="color: #10B981;">✓ Verified Order</span> (${t.service})</p>
          </div>
        </div>
      </div>
    `).join('');
  },

  renderFAQs() {
    const container = document.getElementById('faqContainer');
    if (!container) return;

    container.innerHTML = SITE_CONFIG.faqs.map((faq, idx) => `
      <div class="faq-item ${idx === 0 ? 'active' : ''}">
        <button class="faq-question" onclick="App.toggleFAQ(this)">
          <span>${faq.q}</span>
          <svg class="faq-icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"></polyline></svg>
        </button>
        <div class="faq-answer">
          <p>${faq.a}</p>
        </div>
      </div>
    `).join('');
  },

  toggleFAQ(btn) {
    const item = btn.closest('.faq-item');
    const isActive = item.classList.contains('active');

    // Close all items
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));

    // Toggle target item
    if (!isActive) {
      item.classList.add('active');
    }
  },

  renderFooter() {
    const yearEl = document.getElementById('footerYear');
    if (yearEl) yearEl.innerText = new Date().getFullYear();
  },

  bindGlobalEvents() {
    // Mobile Drawer Toggle
    const toggle = document.getElementById('mobileToggle');
    const drawer = document.getElementById('mobileDrawer');

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        drawer.classList.toggle('active');
      });

      // Close drawer on nav link click
      drawer.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => drawer.classList.remove('active'));
      });
    }

    // Contact Form Handler
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        App.showToast("Message sent! Our support team will get back to you shortly.", "success");
        contactForm.reset();
      });
    }
  },

  setupCounterObserver() {
    const counters = document.querySelectorAll('.counter');
    let animated = false;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            let count = 0;
            const increment = Math.ceil(target / 40);
            const timer = setInterval(() => {
              count += increment;
              if (count >= target) {
                counter.innerText = target;
                clearInterval(timer);
              } else {
                counter.innerText = count;
              }
            }, 30);
          });
        }
      });
    }, { threshold: 0.5 });

    const statsSection = document.getElementById('statistics');
    if (statsSection) {
      observer.observe(statsSection);
    }
  },

  showToast(message, type = "info") {
    let container = document.getElementById('toastContainer');
    if (!container) {
      container = document.createElement('div');
      container.id = 'toastContainer';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
      <span>${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 4000);
  },

  openLegalModal(policyKey) {
    const titleMap = {
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      refund: "Refund Policy"
    };

    const content = SITE_CONFIG.legal[policyKey] || "<p>Policy content unavailable.</p>";

    // Use OrderModal or a lightweight dynamic modal dialog
    const modalHTML = `
      <div class="modal-overlay active" id="legalModal">
        <div class="modal-card" style="max-width: 680px;">
          <button class="modal-close" onclick="document.getElementById('legalModal').remove();">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
          <div style="padding: 1rem 0;">
            ${content}
          </div>
          <button class="btn btn-secondary btn-sm" style="margin-top: 1.5rem; width: 100%;" onclick="document.getElementById('legalModal').remove();">
            Close Policy
          </button>
        </div>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', modalHTML);
  }
};

// Initialize App when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
