// Official Service Rate Cards & Consolidated Packages for LYF ADS

// 1. Consolidated Retainer Packages (All-in-One Build + Create + Grow)
export const packagesData = [
  {
    id: 'starter',
    name: 'Starter Growth',
    badge: 'For Emerging Brands',
    price: '₹35,000',
    billing: '/ month',
    startingLabel: 'Starting from',
    description: 'Ideal for local Bengaluru businesses and emerging brands ready to establish a professional digital presence and start generating qualified inquiries.',
    popular: false,
    highlight: 'Quick 14-day turnaround with core creative & ad setup.',
    deliverables: {
      build: [
        'High-converting 1-page landing page or website speed optimization',
        'Mobile-first responsive design & Google Tag Manager setup',
        'WhatsApp direct inquiry integration & lead capture form'
      ],
      create: [
        '8 custom on-brand static social graphics / carousels per month',
        '2 edited short-form Reels (from client footage or stock blend)',
        'Copywriting for all ad captions and headlines'
      ],
      grow: [
        '1 primary ad channel management (Meta Ads OR Google Ads)',
        'Audience targeting research and campaign structure setup',
        'Bi-weekly performance reporting & budget optimization'
      ]
    },
    cta: 'Get Started with Starter',
    turnaround: '14 Days to First Campaign Launch'
  },
  {
    id: 'growth',
    name: 'Unified Growth Partner',
    badge: 'Most Popular for D2C & SMBs',
    price: '₹75,000',
    billing: '/ month',
    startingLabel: 'Starting from',
    description: 'Our signature all-in-one sprint. We unite web development, monthly original video shoots in Bengaluru, influencer coordination, and multi-channel paid ads under one roof.',
    popular: true,
    highlight: 'Eliminates 3 separate agency invoices with synchronized weekly execution.',
    deliverables: [
      {
        pillar: 'Build (Tech)',
        items: [
          'Full 5-page custom website or high-converting Shopify store',
          'Sub-1.2s Core Web Vitals performance optimization',
          'Complete CRM & server-side Conversions API (CAPI) tracking'
        ]
      },
      {
        pillar: 'Create (Content & Video)',
        items: [
          '1 Dedicated half-day video shoot in Bengaluru per month',
          '6 High-converting UGC / Reel video ads (scripted, shot & edited)',
          '16 Static & carousel ad creatives with continuous A/B hook testing'
        ]
      },
      {
        pillar: 'Grow (Performance Marketing & Influencers)',
        items: [
          'Dual-channel management: Meta Ads (FB/IG) + Google Ads / PMax',
          'Influencer outreach & micro-creator collaboration coordination',
          'Weekly creative fatigue audits and budget scaling',
          'Live Looker Studio analytics dashboard & dedicated WhatsApp channel'
        ]
      }
    ],
    cta: 'Scale with Growth Partner',
    turnaround: 'Continuous 30-Day Growth Sprints'
  },
  {
    id: 'full-stack',
    name: 'Full-Stack Brand Partner',
    badge: 'Enterprise & Scale-Ups',
    price: '₹1,45,000',
    billing: '/ month',
    startingLabel: 'Starting from',
    description: 'Your complete outsourced digital department. A dedicated squad of full-stack developers, cinema crew, 3D artists, influencer campaign managers, and senior media buyers.',
    popular: false,
    highlight: 'Dedicated team allocation with zero project-level caps.',
    deliverables: [
      {
        pillar: 'Build (Tech)',
        items: [
          'Custom React / Next.js web application or headless e-commerce store',
          'Continuous CRO heatmapping, A/B split testing & weekly code updates',
          'Custom API integrations (ERP, inventory, automated billing)'
        ]
      },
      {
        pillar: 'Create (Content, Video & Branding)',
        items: [
          'Full-day cinema shoot with Sony FX3, cinema lights, and actors',
          '12 High-production video ads, founder stories & lifestyle reels',
          'Photorealistic 3D product renders or CGI stunt video',
          'Complete graphic design coverage for branding, packaging & decks'
        ]
      },
      {
        pillar: 'Grow (Performance, SEO & Influencer Marketing)',
        items: [
          'Full-funnel Meta, Google Ads, YouTube & LinkedIn Ads management',
          'End-to-end Influencer Marketing campaign execution & whitelisting',
          'Comprehensive technical SEO & monthly topical authority content',
          'Dedicated Senior Strategist, weekly syncs & 2-hour SLA support'
        ]
      }
    ],
    cta: 'Claim Full-Stack Partner',
    turnaround: 'VIP Dedicated Squad Allocation'
  }
];

