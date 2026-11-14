-- ============================================================
-- LYF ADS - Complete Supabase Database Schema & Seed Data
-- Run this in the Supabase SQL Editor (Dashboard -> SQL Editor)
-- ============================================================

-- 1. CATEGORIES TABLE
CREATE TABLE IF NOT EXISTS public.categories (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    type TEXT NOT NULL CHECK (type IN ('industry', 'pillar', 'blog_category')),
    description TEXT,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. CASE STUDIES (WORK) TABLE
CREATE TABLE IF NOT EXISTS public.case_studies (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    client TEXT NOT NULL,
    industry TEXT NOT NULL,
    location TEXT DEFAULT 'Bengaluru, Karnataka',
    pillar TEXT NOT NULL CHECK (pillar IN ('Build', 'Create', 'Grow', 'Full-Stack')),
    featured BOOLEAN DEFAULT false,
    hero_metric TEXT NOT NULL,
    secondary_metric TEXT,
    timeline TEXT,
    cover_image TEXT NOT NULL,
    tags JSONB DEFAULT '[]'::jsonb,
    problem TEXT NOT NULL,
    what_we_did JSONB DEFAULT '[]'::jsonb,
    results JSONB DEFAULT '[]'::jsonb,
    testimonial JSONB,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. BLOG POSTS TABLE
CREATE TABLE IF NOT EXISTS public.blog_posts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT NOT NULL UNIQUE,
    title TEXT NOT NULL,
    read_time TEXT DEFAULT '5 min read',
    category TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    content TEXT NOT NULL,
    cover_image TEXT NOT NULL,
    author_name TEXT NOT NULL DEFAULT 'LYF ADS Team',
    author_role TEXT NOT NULL DEFAULT 'Bengaluru HQ',
    status TEXT NOT NULL DEFAULT 'published' CHECK (status IN ('draft', 'published')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. LEADS (PROPOSALS & CONTACT SUBMISSIONS) TABLE
CREATE TABLE IF NOT EXISTS public.leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    company TEXT,
    phone TEXT NOT NULL,
    email TEXT NOT NULL,
    service TEXT,
    budget TEXT,
    timeline TEXT,
    notes TEXT,
    source TEXT DEFAULT 'website_proposal_modal',
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'closed')),
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- STORAGE BUCKET FOR ASSETS & IMAGES
-- ============================================================
INSERT INTO storage.buckets (id, name, public) 
VALUES ('project-assets', 'project-assets', true)
ON CONFLICT (id) DO NOTHING;

-- Storage RLS: Public can view images
CREATE POLICY "Public Access" 
ON storage.objects FOR SELECT 
USING (bucket_id = 'project-assets');

-- Storage RLS: Authenticated admin can upload images
CREATE POLICY "Admin Upload" 
ON storage.objects FOR INSERT 
TO authenticated 
WITH CHECK (bucket_id = 'project-assets');

-- Storage RLS: Authenticated admin can delete images
CREATE POLICY "Admin Delete" 
ON storage.objects FOR DELETE 
TO authenticated 
USING (bucket_id = 'project-assets');

-- ============================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ============================================================
ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.case_studies ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;

-- Categories Policies
CREATE POLICY "Public categories read" ON public.categories FOR SELECT USING (true);
CREATE POLICY "Admin categories write" ON public.categories FOR ALL TO authenticated USING (true);

-- Case Studies Policies
CREATE POLICY "Public case studies read" ON public.case_studies FOR SELECT USING (true);
CREATE POLICY "Admin case studies write" ON public.case_studies FOR ALL TO authenticated USING (true);

-- Blog Posts Policies
CREATE POLICY "Public blog read published" ON public.blog_posts FOR SELECT USING (status = 'published');
CREATE POLICY "Admin blog all" ON public.blog_posts FOR ALL TO authenticated USING (true);

-- Leads Policies
CREATE POLICY "Public insert leads" ON public.leads FOR INSERT WITH CHECK (true);
CREATE POLICY "Admin leads all" ON public.leads FOR ALL TO authenticated USING (true);

-- ============================================================
-- SEED INITIAL DATA (CATEGORIES)
-- ============================================================
INSERT INTO public.categories (name, slug, type, description) VALUES
('Real Estate', 'real-estate', 'industry', 'Property walkthroughs, villa sales funnels, and local Google Ads'),
('D2C & E-Commerce', 'd2c-ecommerce', 'industry', 'Sub-second Shopify storefronts, UGC video reels, and Meta ROAS scaling'),
('Healthcare & Clinics', 'healthcare', 'industry', 'Doctor trust branding, Google 3-Pack SEO, and patient acquisition'),
('Education & EdTech', 'education', 'industry', 'Admissions lead funnels and campus tour films'),
('Hospitality & F&B', 'hospitality', 'industry', 'Viral foodie reels, direct reservation engines, and weekend bookings'),
('B2B SaaS', 'b2b-saas', 'industry', 'Interactive React web apps and high-intent demo booking funnels'),
('Web Tech & CRO', 'web-tech-cro', 'blog_category', 'Speed, conversion rate optimization, and modern React architectures'),
('Paid Performance', 'paid-performance', 'blog_category', 'Meta Ads Advantage+, Google PMax, and attribution analysis'),
('Creative & Video', 'creative-video', 'blog_category', 'Scriptwriting formulas, cinema production, and viral reel hooks')
ON CONFLICT (slug) DO NOTHING;

-- ============================================================
-- SEED INITIAL DATA (CASE STUDIES)
-- ============================================================
INSERT INTO public.case_studies (id, title, client, industry, location, pillar, featured, hero_metric, secondary_metric, timeline, cover_image, tags, problem, what_we_did, results, testimonial) VALUES
(
    'urban-botanics',
    'Scaling an Organic D2C Skincare Brand to 3.8x ROAS with Shopify & High-Velocity Video Ads',
    'Urban Botanics India',
    'D2C & E-Commerce',
    'Bengaluru, Karnataka',
    'Full-Stack',
    true,
    '3.8x Meta ROAS',
    '₹48L Monthly GMV Scaled',
    '60 Days Execution',
    'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80',
    '["Shopify 2.0", "Meta Ads", "UGC Video Ads", "1-Click Checkout", "Full-Stack"]'::jsonb,
    'Urban Botanics had an outdated, sluggish WooCommerce store with a 6.2-second load time and high checkout abandonment. Their external media agency was running tired static ads with declining ROAS (1.4x), while their freelance video editors were taking 3 weeks just to deliver two revisions.',
    '["Engineered a bespoke, mobile-first Shopify 2.0 storefront with 1-click Razorpay UPI checkout and sub-1.2s page speed.", "Scripted and filmed 24 hook-driven UGC video ads and texture-macro product reels in our Bengaluru studio.", "Restructured their Meta ad account to Advantage+ shopping campaigns paired with a creative testing matrix.", "Configured server-side Meta Conversions API (CAPI) for 9.2/10 event match quality and automated WhatsApp abandoned cart recovery."]'::jsonb,
    '[{"label": "Blended Meta ROAS", "value": "3.8x", "change": "+171%"}, {"label": "Mobile Conversion Rate", "value": "4.2%", "change": "+147%"}, {"label": "Monthly Revenue", "value": "₹48.5L", "change": "+240%"}, {"label": "RTO / Return Rate", "value": "14.2%", "change": "-28%"}]'::jsonb,
    '{"quote": "Having web developers, scriptwriters, and media buyers under one roof changed everything. When an ad worked, the team duplicated it into 4 variations within 48 hours. LYF ADS felt like our own in-house growth wing.", "author": "Ananya Raghavan", "role": "Co-Founder & CMO", "company": "Urban Botanics"}'::jsonb
),
(
    'prime-properties',
    'Generating ₹32 Crore in Luxury Villa Sales via Cinema Walkthroughs & Hyper-Local Google Ads',
    'Zenith Prime Living',
    'Real Estate',
    'North Bengaluru (Near Airport)',
    'Create',
    true,
    '₹32Cr Inventory Sold',
    '64% Reduction in CPL',
    '90 Days Campaign',
    'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80',
    '["Cinema Brand Film", "Google Search STAG", "High-Converting Landing Page", "Real Estate"]'::jsonb,
    'Zenith was struggling to sell high-ticket ₹3.5Cr+ luxury villas in North Bengaluru. Standard property portals like 99acres and generic lead forms were bringing low-intent broker inquiries, causing sales teams to waste hundreds of hours with an astronomical ₹4,200 Cost Per Qualified Lead.',
    '["Deployed our cinema production crew with Sony FX3, DJI Ronin, and drone cameras to shoot an aspirational 4K lifestyle walkthrough film.", "Built a high-converting, dedicated React landing page featuring interactive floor plans, amenity tours, and gated brochure downloads.", "Ran laser-targeted Google Search campaigns capturing high-income NRI and tech leader queries.", "Configured two-step OTP verification on the lead form to weed out unqualified leads before reaching CRM."]'::jsonb,
    '[{"label": "Inventory Sold", "value": "₹32.4 Cr", "change": "8 Villas Closed"}, {"label": "Cost Per Qualified Visit", "value": "₹1,520", "change": "-64%"}, {"label": "Site Walk-in Conversion", "value": "28.5%", "change": "+85%"}, {"label": "Landing Page Load Time", "value": "0.9s", "change": "Top 1% in CRE"}]'::jsonb,
    '{"quote": "The 4K film LYF ADS shot made our villa project look like a global resort. Combined with their landing page and Google PPC setup, we closed 8 luxury units in 90 days flat.", "author": "Vikramaditya Hegde", "role": "Managing Director", "company": "Zenith Prime Living"}'::jsonb
),
(
    'medispire-clinics',
    'Dominating Local Search & Cutting Patient Acquisition Costs by 52% Across 3 Bengaluru Clinics',
    'Medispire Ortho & Spine Centres',
    'Healthcare & Clinics',
    'Indiranagar, Jayanagar & Whitefield',
    'Grow',
    true,
    '52% Drop in Cost-Per-Patient',
    '520+ Appointments / Mo',
    '4 Months Ongoing',
    'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1200&q=80',
    '["Local SEO", "Google Ads", "Doctor Trust Videos", "Healthcare"]'::jsonb,
    'Medispire opened two new multi-specialty clinics in Whitefield and Jayanagar. Despite world-class surgeons, walk-ins were slow, Practo commissions were eating 25% of doctor fees, and their previous agency was bidding on broad keywords with zero geo-fencing.',
    '["Engineered localized Google Ads campaigns geo-fenced strictly within 7km radii of each clinic with dedicated emergency/consultation ad extensions.", "Shot 12 doctor-explanation vertical videos answering common patient anxieties.", "Revamped their Google Business Profiles (GBP) and built 45+ local medical citations.", "Integrated an instant WhatsApp consultation booking widget connected directly to reception staff."]'::jsonb,
    '[{"label": "Direct Monthly Consults", "value": "520+", "change": "+185%"}, {"label": "Cost Per Consult Booking", "value": "₹410", "change": "-52%"}, {"label": "Google 3-Pack Rankings", "value": "#1 in 3 Hubs", "change": "Whitefield/Indiranagar"}, {"label": "Practo Reliance", "value": "Under 15%", "change": "-60%"}]'::jsonb,
    '{"quote": "We freed our clinics from excessive aggregator platform commissions. Patients now book directly on WhatsApp after watching our surgeons videos on Google and Instagram.", "author": "Dr. Srinivas Murthy", "role": "Chief Medical Director", "company": "Medispire Healthcare"}'::jsonb
)
ON CONFLICT (id) DO NOTHING;

-- ============================================================
-- SEED INITIAL DATA (BLOG POSTS)
-- ============================================================
INSERT INTO public.blog_posts (slug, title, read_time, category, excerpt, content, cover_image, author_name, author_role, status) VALUES
(
    'website-cost-in-india-2026',
    'How Much Does a High-Converting Website Cost in India in 2026?',
    '6 min read',
    'Web Tech & CRO',
    'An honest, transparent breakdown of what real businesses spend on custom React vs. WordPress vs. Shopify development in Bengaluru, and how to avoid costly agency traps.',
    'When Bengaluru business owners ask us "How much does a website cost?", our immediate question back is: "Are you building a digital brochure or a revenue generation machine?"\n\nIn 2026, a cheap ₹15,000 WordPress template from a freelancer usually costs ₹2,00,000+ in lost customer acquisition over 12 months due to 4+ second mobile loading speeds and high paid-traffic bounce rates.\n\n### The Realistic Cost Tiers in India:\n1. **Basic 5-Page Informational Site (₹25,000 - ₹45,000):** Suitable for early-stage service firms wanting basic credibility, contact forms, and clean mobile responsiveness.\n2. **Performance-Driven React / Next.js Custom Site (₹50,000 - ₹1,20,000):** Sub-second load speeds, Core Web Vitals optimization, custom micro-interactions, and headless CMS integrations.\n3. **High-Converting Shopify Storefront (₹55,000 - ₹1,50,000):** Customized Liquid architecture, 1-click UPI checkout, COD fraud filters, and post-purchase upsell flows.\n4. **Custom Full-Stack Web Application (₹1,50,000+):** Role-based dashboards, custom CRM synchronization, and multi-tenant database systems.',
    'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80',
    'Nikhil Shetty',
    'Head of Engineering at LYF ADS',
    'published'
),
(
    'meta-ads-vs-google-ads-bengaluru',
    'Meta Ads vs. Google Ads for Bengaluru Businesses: Where Should You Spend First?',
    '7 min read',
    'Paid Performance',
    'Should you run Instagram Reels or Google Search? A strategic guide for local clinics, luxury real estate developers, and D2C brands in South India.',
    'Many businesses make the mistake of treating Meta (Facebook & Instagram) and Google as interchangeable advertising networks. They are fundamentally different engines driven by two opposing user mentalities: Active Intent vs. Latent Desire.\n\n### When Google Ads Wins:\nGoogle Search is driven by high, existing intent. If someone in Indiranagar searches "emergency dental clinic near me" or "commercial office space leasing in Whitefield", they have immediate intent to buy.\n\n### When Meta Ads Wins:\nInstagram is about interrupting user attention with visual spectacle and relatable storytelling.\n\n### The Unified Strategy:\nThe most profitable Bengaluru companies use both: they ignite demand on Instagram Reels and YouTube Shorts, and capture high-intent searchers on Google Search and Performance Max.',
    'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
    'Arjun Menon',
    'Lead Performance Strategist at LYF ADS',
    'published'
),
(
    'high-converting-reels-scripts',
    'The 3-Second Rule: How We Script High-Converting Reels for Real Estate & D2C',
    '5 min read',
    'Creative & Video',
    'Why 90% of agency video shoots flop on Instagram, and the exact hook-retain-reward formula our in-house scriptwriters use to generate 3.4x+ ROAS.',
    'The average Instagram user scrolls through 90 meters of content every day. If your video does not hook them in the first 1.2 to 2 seconds, your production budget is effectively wasted.\n\n### The 3 Core Ingredients of a Winning Commercial Reel:\n1. The Pattern Interrupt Hook (0 - 3s): Never start with your company logo or a slow establishing shot.\n2. The Problem Agitation (3 - 12s): Speak directly to the internal frustration your buyer feels.\n3. The Solution & Social Proof (12 - 25s): Show, do not just tell.\n4. The Direct Call to Action (25 - 30s): Give a single, low-friction next step.',
    'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    'Sahana Hegde',
    'Creative Director at LYF ADS',
    'published'
)
ON CONFLICT (slug) DO NOTHING;
