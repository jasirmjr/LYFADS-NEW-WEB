import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Trash2, 
  Edit, 
  Search, 
  X, 
  Upload, 
  Sparkles, 
  Check, 
  CheckCircle2, 
  ArrowRight,
  Eye,
  ExternalLink
} from 'lucide-react';
import { getCaseStudies, saveCaseStudy, deleteCaseStudy, uploadAsset } from '../../lib/supabaseClient';

export default function AdminWorkPage() {
  const [works, setWorks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Form State
  const initialForm = {
    id: '',
    title: '',
    client: '',
    industry: 'Real Estate',
    location: 'Bengaluru, Karnataka',
    pillar: 'Full-Stack',
    featured: false,
    hero_metric: '3.5x ROAS',
    secondary_metric: '₹25L GMV Scaled',
    timeline: '60 Days Execution',
    cover_image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&w=1200&q=80',
    tags: 'Shopify 2.0, Meta Ads, UGC Reels',
    problem: '',
    what_we_did: '',
    results_json: '[{"label":"ROAS","value":"3.5x","change":"+120%"},{"label":"Page Speed","value":"1.1s","change":"-65%"}]',
    testimonial_quote: '',
    testimonial_author: '',
    testimonial_role: '',
    testimonial_company: ''
  };

  const [form, setForm] = useState(initialForm);

  const loadData = async () => {
    setLoading(true);
    try {
      const data = await getCaseStudies();
      setWorks(data);
    } catch (err) {
      console.error('Error fetching work', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreateModal = () => {
    setEditingItem(null);
    setForm({
      ...initialForm,
      id: `project-${Date.now()}`
    });
    setModalOpen(true);
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setForm({
      id: item.id,
      title: item.title || '',
      client: item.client || '',
      industry: item.industry || 'Real Estate',
      location: item.location || 'Bengaluru, Karnataka',
      pillar: item.pillar || 'Full-Stack',
      featured: Boolean(item.featured),
      hero_metric: item.heroMetric || item.hero_metric || '',
      secondary_metric: item.secondaryMetric || item.secondary_metric || '',
      timeline: item.timeline || '',
      cover_image: item.coverImage || item.cover_image || '',
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : (item.tags || ''),
      problem: item.problem || '',
      what_we_did: Array.isArray(item.whatWeDid) ? item.whatWeDid.join('\n') : (Array.isArray(item.what_we_did) ? item.what_we_did.join('\n') : (item.what_we_did || '')),
      results_json: typeof item.results === 'object' ? JSON.stringify(item.results) : (item.results_json || '[]'),
      testimonial_quote: item.testimonial?.quote || '',
      testimonial_author: item.testimonial?.author || '',
      testimonial_role: item.testimonial?.role || '',
      testimonial_company: item.testimonial?.company || ''
    });
    setModalOpen(true);
  };

  const handleImageFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadingImage(true);
      try {
        const publicUrl = await uploadAsset(file);
        setForm(prev => ({ ...prev, cover_image: publicUrl }));
      } catch (err) {
        alert('Image upload failed: ' + err.message);
      } finally {
        setUploadingImage(false);
      }
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this case study?')) {
      try {
        await deleteCaseStudy(id);
        await loadData();
      } catch (err) {
        alert('Delete failed: ' + err.message);
      }
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      let parsedResults = [];
      try {
        parsedResults = JSON.parse(form.results_json);
      } catch (e) {
        parsedResults = [{ label: 'Metric', value: form.hero_metric, change: '+100%' }];
      }

      const tagsArray = form.tags.split(',').map(t => t.trim()).filter(Boolean);
      const whatWeDidArray = form.what_we_did.split('\n').map(l => l.trim()).filter(Boolean);

      const payload = {
        id: form.id || `project-${Date.now()}`,
        title: form.title,
        client: form.client,
        industry: form.industry,
        location: form.location,
        pillar: form.pillar,
        featured: form.featured,
        hero_metric: form.hero_metric,
        heroMetric: form.hero_metric, // compatibility with existing components
        secondary_metric: form.secondary_metric,
        secondaryMetric: form.secondary_metric,
        timeline: form.timeline,
        cover_image: form.cover_image,
        coverImage: form.cover_image,
        tags: tagsArray,
        problem: form.problem,
        what_we_did: whatWeDidArray,
        whatWeDid: whatWeDidArray,
        results: parsedResults,
        testimonial: form.testimonial_quote ? {
          quote: form.testimonial_quote,
          author: form.testimonial_author,
          role: form.testimonial_role,
          company: form.testimonial_company
        } : null
      };

      await saveCaseStudy(payload);
      setModalOpen(false);
      await loadData();
    } catch (err) {
      alert('Save failed: ' + err.message);
    } finally {
      setSaving(false);
    }
  };

  const filtered = works.filter(w => 
    w.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.client?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    w.industry?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-2xl font-black text-white">Case Studies & Portfolio</h1>
          <p className="text-xs text-zinc-400">Add, edit, and publish verified client proof</p>
        </div>

        <button
          onClick={openCreateModal}
          className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-lg shadow-brand-600/30 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Case Study</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
        <input
          type="text"
          placeholder="Search by client, title, or industry..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
        />
      </div>

      {/* Table / List */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-3xl overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-zinc-500">Loading case studies...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-zinc-500">No case studies found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-mono text-[11px] bg-zinc-950/40">
                  <th className="py-3.5 px-6">Case Study</th>
                  <th className="py-3.5 px-4">Industry</th>
                  <th className="py-3.5 px-4">Pillar</th>
                  <th className="py-3.5 px-4">Hero Metric</th>
                  <th className="py-3.5 px-4">Featured</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {filtered.map((w) => (
                  <tr key={w.id} className="hover:bg-zinc-950/40">
                    <td className="py-4 px-6 max-w-sm">
                      <div className="flex items-center gap-3">
                        <img 
                          src={w.coverImage || w.cover_image} 
                          alt={w.title}
                          className="w-12 h-10 rounded-lg object-cover bg-zinc-800 shrink-0" 
                        />
                        <div className="min-w-0">
                          <h4 className="text-white font-bold truncate">{w.title}</h4>
                          <span className="text-[11px] text-zinc-500 block">{w.client}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4 font-medium">{w.industry}</td>
                    <td className="py-4 px-4">
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-zinc-800 text-zinc-300 font-mono">
                        {w.pillar}
                      </span>
                    </td>
                    <td className="py-4 px-4 font-bold text-emerald-400">
                      {w.heroMetric || w.hero_metric}
                    </td>
                    <td className="py-4 px-4">
                      {w.featured ? (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                          Featured
                        </span>
                      ) : (
                        <span className="text-zinc-600 text-[11px]">—</span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(w)}
                          className="p-2 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDelete(w.id)}
                          className="p-2 rounded-lg bg-zinc-800 text-rose-400 hover:bg-rose-500/20 transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-900 border border-zinc-700 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 my-8">
            
            <div className="flex items-center justify-between pb-4 border-b border-zinc-800">
              <h3 className="text-lg font-black text-white">
                {editingItem ? 'Edit Case Study' : 'Create New Case Study'}
              </h3>
              <button
                onClick={() => setModalOpen(false)}
                className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Project Slug / ID *</label>
                  <input
                    type="text"
                    required
                    value={form.id}
                    onChange={(e) => setForm({...form, id: e.target.value.toLowerCase().replace(/\s+/g, '-')})}
                    placeholder="e.g. apex-luxury-villas"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Client Name *</label>
                  <input
                    type="text"
                    required
                    value={form.client}
                    onChange={(e) => setForm({...form, client: e.target.value})}
                    placeholder="e.g. Apex Living"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">Case Study Headline Title *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({...form, title: e.target.value})}
                  placeholder="e.g. Generating ₹32 Crore in Luxury Villa Sales via Cinema Walkthroughs & Ads"
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Industry</label>
                  <select
                    value={form.industry}
                    onChange={(e) => setForm({...form, industry: e.target.value})}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  >
                    <option>Real Estate</option>
                    <option>D2C & E-Commerce</option>
                    <option>Healthcare & Clinics</option>
                    <option>Education</option>
                    <option>Hospitality</option>
                    <option>B2B SaaS</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Pillar</label>
                  <select
                    value={form.pillar}
                    onChange={(e) => setForm({...form, pillar: e.target.value})}
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  >
                    <option>Full-Stack</option>
                    <option>Build</option>
                    <option>Create</option>
                    <option>Grow</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Featured on Homepage?</label>
                  <div className="pt-1.5 flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="feat"
                      checked={form.featured}
                      onChange={(e) => setForm({...form, featured: e.target.checked})}
                      className="w-4 h-4 rounded text-brand-600"
                    />
                    <label htmlFor="feat" className="text-xs text-zinc-300">Featured Card</label>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Hero Metric (Highlight) *</label>
                  <input
                    type="text"
                    required
                    value={form.hero_metric}
                    onChange={(e) => setForm({...form, hero_metric: e.target.value})}
                    placeholder="e.g. 3.8x Meta ROAS"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-emerald-400 font-bold"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Secondary Metric</label>
                  <input
                    type="text"
                    value={form.secondary_metric}
                    onChange={(e) => setForm({...form, secondary_metric: e.target.value})}
                    placeholder="e.g. ₹48L Monthly GMV"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-zinc-300 block mb-1">Timeline</label>
                  <input
                    type="text"
                    value={form.timeline}
                    onChange={(e) => setForm({...form, timeline: e.target.value})}
                    placeholder="e.g. 60 Days Execution"
                    className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                </div>
              </div>

              {/* Cover Image URL / Upload */}
              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">Cover Image</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    value={form.cover_image}
                    onChange={(e) => setForm({...form, cover_image: e.target.value})}
                    placeholder="https://images.unsplash.com/..."
                    className="flex-1 bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  />
                  <label className="px-3.5 py-2 rounded-xl bg-zinc-800 border border-zinc-700 hover:bg-zinc-700 text-xs font-bold text-zinc-300 flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload'}</span>
                    <input type="file" accept="image/*" onChange={handleImageFileChange} className="hidden" />
                  </label>
                </div>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">Tags (Comma-separated)</label>
                <input
                  type="text"
                  value={form.tags}
                  onChange={(e) => setForm({...form, tags: e.target.value})}
                  placeholder="Shopify 2.0, Meta Ads, UGC Reels, Full-Stack"
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">The Problem / Challenge *</label>
                <textarea
                  rows="3"
                  required
                  value={form.problem}
                  onChange={(e) => setForm({...form, problem: e.target.value})}
                  placeholder="Explain the client's initial bottleneck, high CAC, or slow page loads..."
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                ></textarea>
              </div>

              <div>
                <label className="text-xs font-semibold text-zinc-300 block mb-1">What We Did (One bullet point per line)</label>
                <textarea
                  rows="4"
                  value={form.what_we_did}
                  onChange={(e) => setForm({...form, what_we_did: e.target.value})}
                  placeholder="Engineered bespoke React landing page&#10;Shot 12 UGC Reels in Bengaluru studio&#10;Restructured Meta ad account to Advantage+"
                  className="w-full bg-zinc-950 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                ></textarea>
              </div>

              {/* Testimonial Section */}
              <div className="p-4 rounded-2xl bg-zinc-950 border border-zinc-800 space-y-3">
                <span className="text-xs font-bold text-brand-400 block uppercase">Client Testimonial (Optional)</span>
                <div>
                  <textarea
                    rows="2"
                    value={form.testimonial_quote}
                    onChange={(e) => setForm({...form, testimonial_quote: e.target.value})}
                    placeholder="Client feedback quote..."
                    className="w-full bg-zinc-900 border border-zinc-700 rounded-xl px-3.5 py-2 text-xs text-white"
                  ></textarea>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <input
                    type="text"
                    value={form.testimonial_author}
                    onChange={(e) => setForm({...form, testimonial_author: e.target.value})}
                    placeholder="Author Name"
                    className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={form.testimonial_role}
                    onChange={(e) => setForm({...form, testimonial_role: e.target.value})}
                    placeholder="Role (e.g. CMO)"
                    className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-white"
                  />
                  <input
                    type="text"
                    value={form.testimonial_company}
                    onChange={(e) => setForm({...form, testimonial_company: e.target.value})}
                    placeholder="Company"
                    className="bg-zinc-900 border border-zinc-700 rounded-xl px-3 py-1.5 text-xs text-white"
                  />
                </div>
              </div>

              {/* Actions */}
              <div className="pt-4 border-t border-zinc-800 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-zinc-800 text-zinc-300 text-xs font-bold hover:bg-zinc-700"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-xs font-bold shadow-md shadow-brand-600/30 flex items-center gap-1.5 cursor-pointer"
                >
                  <span>{saving ? 'Saving...' : 'Save Case Study'}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