// 2. Official Individual Service Rate Cards from LYF ADS Pricing Sheets
export const serviceRateCards = {
  tech: {
    id: 'tech',
    title: 'Tech & Web Development',
    subtitle: 'Service Tiers, Scope of Deliverables & Budget Breakdown',
    iconName: 'Code2',
    tiers: [
      {
        name: 'Basic',
        badge: 'Landing & Starter Web',
        price: '₹30,000',
        billing: 'One-Time Project',
        description: 'For businesses needing a clean, rapid-launch responsive digital presence.',
        popular: false,
        deliverables: [
          '1–5 page responsive website or landing page',
          'Clean UI, UX design',
          'Contact form & basic social media integration',
          '2 rounds of revision',
          '15 days bug fix warranty'
        ],
        cta: 'Choose Tech Basic'
      },
      {
        name: 'Standard',
        badge: 'Custom Business Web & E-Com',
        price: '₹1,20,000',
        billing: 'One-Time Project',
        description: 'Full-featured custom web architecture or complete e-commerce storefront.',
        popular: true,
        deliverables: [
          'Full custom website (up to 15 pages)',
          'Complete E-commerce store (Shopify or Headless)',
          'Custom UI, UX design tailored to brand identity',
          'CRM & payment gateway integration (Razorpay, Stripe)',
          'Interactive booking & inquiry tools',
          '4 rounds of revision',
          '60 days priority support & minor updates'
        ],
        cta: 'Choose Tech Standard'
      },
      {
        name: 'Premium',
        badge: 'Enterprise SaaS & Web Apps',
        price: '₹2,50,000',
        billing: 'One-Time Project',
        description: 'Bespoke web application, advanced SaaS frontend, and automated inventory sync.',
        popular: false,
        deliverables: [
          'Custom web app & SaaS platforms (React, Next.js, Node.js)',
          'Advanced e-commerce with custom cart & checkout logic',
          'Motion UI design & micro-interactions',
          'Custom APIs, inventory sync and AI workflow automation',
          'Unlimited revision during active sprint',
          '6 months dedicated maintenance & uptime SLA'
        ],
        cta: 'Choose Tech Premium'
      }
    ]
  },

  branding: {
    id: 'branding',
    title: 'Branding & Visual Identity',
    subtitle: 'Package Comparison & Deliverables',
    iconName: 'Sparkles',
    tiers: [
      {
        name: 'Basic',
        badge: 'Brand Essentials',
        price: '₹1,20,000',
        billing: 'One-Time Brand Kit',
        description: 'Core visual foundations for startups and new business launches.',
        popular: false,
        deliverables: [
          'Bespoke primary & secondary Logo design',
          'Brand colour palette specification',
          'Typography & font hierarchy guide',
          'Basic brand guideline document'
        ],
        cta: 'Choose Branding Basic'
      },
      {
        name: 'Standard',
        badge: 'Complete Corporate Identity',
        price: '₹2,30,000',
        billing: 'One-Time Identity Sprint',
        description: 'Complete visual identity with stationery and digital touchpoints.',
        popular: true,
        deliverables: [
          'Complete visual identity system',
          'Corporate stationery (business cards, letterhead, envelopes)',
          'Comprehensive Company Profile design (PDF & print-ready)',
          'Social media template kit (Instagram, LinkedIn, YouTube)'
        ],
        cta: 'Choose Branding Standard'
      },
      {
        name: 'Premium',
        badge: 'Full Brand Ecosystem',
        price: '₹5,30,000',
        billing: 'One-Time Strategic Suite',
        description: 'Comprehensive brand strategy, digital experience, packaging & rollout.',
        popular: false,
        deliverables: [
          'Complete identity + in-depth brand strategy',
          'Target audience personas & market positioning',
          'Brand voice, messaging framework & storytelling guide',
          'Brand pattern and custom illustration system',
          'Complete brand guideline book (100+ pages)',
          'Product and packaging design direction',
          'Website and digital brand experience direction',
          'Social media visual direction & creative system',
          'Corporate identity and office branding guidelines',
          'Marketing and advertising collateral kit',
          'Brand launch strategy and creative direction',
          'Brand consistency and implementation guidelines'
        ],
        cta: 'Choose Branding Premium'
      }
    ]
  },

  experienceBranding: {
    id: 'experience-branding',
    title: 'Experience Branding (Events)',
    subtitle: 'Package Deliverables & Investment Schedule',
    iconName: 'Layers',
    tiers: [
      {
        name: 'Package 01: Basic',
        badge: 'Event Essentials',
        price: '₹2,50,000',
        billing: 'Per Event Scope',
        description: 'Essential physical branding, stage design & recap video coverage.',
        popular: false,
        deliverables: [
          'Event logo / visual identity',
          'Event colour palette and typography',
          'Stage backdrop design',
          '2 Standee designs',
          'Registration desk branding',
          'Event banner design',
          '5 Social media creatives for event promo',
          'Basic branding guidelines',
          'Video production: 1 Highlight video',
          'Complete event photo coverage',
          '1 Teaser video for pre-event buzz'
        ],
        cta: 'Choose Event Basic'
      },
      {
        name: 'Package 02: Standard',
        badge: 'Multi-Camera & Full Venue',
        price: '₹5,00,000',
        billing: 'Per Event Scope',
        description: 'Complete event creative team, 4-camera video, LED screens & venue experience.',
        popular: true,
        deliverables: [
          'Complete event team and creative concept',
          'Stage and LED screen running graphics',
          'Registration counter & entrance branding',
          'Photobooth & branded selfie zone',
          'Directional signages, delegate badges & lanyards',
          'Certificate and invitation designs',
          'Sponsor branding integration & event merchandise design',
          '10 to 15 digital promotional creatives',
          'Branding consistency across entire event space',
          'Full event capturing (4 camera 4K crew)',
          'Full event photo coverage (2 photographers)',
          'Event full video + 2 highlight videos (same day release)',
          'Event full photos delivered on spot'
        ],
        cta: 'Choose Event Standard'
      },
      {
        name: 'Package 03: Premium',
        badge: 'High-Impact Mega Event',
        price: '₹7,50,000',
        billing: 'Per Event Scope',
        description: 'Complete 3D stage, interactive installations, on-site anchor, creator squad & AI videos.',
        popular: false,
        deliverables: [
          'Complete event brand strategy & unique storytelling',
          'Premium stage and 3D branding concepts',
          'Entrance experience design & interactive installations',
          'VIP and networking area branding',
          'Complete venue branding, event kits & merchandise',
          'Premium sponsor integration & complete attendee journey design',
          '20+ digital and promotional creatives',
          'Production and fabrication coordination + on-site supervision',
          'Full event video capturing (4 camera) + photo coverage (2 camera)',
          'Event full video + 2 highlight videos (same day) + photos (same day)',
          'Dedicated on-site team (anchor, content creator, assistant up to 10+ videos)',
          'AI-generated recap videos & futuristic stage visual effects'
        ],
        cta: 'Choose Event Premium'
      }
    ]
  },

  videoProduction: {
    id: 'video-production',
    title: 'Video Production & Shoots',
    subtitle: 'Package Breakdown & Pricing Schedule',
    iconName: 'Film',
    tiers: [
      {
        name: 'Basic',
        badge: '8 Presentation Videos',
        price: '₹32,000',
        billing: 'Fixed Package Price',
        description: 'Presentation & educational videos for social media and website.',
        popular: false,
        deliverables: [
          '8 Presentation videos (without model)',
          'Rate: ₹4,000 per video',
          'Full HD recording & clean sound editing',
          'Lower thirds, brand logo & subtitle integration',
          'Optimized for Instagram Reels & YouTube Shorts'
        ],
        cta: 'Book Basic Video (8 Vids)'
      },
      {
        name: 'Standard',
        badge: '14 Hybrid Videos',
        price: '₹1,02,000',
        billing: 'Fixed Package Price',
        description: 'Combines presentation videos with high-impact creative commercials.',
        popular: true,
        deliverables: [
          '12 Presentation videos (without model) @ ₹6,000/vid (₹72,000)',
          '2 Basic creative videos + (without model) @ ₹15,000/vid (₹30,000)',
          '14 Total videos delivered',
          'Dedicated studio lighting and multi-angle camera setup',
          'Motion graphics, sound design & color grading',
          'Ad-ready aspect ratios (9:16 and 16:9)'
        ],
        cta: 'Book Standard Video (14 Vids)'
      },
      {
        name: 'Premium',
        badge: '19 High-Production Videos',
        price: '₹5,03,000',
        billing: 'Fixed Package Price',
        description: 'Cinema-grade brand films, director shoots, and commercial ad campaigns.',
        popular: false,
        deliverables: [
          '16 Presentation videos (without model) @ ₹8,000/vid (₹128,000)',
          '3 Premium Creative video commercials @ ₹125,000/vid (₹375,000)',
          '19 Total videos delivered',
          'Full cinema camera gear (Sony FX3/Red), director & cinema lights',
          'Actors / models casting coordination & styling',
          'Custom music composition, sound mixing & theatrical color grade',
          'Complete usage rights for TV, OTT, Meta & YouTube Ads'
        ],
        cta: 'Book Premium Video (19 Vids)'
      }
    ]
  },

  socialMedia: {
    id: 'social-media',
    title: 'Social Media Management',
    subtitle: 'Service Tiers, Deliverables & Monthly Pricing',
    iconName: 'TrendingUp',
    tiers: [
      {
        name: 'Basic',
        badge: 'Essential Management',
        price: '₹14,999',
        billing: '/ month',
        description: 'Consistent presence and active posting for 1 core platform.',
        popular: false,
        deliverables: [
          'Management of 1 social media platform',
          '12 monthly static/carousel posts',
          '4 Reel edits',
          '8 Story creatives',
          'Monthly content calendar',
          'Caption writing & hashtag research',
          'Content scheduling and publishing',
          'Basic page optimisation & monthly performance report',
          'Basic audience engagement'
        ],
        cta: 'Choose SMM Basic'
      },
      {
        name: 'Standard',
        badge: 'Multi-Platform Growth',
        price: '₹24,999',
        billing: '/ month',
        description: 'Strategic growth and community management across Instagram and LinkedIn.',
        popular: true,
        deliverables: [
          'Management of 2 social media platforms (Instagram + LinkedIn)',
          '16 monthly posts',
          '8 Reels (filmed & edited)',
          '12 Story creatives',
          'Advanced content strategy & competitor analysis',
          'Monthly campaign planning & creative content direction',
          'Community management, comment & DM monitoring',
          'Profile optimisation & monthly analytics report',
          'Actionable growth recommendations'
        ],
        cta: 'Choose SMM Standard'
      },
      {
        name: 'Premium',
        badge: 'Full Brand Growth & Influencers',
        price: '₹39,999',
        billing: '/ month',
        description: 'Complete 4-platform dominance, creative storytelling & influencer coordination.',
        popular: false,
        deliverables: [
          'Management of 4 social media platforms',
          '20 monthly posts + 12 Reel posts + 20 Story creatives',
          'Advanced social media strategy & creative storytelling',
          'Monthly campaign development & trend-based planning',
          'Advanced competitor research & brand communication',
          'Active community management & comment handling',
          'Influencer collaboration coordination & vetting',
          'Monthly performance analysis & growth optimization strategy',
          'Monthly executive strategy meeting',
          'Priority account management'
        ],
        cta: 'Choose SMM Premium'
      }
    ]
  },

  graphicDesign: {
    id: 'graphic-design',
    title: 'Graphic Design Retainers',
    subtitle: 'Package Comparison & Deliverables',
    iconName: 'Sparkles',
    tiers: [
      {
        name: 'Basic',
        badge: 'Social & Promo Posters',
        price: '₹9,999',
        billing: 'Per Month / Sprint',
        description: 'Essential graphic assets for social feeds and festival announcements.',
        popular: false,
        deliverables: [
          '8 Social media posters',
          '2 Promo posters',
          '2 Festival / occasional posters',
          'Creatives & basic image editing',
          'Simple banners and flyers',
          'Basic design quality, 2 corrections per poster'
        ],
        cta: 'Choose Graphic Basic'
      },
      {
        name: 'Standard',
        badge: 'Advanced Visuals & Carousels',
        price: '₹18,999',
        billing: 'Per Month / Sprint',
        description: 'Complete visual marketing, brochures, business presentations & ad creatives.',
        popular: true,
        deliverables: [
          '12 Social media posters',
          '4 Promo posters',
          '4 Festival / occasional posters',
          '4 Creative ad designs',
          'Carousel design & promotional campaign graphics',
          'Brochure and flyer design',
          'Business presentation design',
          'Creative concept & visual storytelling',
          'Premium graphic quality, 3 corrections per design'
        ],
        cta: 'Choose Graphic Standard'
      },
      {
        name: 'Premium',
        badge: 'High-End Advertising & Pitch Decks',
        price: '₹34,999',
        billing: 'Per Month / Sprint',
        description: 'Top-tier advertising campaign design, motion posters & pitch decks with unlimited corrections.',
        popular: false,
        deliverables: [
          '16 Social media posters',
          '6 Promo posters',
          '6 Festival / occasional posters',
          '6 Creative ad designs',
          '4 Carousel designs',
          'High-end advertising campaign design',
          'Advanced photo manipulation and composition',
          'Premium promo brochures and catalogs',
          'Corporate presentation & pitch deck design',
          'Motion posters (animated graphics)',
          'Custom illustration & visual elements',
          'Complete campaign visual consistency',
          'Premium and custom graphics, Unlimited corrections'
        ],
        cta: 'Choose Graphic Premium'
      }
    ]
  },

  influencerMarketing: {
    id: 'influencer-marketing',
    title: 'Influencer Marketing',
    subtitle: 'Creator Discovery, Product Seeding, Scriptwriting & Paid Whitelisting',
    iconName: 'TrendingUp',
    tiers: [
      {
        name: 'Starter Seeding Sprint',
        badge: '10–12 Micro Creators',
        price: '₹45,000',
        billing: 'Per Campaign Sprint',
        description: 'Ideal for local Bengaluru brands and D2C startups launching a new product.',
        popular: false,
        deliverables: [
          '10–12 Vetted Nano & Micro creators (5k–25k followers)',
          'Authentic audience verification & fraud audit',
          'Hook scripts, visual briefs & creative direction',
          'Product seeding & sample dispatch logistics',
          '10 Authentic UGC Reels / review videos created',
          'Organic posting with brand tags and collab invites',
          'Post-campaign reach & engagement analysis'
        ],
        cta: 'Launch Creator Seeding'
      },
      {
        name: 'Growth Campaign',
        badge: '25+ Vetted Creators + Ads',
        price: '₹1,20,000',
        billing: 'Per Campaign Sprint',
        description: 'High-impact multi-tier campaign with Meta Partnership Ads whitelisting for direct sales.',
        popular: true,
        deliverables: [
          '20–25 Vetted Micro & Mid-tier creators (25k–150k followers)',
          'Full creative concepting, hook testing & narrative scripts',
          'Product gifting logistics & contract negotiation',
          '25+ High-converting UGC reels, unboxings & reviews',
          'Meta Partnership Ads (Spark Ads) whitelisting access',
          '90 Days digital advertising usage rights',
          'Affiliate links / UTM tracking & live ROI reporting dashboard'
        ],
        cta: 'Scale with Growth Creators'
      },
      {
        name: 'Brand Ambassador & Scale',
        badge: 'Macro Voices + Ecosystem',
        price: '₹2,80,000',
        billing: 'Comprehensive Campaign',
        description: 'Dominant category authority with marquee creators, in-person appearances & perpetual rights.',
        popular: false,
        deliverables: [
          '5 Macro regional creators + 30 Micro creators network',
          'Category exclusivity & multi-month ambassador agreements',
          'In-house studio / on-location shoot with LYF ADS film crew',
          '40+ High-production reels, founder chats & long-form reviews',
          'Full Meta & YouTube media spend management & retargeting',
          'Perpetual digital advertising usage rights',
          'In-person launch event attendance & live coverage',
          'Dedicated Creator Campaign Lead & weekly executive sync'
        ],
        cta: 'Claim Brand Ambassador'
      }
    ]
  }
};

