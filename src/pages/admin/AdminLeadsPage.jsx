import React, { useState, useEffect } from 'react';
import { 
  Inbox, 
  Search, 
  Phone, 
  Mail, 
  MessageCircle, 
  Building, 
  Calendar, 
  Clock, 
  CheckCircle2, 
  Filter,
  Trash2,
  ExternalLink
} from 'lucide-react';
import { getLeads, updateLeadStatus } from '../../lib/supabaseClient';

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLead, setSelectedLead] = useState(null);

  const loadLeads = async () => {
    setLoading(true);
    try {
      const data = await getLeads();
      setLeads(data);
    } catch (err) {
      console.error('Error fetching leads', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLeads();
  }, []);

  const handleStatusChange = async (leadId, newStatus) => {
    try {
      await updateLeadStatus(leadId, newStatus);
      setLeads(prev => prev.map(l => l.id === leadId ? { ...l, status: newStatus } : l));
      if (selectedLead?.id === leadId) {
        setSelectedLead(prev => ({ ...prev, status: newStatus }));
      }
    } catch (err) {
      alert('Status update failed: ' + err.message);
    }
  };

  const filtered = leads.filter(l => {
    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    const matchesSearch = 
      l.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.phone?.includes(searchTerm) ||
      l.email?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-zinc-800">
        <div>
          <h1 className="text-2xl font-black text-white">Inquiries & Leads Inbox</h1>
          <p className="text-xs text-zinc-400">Incoming proposal submissions from your website</p>
        </div>

        <button
          onClick={loadLeads}
          className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-xs font-bold text-zinc-300 transition-colors self-start sm:self-auto cursor-pointer"
        >
          Refresh Inbox
        </button>
      </div>

      {/* Filters Bar */}
      <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
          <input
            type="text"
            placeholder="Search leads by name, company, phone, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-brand-500"
          />
        </div>

        <div className="flex gap-2">
          {['all', 'new', 'contacted', 'closed'].map(st => (
            <button
              key={st}
              onClick={() => setStatusFilter(st)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold capitalize transition-all cursor-pointer ${
                statusFilter === st 
                  ? 'bg-brand-600 text-white' 
                  : 'bg-zinc-900 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Leads Table */}
      <div className="bg-zinc-900/80 border border-zinc-800 rounded-3xl overflow-hidden">
        {loading ? (
          <div className="p-12 text-center text-xs text-zinc-500">Loading leads...</div>
        ) : filtered.length === 0 ? (
          <div className="p-12 text-center text-xs text-zinc-500">No inquiries found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-zinc-800 text-zinc-400 font-mono text-[11px] bg-zinc-950/40">
                  <th className="py-3.5 px-6">Client / Brand</th>
                  <th className="py-3.5 px-4">Contact</th>
                  <th className="py-3.5 px-4">Budget Tier</th>
                  <th className="py-3.5 px-4">Timeline</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-6 text-right">Instant Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800 text-zinc-300">
                {filtered.map((lead) => (
                  <tr 
                    key={lead.id} 
                    className="hover:bg-zinc-950/50 cursor-pointer"
                    onClick={() => setSelectedLead(lead)}
                  >
                    <td className="py-4 px-6 max-w-xs">
                      <strong className="text-white block font-bold">{lead.name}</strong>
                      <span className="text-[11px] text-zinc-500">{lead.company || 'Direct Founder'}</span>
                    </td>
                    <td className="py-4 px-4">
                      <p className="font-mono text-white">{lead.phone}</p>
                      <span className="text-[11px] text-zinc-500">{lead.email}</span>
                    </td>
                    <td className="py-4 px-4 font-semibold text-emerald-400">
                      {lead.budget || 'Custom'}
                    </td>
                    <td className="py-4 px-4 text-zinc-400">
                      {lead.timeline || 'Flexible'}
                    </td>
                    <td className="py-4 px-4" onClick={(e) => e.stopPropagation()}>
                      <select
                        value={lead.status}
                        onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                        className={`text-[10px] font-bold uppercase rounded-lg px-2 py-1 bg-zinc-950 border border-zinc-700 ${
                          lead.status === 'new' ? 'text-emerald-400 border-emerald-500/30' :
                          lead.status === 'contacted' ? 'text-blue-400 border-blue-500/30' :
                          'text-zinc-400'
                        }`}
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="closed">Closed</option>
                      </select>
                    </td>
                    <td className="py-4 px-6 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-2">
                        <a
                          href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(lead.name)},%20this%20is%20LYF%20ADS%20Bengaluru%20regarding%20your%20inquiry.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-2 rounded-lg bg-green-600/20 text-green-400 hover:bg-green-600 hover:text-white transition-colors"
                          title="WhatsApp Client"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </a>
                        <a
                          href={`tel:${lead.phone}`}
                          className="p-2 rounded-lg bg-zinc-800 text-zinc-300 hover:text-white hover:bg-zinc-700 transition-colors"
                          title="Call"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </a>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Lead Detail Modal / Drawer */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-zinc-900 border border-zinc-700 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-zinc-800">
              <div>
                <h3 className="text-lg font-black text-white">{selectedLead.name}</h3>
                <span className="text-xs text-brand-400 font-semibold">{selectedLead.company || 'Direct Inquiry'}</span>
              </div>
              <button onClick={() => setSelectedLead(null)} className="text-zinc-400 hover:text-white">✕</button>
            </div>

            <div className="space-y-4 text-xs text-zinc-300">
              <div className="grid grid-cols-2 gap-3 bg-zinc-950 p-4 rounded-2xl border border-zinc-800">
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Phone / WhatsApp</span>
                  <strong className="text-white font-mono">{selectedLead.phone}</strong>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Work Email</span>
                  <strong className="text-white">{selectedLead.email}</strong>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Budget</span>
                  <strong className="text-emerald-400">{selectedLead.budget || 'Not specified'}</strong>
                </div>
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono">Timeline</span>
                  <strong className="text-white">{selectedLead.timeline || 'Flexible'}</strong>
                </div>
              </div>

              <div>
                <span className="text-zinc-500 block text-[10px] uppercase font-mono mb-1">Service Needed</span>
                <p className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 font-medium text-white">
                  {selectedLead.service || 'All-In-One Unified Growth'}
                </p>
              </div>

              {selectedLead.notes && (
                <div>
                  <span className="text-zinc-500 block text-[10px] uppercase font-mono mb-1">Client Notes / Bottlenecks</span>
                  <p className="p-3 bg-zinc-950 rounded-xl border border-zinc-800 leading-relaxed">
                    {selectedLead.notes}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={`https://wa.me/${selectedLead.phone.replace(/[^0-9]/g, '')}?text=Hi%20${encodeURIComponent(selectedLead.name)},%20this%20is%20LYF%20ADS%20Bengaluru%20regarding%20your%20inquiry.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 rounded-xl bg-green-600 hover:bg-green-500 text-white font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
              </a>
              <button
                onClick={() => setSelectedLead(null)}
                className="px-5 py-3 rounded-xl bg-zinc-800 text-zinc-300 font-bold text-xs hover:bg-zinc-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
