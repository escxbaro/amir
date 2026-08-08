/**
 * KN STORE - Centralized Website Configuration & Data Model
 * Easily update services, prices, WhatsApp number, FAQs, and text content here.
 */

const SITE_CONFIG = {
  brand: {
    name: "KN STORE",
    tagline: "Premium Digital Services & SMM Provider",
    whatsappNumber: "+96171469839",
    whatsappFormatted: "+961 71 469 839",
    telegramUrl: "https://t.me/knstore_official",
    instagramUrl: "https://instagram.com/knstore_official",
    supportEmail: "support@knstore.com",
    workingHours: "24/7 Continuous Support",
    disclaimer: "KN STORE is an independent provider of digital services and SMM products. We are not officially affiliated with, endorsed by, or associated with Instagram, TikTok, YouTube, Netflix, Spotify, or any other platforms mentioned."
  },

  categories: [
    {
      id: "instagram",
      name: "Instagram",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`,
      description: "Followers, Likes, Views & Engagement",
      count: "12+ Services"
    },
    {
      id: "tiktok",
      name: "TikTok",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path></svg>`,
      description: "Followers, Likes, Views & Live Streams",
      count: "10+ Services"
    },
    {
      id: "youtube",
      name: "YouTube",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>`,
      description: "Subscribers, High Retention Views & Watch Time",
      count: "8+ Services"
    },
    {
      id: "subscriptions",
      name: "Streaming Subscriptions",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>`,
      description: "Netflix, Spotify, Premium Streaming",
      count: "15+ Accounts"
    },
    {
      id: "digital-tools",
      name: "Digital Products",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>`,
      description: "Canva Pro, Software Keys & Design Licenses",
      count: "6+ Products"
    },
    {
      id: "other",
      name: "Other Services",
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>`,
      description: "Custom SMM Packages & Dedicated Orders",
      count: "Tailored"
    }
  ],

  services: [
    {
      id: "ig-followers",
      name: "Instagram Followers",
      category: "instagram",
      badge: "Popular",
      platform: "Instagram",
      startingPrice: 3.99,
      unit: "1,000 Followers",
      deliveryInfo: "⚡ Instant Start (0 - 30 Mins)",
      description: "High quality Instagram followers to boost your profile authority & visibility.",
      features: ["Non-Drop Guarantee", "No Password Required", "24/7 Live Support", "Safe & Natural Speed"],
      packages: [
        { label: "1,000 Followers", price: 3.99, popular: false },
        { label: "2,500 Followers", price: 8.99, popular: true },
        { label: "5,000 Followers", price: 16.99, popular: false },
        { label: "10,000 Followers", price: 31.99, popular: false }
      ]
    },
    {
      id: "tt-followers",
      name: "TikTok Followers",
      category: "tiktok",
      badge: "Hot",
      platform: "TikTok",
      startingPrice: 4.99,
      unit: "1,000 Followers",
      deliveryInfo: "⚡ Instant Start (0 - 15 Mins)",
      description: "Accelerate your TikTok growth and unlock live streaming requirements instantly.",
      features: ["Real Active Profiles", "No Password Needed", "Boosts Algorithm Reach", "100% Safe Delivery"],
      packages: [
        { label: "1,000 Followers", price: 4.99, popular: false },
        { label: "2,500 Followers", price: 10.99, popular: true },
        { label: "5,000 Followers", price: 19.99, popular: false },
        { label: "10,000 Followers", price: 36.99, popular: false }
      ]
    },
    {
      id: "ig-likes",
      name: "Instagram Likes",
      category: "instagram",
      badge: "Best Seller",
      platform: "Instagram",
      startingPrice: 1.99,
      unit: "1,000 Likes",
      deliveryInfo: "⚡ Instant Delivery (5 - 15 Mins)",
      description: "Instant post and reel likes to boost engagement and land on the Explore page.",
      features: ["Instant Speed", "Multiple Post Split Available", "High Quality Likes", "No Login Required"],
      packages: [
        { label: "1,000 Likes", price: 1.99, popular: false },
        { label: "2,500 Likes", price: 4.49, popular: true },
        { label: "5,000 Likes", price: 8.49, popular: false },
        { label: "10,000 Likes", price: 15.99, popular: false }
      ]
    },
    {
      id: "tt-views",
      name: "TikTok Views",
      category: "tiktok",
      badge: "Ultra Fast",
      platform: "TikTok",
      startingPrice: 1.49,
      unit: "10,000 Views",
      deliveryInfo: "⚡ Ultra Fast (0 - 10 Mins)",
      description: "Massive video views boost for TikTok viral momentum and algorithm triggers.",
      features: ["Massive Volume", "Instant Start", "Improves Video Ranking", "Safe Account Delivery"],
      packages: [
        { label: "10,000 Views", price: 1.49, popular: false },
        { label: "25,000 Views", price: 3.29, popular: true },
        { label: "50,000 Views", price: 5.99, popular: false },
        { label: "100,000 Views", price: 10.99, popular: false }
      ]
    },
    {
      id: "yt-views",
      name: "YouTube Views",
      category: "youtube",
      badge: "High Retention",
      platform: "YouTube",
      startingPrice: 2.99,
      unit: "1,000 Views",
      deliveryInfo: "⏱️ Organic Pace (1 - 6 Hours)",
      description: "High-retention video views to help monetization and ranking on YouTube Search.",
      features: ["High Watch Time", "Monetization Safe", "Worldwide Real Traffic", "Refill Protection"],
      packages: [
        { label: "1,000 Views", price: 2.99, popular: false },
        { label: "2,500 Views", price: 6.99, popular: true },
        { label: "5,000 Views", price: 12.99, popular: false },
        { label: "10,000 Views", price: 23.99, popular: false }
      ]
    },
    {
      id: "netflix-sub",
      name: "Netflix Premium",
      category: "subscriptions",
      badge: "4K Ultra HD",
      platform: "Netflix",
      startingPrice: 4.99,
      unit: "1 Month Account",
      deliveryInfo: "⚡ Fast Delivery (Within 1 Hour)",
      description: "Enjoy 4K Ultra HD Netflix streaming with private profile and PIN protection.",
      features: ["4K UHD & HDR", "Private Profile + PIN", "Full Warranty Included", "Renewable Option"],
      packages: [
        { label: "1 Month", price: 4.99, popular: false },
        { label: "3 Months", price: 12.99, popular: true },
        { label: "6 Months", price: 23.99, popular: false },
        { label: "12 Months", price: 42.99, popular: false }
      ]
    },
    {
      id: "spotify-sub",
      name: "Spotify Premium",
      category: "subscriptions",
      badge: "Ad-Free",
      platform: "Spotify",
      startingPrice: 2.99,
      unit: "1 Month Plan",
      deliveryInfo: "⚡ Instant Account / Upgrade",
      description: "Listen to ad-free music offline with unlimited skips on your existing or new account.",
      features: ["Offline Downloads", "High Quality Audio", "Ad-Free Streaming", "Individual / Upgrade"],
      packages: [
        { label: "1 Month", price: 2.99, popular: false },
        { label: "3 Months", price: 7.99, popular: true },
        { label: "6 Months", price: 14.99, popular: false },
        { label: "12 Months", price: 26.99, popular: false }
      ]
    },
    {
      id: "yt-premium",
      name: "YouTube Premium",
      category: "subscriptions",
      badge: "Includes Music",
      platform: "YouTube",
      startingPrice: 3.99,
      unit: "1 Month Plan",
      deliveryInfo: "⚡ Instant Invite / Upgrade",
      description: "Ad-free YouTube videos, background playback, offline downloads & YouTube Music.",
      features: ["Zero Advertisements", "Background Playback", "Includes YT Music", "Safe Family Upgrade"],
      packages: [
        { label: "1 Month", price: 3.99, popular: false },
        { label: "3 Months", price: 9.99, popular: true },
        { label: "6 Months", price: 18.99, popular: false },
        { label: "12 Months", price: 32.99, popular: false }
      ]
    },
    {
      id: "canva-pro",
      name: "Canva Pro",
      category: "digital-tools",
      badge: "Designer Must",
      platform: "Canva",
      startingPrice: 2.99,
      unit: "1 Month Invite",
      deliveryInfo: "⚡ Instant Email Invite",
      description: "Unlock all premium Canva templates, brand kits, background remover, and stock assets.",
      features: ["All Premium Assets", "1-Click AI Background Remover", "Brand Kit Access", "Personal Account Invite"],
      packages: [
        { label: "1 Month", price: 2.99, popular: false },
        { label: "6 Months", price: 12.99, popular: false },
        { label: "1 Year", price: 19.99, popular: true },
        { label: "Lifetime", price: 29.99, popular: false }
      ]
    },
    {
      id: "prime-video",
      name: "Prime Video",
      category: "subscriptions",
      badge: "HD Streaming",
      platform: "Prime Video",
      startingPrice: 3.49,
      unit: "1 Month Profile",
      deliveryInfo: "⚡ Fast Delivery",
      description: "Watch Amazon Originals, movies, and TV shows in crisp HD resolution.",
      features: ["Full Original Shows", "Multi-Language Audio", "Private Profile", "Instant Replacement Warranty"],
      packages: [
        { label: "1 Month", price: 3.49, popular: false },
        { label: "3 Months", price: 8.99, popular: true },
        { label: "6 Months", price: 16.99, popular: false },
        { label: "12 Months", price: 29.99, popular: false }
      ]
    },
    {
      id: "disney-plus",
      name: "Disney+",
      category: "subscriptions",
      badge: "Marvel & Star Wars",
      platform: "Disney+",
      startingPrice: 3.99,
      unit: "1 Month Access",
      deliveryInfo: "⚡ Instant Profile Setup",
      description: "Stream Disney, Pixar, Marvel, Star Wars, and National Geographic content.",
      features: ["Full Library Access", "4K HDR Streaming", "PIN Protected Profile", "Full Warranty"],
      packages: [
        { label: "1 Month", price: 3.99, popular: false },
        { label: "3 Months", price: 9.99, popular: true },
        { label: "6 Months", price: 18.99, popular: false },
        { label: "12 Months", price: 33.99, popular: false }
      ]
    },
    {
      id: "tt-live-services",
      name: "TikTok Live Services",
      category: "tiktok",
      badge: "Stream Boost",
      platform: "TikTok",
      startingPrice: 5.99,
      unit: "100 Live Viewers (1 Hr)",
      deliveryInfo: "⚡ Instant Live Connection",
      description: "Boost live stream viewer count & chat activity for higher TikTok FYP recommendation.",
      features: ["Stable Concurrent Viewers", "Instant Connection", "Custom Stream Duration", "Boosts Ranking"],
      packages: [
        { label: "100 Viewers (1 Hr)", price: 5.99, popular: false },
        { label: "500 Viewers (1 Hr)", price: 18.99, popular: true },
        { label: "1,000 Viewers (1 Hr)", price: 32.99, popular: false }
      ]
    },
    {
      id: "yt-subscribers",
      name: "YouTube Subscribers",
      category: "youtube",
      badge: "Channel Growth",
      platform: "YouTube",
      startingPrice: 8.99,
      unit: "500 Subscribers",
      deliveryInfo: "⏱️ Safe Drip-Feed Pace",
      description: "Build channel authority and reach monetization milestones safely.",
      features: ["Natural Drip-Feed", "No Password Required", "Channel Safe", "30-Day Refill Guarantee"],
      packages: [
        { label: "250 Subscribers", price: 4.99, popular: false },
        { label: "500 Subscribers", price: 8.99, popular: true },
        { label: "1,000 Subscribers", price: 16.99, popular: false }
      ]
    },
    {
      id: "custom-smm",
      name: "Custom Service Order",
      category: "other",
      badge: "Specialized",
      platform: "Custom",
      startingPrice: 9.99,
      unit: "Custom Order",
      deliveryInfo: "⚡ Priority Agent Handling",
      description: "Need a custom SMM package, combined social growth, or custom digital tools?",
      features: ["Tailored Package Sizes", "Dedicated Support Manager", "Volume Discounts", "Flexible Payment"],
      packages: [
        { label: "Starter Custom Package", price: 9.99, popular: false },
        { label: "Pro Combo Package", price: 24.99, popular: true },
        { label: "VIP Business Growth", price: 49.99, popular: false }
      ]
    }
  ],

  howItWorks: [
    {
      step: "01",
      title: "Choose Your Service",
      description: "Browse our catalogue of premium social media services and digital subscriptions. Select the package that fits your goals."
    },
    {
      step: "02",
      title: "Place Your Order",
      description: "Provide your account handle or email address. Review your package details and total price with complete transparency."
    },
    {
      step: "03",
      title: "Receive Your Service",
      description: "Our automated system and support team process your request swiftly with live order confirmation via WhatsApp."
    }
  ],

  advantages: [
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
      title: "Competitive Prices",
      description: "Direct wholesale rates on all digital products and SMM growth packages."
    },
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`,
      title: "Fast Delivery",
      description: "Most orders initiate instantly within minutes of confirmation."
    },
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>`,
      title: "Secure Ordering",
      description: "We never ask for account passwords or private credentials."
    },
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>`,
      title: "24/7 Support",
      description: "Our dedicated WhatsApp and Telegram team is active around the clock."
    },
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`,
      title: "Easy Ordering Process",
      description: "Simplified 3-step order flow designed for maximum speed and comfort."
    },
    {
      icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"></rect><line x1="8" y1="21" x2="16" y2="21"></line><line x1="12" y1="17" x2="12" y2="21"></line></svg>`,
      title: "Wide Range of Services",
      description: "All major social platforms and premium digital subscriptions in one location."
    }
  ],

  stats: [
    { value: 500, suffix: "+", label: "Orders Completed" },
    { value: 100, suffix: "+", label: "Digital Services" },
    { value: 24, suffix: "/7", label: "Customer Support" },
    { value: 15, suffix: "m", label: "Avg. Delivery Speed" }
  ],

  testimonials: [
    {
      name: "Alex R.",
      role: "Content Creator",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      service: "Instagram Followers & Likes",
      comment: "KN STORE delivered my Instagram order faster than expected. The quality is outstanding and support on WhatsApp answered my question in under 2 minutes!"
    },
    {
      name: "Marcus T.",
      role: "Digital Marketer",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      service: "Netflix & Canva Pro",
      comment: "Super seamless experience buying streaming and Canva subscriptions. Saved money and both accounts were activated smoothly. Will order again!"
    },
    {
      name: "Sarah L.",
      role: "TikTok Streamer",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      rating: 5,
      service: "TikTok Followers & Live Views",
      comment: "Needed followers to go live on TikTok for my online store. KN STORE made it effortless and completely secure without asking for password."
    }
  ],

  faqs: [
    {
      q: "How do I place an order on KN STORE?",
      a: "Simply browse our services, click 'Order Now' on your desired package, select your package size, enter your target link or username/email, and click 'Order via WhatsApp'. You will be connected directly with our team to complete your order instantly."
    },
    {
      q: "How long does service delivery take?",
      a: "Most SMM services (likes, followers, views) start within 5 to 30 minutes. Digital subscription account activations are typically delivered within 15 minutes to 1 hour after payment confirmation."
    },
    {
      q: "What payment methods are available?",
      a: "We support multiple fast and secure payment options, including major credit/debit cards, cryptocurrency (USDT/BTC), electronic wallets, and local bank transfers. Full details are provided during WhatsApp checkout."
    },
    {
      q: "Can I contact customer support before ordering?",
      a: "Yes! Our team is available 24/7 on WhatsApp and Telegram. Feel free to message us with any questions about custom packages, bulk pricing, or recommendations."
    },
    {
      q: "Are digital subscriptions renewable?",
      a: "Yes, subscription plans can easily be renewed before or upon expiration. You can keep your profile and saved preferences intact."
    },
    {
      q: "What information do I need to provide?",
      a: "For social media services, we only need your public username or video link. We NEVER ask for passwords. For digital subscriptions, we only need an email address for invite delivery or profile assignment."
    }
  ],

  legal: {
    privacy: `
      <h3>Privacy Policy</h3>
      <p>At KN STORE, accessible from our official website, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by KN STORE and how we use it.</p>
      <h4>Information We Collect</h4>
      <p>We only collect minimal required information (such as public social media handles, video URLs, or email addresses) necessary to fulfill your digital service orders.</p>
      <h4>Data Protection & Confidentiality</h4>
      <p>KN STORE never requests account passwords, PINs, or private login credentials for social media services. All transaction discussions conducted via WhatsApp or Telegram are strictly confidential and encrypted.</p>
      <h4>Third-Party Services</h4>
      <p>KN STORE operates independently and is not affiliated with Instagram, TikTok, YouTube, Netflix, Spotify, or other third-party platforms.</p>
    `,
    terms: `
      <h3>Terms of Service</h3>
      <p>By accessing or purchasing services from KN STORE, you agree to comply with and be bound by the following terms and conditions.</p>
      <h4>Service Usage</h4>
      <p>Services provided by KN STORE are intended for promotional and entertainment purposes. You agree to use services responsibly and in compliance with local regulations.</p>
      <h4>Order Execution</h4>
      <p>Orders commence upon order confirmation. Estimated delivery times are approximations based on average platform speeds.</p>
      <h4>Account Safety</h4>
      <p>We employ safe, gradual delivery methods. However, users remain responsible for maintaining public profile visibility during active order execution.</p>
    `,
    refund: `
      <h3>Refund & Replacement Policy</h3>
      <p>We strive to ensure complete satisfaction with every purchase at KN STORE.</p>
      <h4>Full Refund Guarantee</h4>
      <p>If we are unable to fulfill your order or deliver the agreed service within the specified timeframe, you are eligible for a 100% full refund.</p>
      <h4>Replacement Protection</h4>
      <p>For digital subscriptions and guaranteed SMM packages, we offer free replacement or refill support during the designated warranty period.</p>
      <h4>How to Request a Refund</h4>
      <p>Contact our 24/7 WhatsApp support team with your order reference and details for swift assistance.</p>
    `
  }
};