export const comparisonFactors = [
  {
    metric: 'Monthly Cost (Avg)',
    threeAgencies: '₹1,80,000 - ₹2,50,000 (3 separate retainer fees)',
    lyfAds: '₹75,000 - ₹1,45,000 (All-in-one consolidated rate)',
    advantage: '40-50% Cost Savings'
  },
  {
    metric: 'Service Scope',
    threeAgencies: 'Fragmented (Dev agency knows nothing about your ad creative)',
    lyfAds: 'Tech, Branding, Video, Social, Graphic & Influencers under 1 roof',
    advantage: '100% Brand Consistency'
  },
  {
    metric: 'Influencer & Ad Handoff',
    threeAgencies: 'Influencer agency delivers video, media buyer complains it lacks hooks',
    lyfAds: 'In-house scriptwriters & media buyers engineer UGC for direct conversion',
    advantage: 'Higher ROAS & Zero Waste'
  },
  {
    metric: 'Turnaround Speed',
    threeAgencies: '4-6 Weeks (Endless vendor emails & conflicting priorities)',
    lyfAds: '14-30 Days (Direct Slack/WhatsApp squad with weekly sprints)',
    advantage: '2x Faster Launches'
  },
  {
    metric: 'Accountability',
    threeAgencies: 'Blame game (Dev blames designer, media buyer blames landing page)',
    lyfAds: 'Single accountable partner responsible for revenue & growth',
    advantage: 'Zero Finger-Pointing'
  }
];
