
import React, { useState, useEffect, useMemo } from 'react';
import { Lead, ExternalLink } from '../../types';
import { storageService } from '../../storageService';

const Dashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'leads' | 'links' | 'integrations'>('leads');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [links, setLinks] = useState<ExternalLink[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDiscoverCall, setFilterDiscoverCall] = useState<'all' | 'yes' | 'no'>('all');
  const [copySuccess, setCopySuccess] = useState<string | null>(null);
  const [linkSuccess, setLinkSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const [newLink, setNewLink] = useState({ title: '', url: '' });

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [leadsData, linksData] = await Promise.all([
        storageService.getLeads(),
        storageService.getLinks()
      ]);
      setLeads(leadsData);
      setLinks(linksData);
    } catch (err) {
      console.error('Data fetch failed');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = 
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.workDetails.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesFilter = 
        filterDiscoverCall === 'all' || 
        (filterDiscoverCall === 'yes' && lead.discoverCall) ||
        (filterDiscoverCall === 'no' && !lead.discoverCall);

      return matchesSearch && matchesFilter;
    });
  }, [leads, searchTerm, filterDiscoverCall]);

  const handleDeleteLead = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await storageService.deleteLead(id);
        setLeads(leads.filter(l => l.id !== id));
      } catch (err) {
        alert('Failed to delete lead from storage.');
      }
    }
  };

  const handleAddLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLink.title || !newLink.url) return;
    let finalUrl = newLink.url;
    if (!/^https?:\/\//i.test(finalUrl)) finalUrl = 'https://' + finalUrl;

    try {
      const created = await storageService.saveLink({ title: newLink.title, url: finalUrl });
      if (created) {
        setLinks([...links, created]);
        setNewLink({ title: '', url: '' });
        setLinkSuccess(true);
        setTimeout(() => setLinkSuccess(false), 3000);
      }
    } catch (err) {
      alert('Failed to save connection.');
    }
  };

  const handleDeleteLink = async (id: string) => {
    try {
      await storageService.deleteLink(id);
      setLinks(links.filter(l => l.id !== id));
    } catch (err) {
      alert('Failed to delete connection.');
    }
  };

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(type);
    setTimeout(() => setCopySuccess(null), 2000);
  };

  const publicFormUrl = `${window.location.origin}${window.location.pathname}#/form`;
  const embedCode = `<iframe src="${publicFormUrl}" width="100%" height="800px" frameborder="0"></iframe>`;

  const exportToCSV = () => {
    const headers = ['Name', 'Email', 'Budget', 'Work Details', 'Discover Call', 'Date'];
    const rows = filteredLeads.map(l => [
      `"${l.name.replace(/"/g, '""')}"`,
      l.email,
      l.budget,
      `"${l.workDetails.replace(/"/g, '""')}"`,
      l.discoverCall ? 'Yes' : 'No',
      new Date(l.timestamp).toLocaleString()
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `nexus_leads_${new Date().toISOString().split('T')[0]}.csv`);
    link.click();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-in">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 leading-tight">Administrative Dashboard</h1>
          <p className="text-gray-500 font-medium">Enterprise Data Control Panel</p>
        </div>
        <div className="flex gap-1 bg-gray-100 p-1 rounded-xl">
          {['leads', 'links', 'integrations'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-6 py-2 rounded-lg font-bold transition-all text-sm capitalize ${activeTab === tab ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-24 space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-gray-400 font-semibold uppercase tracking-widest text-xs">Syncing Local Records...</p>
        </div>
      ) : (
        <>
          {activeTab === 'leads' && (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200 bg-gray-50/50 flex flex-col md:flex-row gap-4 items-center">
                <div className="relative flex-grow w-full md:w-auto">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-400 text-sm">🔍</span>
                  <input
                    type="text"
                    placeholder="Search name, email, or details..."
                    className="pl-9 w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
                <div className="w-full md:w-48">
                  <select
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none bg-white font-medium"
                    value={filterDiscoverCall}
                    onChange={(e) => setFilterDiscoverCall(e.target.value as any)}
                  >
                    <option value="all">Discovery: All</option>
                    <option value="yes">Discovery: Yes</option>
                    <option value="no">Discovery: No</option>
                  </select>
                </div>
                <button
                  onClick={exportToCSV}
                  className="w-full md:w-auto px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-bold shadow-sm flex items-center justify-center"
                >
                  <span className="mr-2">💾</span> Export CSV
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-gray-50 text-xs font-bold text-gray-500 uppercase tracking-wider">
                    <tr>
                      <th className="px-6 py-4">Name</th>
                      <th className="px-6 py-4">Email</th>
                      <th className="px-6 py-4">Budget</th>
                      <th className="px-6 py-4">Work Details</th>
                      <th className="px-6 py-4 text-center">Discover Call</th>
                      <th className="px-6 py-4">Date</th>
                      <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredLeads.length > 0 ? (
                      filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-gray-50/80 transition-colors">
                          <td className="px-6 py-4">
                            <div className="font-bold text-gray-900">{lead.name}</div>
                          </td>
                          <td className="px-6 py-4">
                            <div className="text-sm text-gray-600 font-medium">{lead.email}</div>
                          </td>
                          <td className="px-6 py-4">
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 whitespace-nowrap">
                              {lead.budget}
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <p className="text-sm text-gray-500 line-clamp-1 max-w-xs">{lead.workDetails}</p>
                          </td>
                          <td className="px-6 py-4 text-center">
                            {lead.discoverCall ? (
                              <span className="text-green-600 font-black text-sm">YES</span>
                            ) : (
                              <span className="text-gray-300 font-medium">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400 font-medium">
                            {new Date(lead.timestamp).toLocaleDateString()}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <button 
                              onClick={() => handleDeleteLead(lead.id)} 
                              className="text-gray-300 hover:text-red-500 transition-colors p-2"
                              title="Delete Lead"
                            >
                              🗑️
                            </button>
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr><td colSpan={7} className="px-6 py-20 text-center text-gray-400 italic">No lead records found matching your criteria.</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'links' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
              <div className="lg:col-span-1 bg-white p-8 rounded-3xl border border-gray-200 shadow-sm h-fit sticky top-24">
                <h3 className="text-xl font-bold mb-2">Register Partner</h3>
                <p className="text-sm text-gray-500 mb-6 font-medium">Add external connections to your homepage network.</p>
                
                {linkSuccess && (
                  <div className="mb-6 p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm font-bold animate-bounce flex items-center">
                    <span className="mr-2">✓</span> Connection Registered Successfully
                  </div>
                )}

                <form onSubmit={handleAddLink} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Display Name</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                      placeholder="e.g. Acme Marketing"
                      value={newLink.title}
                      onChange={(e) => setNewLink({ ...newLink, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-400 mb-2 uppercase tracking-widest">Website URL</label>
                    <input
                      type="text"
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                      placeholder="www.acme.com"
                      value={newLink.url}
                      onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                    />
                  </div>
                  <button type="submit" className="w-full py-4 bg-gray-900 text-white font-extrabold rounded-xl hover:bg-black transition-all shadow-xl shadow-blue-900/10">
                    Add Connection
                  </button>
                </form>
              </div>

              <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold">Active Partners ({links.length})</h3>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Network Overview</p>
                </div>
                
                {links.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {links.map((link) => {
                      // Try to parse hostname for favicon
                      let hostname = '';
                      try {
                        hostname = new URL(link.url.startsWith('http') ? link.url : 'https://' + link.url).hostname;
                      } catch(e) { hostname = 'nexus.cloud'; }
                      
                      return (
                        <div key={link.id} className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm flex items-center gap-4 group hover:border-blue-400 hover:shadow-md transition-all">
                          <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center border border-gray-100 flex-shrink-0">
                            <img 
                              src={`https://www.google.com/s2/favicons?domain=${hostname}&sz=64`} 
                              alt="icon" 
                              className="w-8 h-8 rounded-md"
                              onError={(e) => { (e.target as HTMLImageElement).src = 'https://www.google.com/s2/favicons?domain=google.com&sz=64' }}
                            />
                          </div>
                          <div className="flex-grow overflow-hidden">
                            <h4 className="font-extrabold text-gray-900 truncate leading-tight">{link.title}</h4>
                            <p className="text-xs text-blue-500 truncate font-semibold mt-0.5">{hostname}</p>
                          </div>
                          <button 
                            onClick={() => handleDeleteLink(link.id)} 
                            className="text-gray-300 hover:text-red-500 p-2 opacity-0 group-hover:opacity-100 transition-all transform hover:scale-110"
                            title="Remove Connection"
                          >
                            🗑️
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-white p-20 rounded-3xl border border-dashed border-gray-300 text-center">
                    <div className="text-4xl mb-4 opacity-50">🌐</div>
                    <p className="text-gray-400 font-bold uppercase tracking-widest text-xs">No active connections registered in your network.</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="max-w-3xl mx-auto space-y-8 animate-fade-in">
              <div className="bg-white p-10 rounded-3xl border border-gray-200 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-50 rounded-bl-full -z-10 opacity-60"></div>
                <h3 className="text-2xl font-black text-gray-900 mb-2">Inquiry Integration</h3>
                <p className="text-gray-500 font-medium mb-10">Deploy your lead capture form across the web.</p>
                
                <div className="space-y-10">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-gray-800">Public Portal Link</h4>
                      <span className="text-[10px] font-black bg-blue-600 text-white px-2 py-0.5 rounded uppercase tracking-tighter">Instant</span>
                    </div>
                    <div className="flex gap-2">
                      <input type="text" readOnly value={publicFormUrl} className="flex-grow px-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono text-gray-500 outline-none" />
                      <button onClick={() => handleCopy(publicFormUrl, 'link')} className="px-8 py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-700 shadow-lg active:scale-95 transition-all">
                        {copySuccess === 'link' ? 'COPIED' : 'COPY'}
                      </button>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h4 className="font-bold text-gray-800">Embed Snippet</h4>
                      <span className="text-[10px] font-black bg-gray-900 text-white px-2 py-0.5 rounded uppercase tracking-tighter">Pro</span>
                    </div>
                    <pre className="p-5 bg-gray-900 text-blue-200 rounded-2xl text-[10px] font-mono leading-relaxed overflow-x-auto border-4 border-gray-800">
                      {embedCode}
                    </pre>
                    <button onClick={() => handleCopy(embedCode, 'embed')} className="w-full py-4 bg-gray-100 text-gray-900 rounded-xl font-black hover:bg-gray-200 transition-all border border-gray-200">
                      {copySuccess === 'embed' ? 'SNIPPET COPIED' : 'COPY HTML CODE'}
                    </button>
                  </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-gray-100 flex items-start gap-4 text-blue-800">
                  <div className="text-2xl">💡</div>
                  <p className="text-sm font-medium leading-relaxed">
                    <strong>Technical Note:</strong> Both the link and the embed code will sync leads directly back to this dashboard in real-time.
                  </p>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Dashboard;
