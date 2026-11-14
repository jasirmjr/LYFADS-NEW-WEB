import { createClient } from '@supabase/supabase-js';
import { caseStudiesData as initialCaseStudies } from '../data/caseStudiesData';
import { blogArticles as initialBlogPosts } from '../data/blogData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = () => {
  return Boolean(
    supabaseUrl && 
    supabaseAnonKey && 
    !supabaseUrl.includes('your-project-id') &&
    !supabaseAnonKey.includes('your-anon-public-key')
  );
};

// Create client or fallback dummy object if unconfigured
export const supabase = isSupabaseConfigured()
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Local storage fallback helpers for immediate testability
const STORAGE_KEYS = {
  CASE_STUDIES: 'lyf_ads_case_studies',
  BLOGS: 'lyf_ads_blogs',
  CATEGORIES: 'lyf_ads_categories',
  LEADS: 'lyf_ads_leads'
};

const getLocal = (key, fallback) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    return fallback;
  }
};

const setLocal = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('LocalStorage write error', e);
  }
};

// Initial Categories Seed
const defaultCategories = [
  { id: '1', name: 'Real Estate', slug: 'real-estate', type: 'industry', description: 'Property walkthroughs and villa sales funnels' },
  { id: '2', name: 'D2C & E-Commerce', slug: 'd2c-ecommerce', type: 'industry', description: 'Shopify storefronts and Meta ROAS scaling' },
  { id: '3', name: 'Healthcare & Clinics', slug: 'healthcare', type: 'industry', description: 'Doctor trust branding & Google 3-pack' },
  { id: '4', name: 'Education & EdTech', slug: 'education', type: 'industry', description: 'Admissions and campus tour films' },
  { id: '5', name: 'Hospitality & F&B', slug: 'hospitality', type: 'industry', description: 'Viral food reels & weekend bookings' },
  { id: '6', name: 'B2B SaaS', slug: 'b2b-saas', type: 'industry', description: 'Interactive React web apps & demo funnels' },
  { id: '7', name: 'Web Tech & CRO', slug: 'web-tech-cro', type: 'blog_category', description: 'Speed & conversion optimization' },
  { id: '8', name: 'Paid Performance', slug: 'paid-performance', type: 'blog_category', description: 'Meta Ads & Google Search STAG' },
  { id: '9', name: 'Creative & Video', slug: 'creative-video', type: 'blog_category', description: 'Scripting formulas and 4K cinema gear' }
];

// Initial Leads Seed
const defaultLeads = [
  {
    id: 'lead-1',
    name: 'Siddharth Rao',
    company: 'Apex Prime Villas',
    phone: '+91 98450 11223',
    email: 'siddharth@apexvillas.in',
    service: 'All-In-One Unified Growth',
    budget: '₹75,000 - ₹1,50,000 / mo',
    timeline: 'Immediately (Within 7 Days)',
    notes: 'Launching 32 gated villas in Devanahalli. Need 4K walkthrough film, landing page and Google PPC.',
    source: 'Proposal Modal',
    status: 'new',
    created_at: new Date(Date.now() - 2 * 3600000).toISOString()
  },
  {
    id: 'lead-2',
    name: 'Meera Nambiar',
    company: 'Saffron D2C Organics',
    phone: '+91 97410 44556',
    email: 'meera@saffronorganics.com',
    service: 'Shopify E-Commerce Store & Reels',
    budget: '₹1,50,000 - ₹3,00,000 / mo',
    timeline: 'Within 2 to 4 Weeks',
    notes: 'Currently on WooCommerce with high bounce rate. Want to scale on Meta Ads with monthly video shoots.',
    source: 'Contact Form',
    status: 'contacted',
    created_at: new Date(Date.now() - 24 * 3600000).toISOString()
  }
];

// -------------------------------------------------------------
// CRUD API: Case Studies (Work)
// -------------------------------------------------------------
export async function getCaseStudies() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('case_studies')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local data', err);
    }
  }
  return getLocal(STORAGE_KEYS.CASE_STUDIES, initialCaseStudies);
}

export async function saveCaseStudy(item) {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('case_studies')
      .upsert(item, { onConflict: 'id' })
      .select();
    if (error) throw error;
    return data[0];
  }
  // Local fallback
  const items = getLocal(STORAGE_KEYS.CASE_STUDIES, initialCaseStudies);
  const existingIdx = items.findIndex(i => i.id === item.id);
  let updated;
  if (existingIdx >= 0) {
    items[existingIdx] = { ...items[existingIdx], ...item, updated_at: new Date().toISOString() };
    updated = items[existingIdx];
  } else {
    updated = { ...item, created_at: new Date().toISOString() };
    items.unshift(updated);
  }
  setLocal(STORAGE_KEYS.CASE_STUDIES, items);
  return updated;
}

export async function deleteCaseStudy(id) {
  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('case_studies').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
  const items = getLocal(STORAGE_KEYS.CASE_STUDIES, initialCaseStudies);
  const filtered = items.filter(i => i.id !== id);
  setLocal(STORAGE_KEYS.CASE_STUDIES, filtered);
  return true;
}

// -------------------------------------------------------------
// CRUD API: Blog Posts
// -------------------------------------------------------------
export async function getBlogPosts() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('blog_posts')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (err) {
      console.warn('Supabase fetch failed, falling back to local blogs', err);
    }
  }
  return getLocal(STORAGE_KEYS.BLOGS, initialBlogPosts);
}

export async function saveBlogPost(post) {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('blog_posts')
      .upsert(post, { onConflict: 'slug' })
      .select();
    if (error) throw error;
    return data[0];
  }
  const posts = getLocal(STORAGE_KEYS.BLOGS, initialBlogPosts);
  const existingIdx = posts.findIndex(p => p.slug === post.slug);
  let updated;
  if (existingIdx >= 0) {
    posts[existingIdx] = { ...posts[existingIdx], ...post, updated_at: new Date().toISOString() };
    updated = posts[existingIdx];
  } else {
    updated = { ...post, id: Date.now().toString(), created_at: new Date().toISOString() };
    posts.unshift(updated);
  }
  setLocal(STORAGE_KEYS.BLOGS, posts);
  return updated;
}

export async function deleteBlogPost(slug) {
  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('blog_posts').delete().eq('slug', slug);
    if (error) throw error;
    return true;
  }
  const posts = getLocal(STORAGE_KEYS.BLOGS, initialBlogPosts);
  const filtered = posts.filter(p => p.slug !== slug);
  setLocal(STORAGE_KEYS.BLOGS, filtered);
  return true;
}

// -------------------------------------------------------------
// CRUD API: Categories
// -------------------------------------------------------------
export async function getCategories() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data && data.length > 0) {
        return data;
      }
    } catch (err) {
      console.warn('Supabase fetch failed, using default categories', err);
    }
  }
  return getLocal(STORAGE_KEYS.CATEGORIES, defaultCategories);
}

export async function saveCategory(category) {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('categories')
      .upsert(category, { onConflict: 'slug' })
      .select();
    if (error) throw error;
    return data[0];
  }
  const categories = getLocal(STORAGE_KEYS.CATEGORIES, defaultCategories);
  const existingIdx = categories.findIndex(c => c.slug === category.slug);
  let updated;
  if (existingIdx >= 0) {
    categories[existingIdx] = { ...categories[existingIdx], ...category };
    updated = categories[existingIdx];
  } else {
    updated = { ...category, id: Date.now().toString() };
    categories.push(updated);
  }
  setLocal(STORAGE_KEYS.CATEGORIES, categories);
  return updated;
}

export async function deleteCategory(id) {
  if (isSupabaseConfigured()) {
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) throw error;
    return true;
  }
  const categories = getLocal(STORAGE_KEYS.CATEGORIES, defaultCategories);
  const filtered = categories.filter(c => c.id !== id && c.slug !== id);
  setLocal(STORAGE_KEYS.CATEGORIES, filtered);
  return true;
}

// -------------------------------------------------------------
// CRUD API: Leads (Proposals & Inquiries)
// -------------------------------------------------------------
export async function getLeads() {
  if (isSupabaseConfigured()) {
    try {
      const { data, error } = await supabase
        .from('leads')
        .select('*')
        .order('created_at', { ascending: false });
      if (!error && data) {
        return data;
      }
    } catch (err) {
      console.warn('Supabase fetch leads failed, using local leads', err);
    }
  }
  return getLocal(STORAGE_KEYS.LEADS, defaultLeads);
}

export async function submitLead(leadData) {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('leads')
      .insert([leadData])
      .select();
    if (error) throw error;
    return data[0];
  }
  const leads = getLocal(STORAGE_KEYS.LEADS, defaultLeads);
  const newLead = {
    ...leadData,
    id: `lead-${Date.now()}`,
    status: 'new',
    created_at: new Date().toISOString()
  };
  leads.unshift(newLead);
  setLocal(STORAGE_KEYS.LEADS, leads);
  return newLead;
}

export async function updateLeadStatus(id, newStatus) {
  if (isSupabaseConfigured()) {
    const { data, error } = await supabase
      .from('leads')
      .update({ status: newStatus })
      .eq('id', id)
      .select();
    if (error) throw error;
    return data[0];
  }
  const leads = getLocal(STORAGE_KEYS.LEADS, defaultLeads);
  const idx = leads.findIndex(l => l.id === id);
  if (idx >= 0) {
    leads[idx].status = newStatus;
    setLocal(STORAGE_KEYS.LEADS, leads);
    return leads[idx];
  }
  return null;
}

// -------------------------------------------------------------
// Image / Asset Upload
// -------------------------------------------------------------
export async function uploadAsset(file) {
  if (isSupabaseConfigured() && supabase) {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${fileExt}`;
    const filePath = `uploads/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from('project-assets')
      .upload(filePath, file);

    if (uploadError) throw uploadError;

    const { data } = supabase.storage
      .from('project-assets')
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  // Local object URL fallback for previewing
  return URL.createObjectURL(file);
}
