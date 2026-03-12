import { useState } from 'react';
import axios from 'axios';
import { 
  Search, 
  Globe, 
  Shield, 
  Bug, 
  Key, 
  User, 
  Terminal, 
  AlertCircle, 
  RefreshCw, 
  Download,
  Radar,
  Lock,
  FileText,
  Users
} from 'lucide-react';

export default function Recon() {
  const [domain, setDomain] = useState('');
  const [activeTab, setActiveTab] = useState('subdomains');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [options, setOptions] = useState({
    probeConcurrency: 5,
    findAdmins: true,
    huntShells: true,
    fuzzFiles: true,
    enumUsers: true,
    bruteForce: false,
    bruteUser: 'admin'
  });

  const handleSubdomainSearch = async (e) => {
    e.preventDefault();
    if (!domain) {
      setError('Please enter a domain');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const { data } = await axios.post('/api/recon/subdomains', { domain });
      setResults(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to search subdomains');
    } finally {
      setLoading(false);
    }
  };

  const handleFullRecon = async (e) => {
    e.preventDefault();
    if (!domain) {
      setError('Please enter a domain');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      const { data } = await axios.post('/api/recom/full', { domain, options });
      setResults(data);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to perform reconnaissance');
    } finally {
      setLoading(false);
    }
  };

  const handleTargetScan = async (e, scanType) => {
    e.preventDefault();
    const targetUrl = e.target.elements.url?.value;
    if (!targetUrl) {
      setError('Please enter a target URL');
      return;
    }

    setLoading(true);
    setError(null);
    setResults(null);

    try {
      let endpoint;
      switch (scanType) {
        case 'admin':
          endpoint = '/api/recon/admin';
          break;
        case 'webshell':
          endpoint = '/api/recon/webshell';
          break;
        case 'sensitive':
          endpoint = '/api/recon/sensitive';
          break;
        case 'wp-users':
          endpoint = '/api/recon/wp-users';
          break;
        case 'brute':
          endpoint = '/api/recon/brute';
          break;
        default:
          return;
      }

      const payload = { url: targetUrl };
      if (scanType === 'brute') {
        payload.username = options.bruteUser;
      }

      const { data } = await axios.post(endpoint, payload);
      setResults(data);
    } catch (err) {
      setError(err.response?.data?.error || `Failed to perform ${scanType} scan`);
    } finally {
      setLoading(false);
    }
  };

  const downloadResults = () => {
    if (!results) return;
    
    const dataStr = JSON.stringify(results, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `recon_results_${domain || 'target'}_${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-10 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Radar className="text-red-600" size={36} />
            <span>Recon Tools</span>
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Network reconnaissance and vulnerability scanning.</p>
        </div>
      </div>

      <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-8 shadow-xl">
        {/* Domain Input */}
        <div className="mb-8">
          <label className="text-[10px] text-[var(--text-secondary)] uppercase font-black tracking-widest flex items-center gap-2">
            <Globe size={14} className="text-red-600" />
            Target Domain
          </label>
          <input 
            type="text" 
            placeholder="example.com"
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            className="w-full bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-4 text-[var(--text-primary)] focus:border-red-600 focus:outline-none transition-all font-medium"
          />
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {[
            { id: 'subdomains', label: 'Subdomains', icon: Globe },
            { id: 'full', label: 'Full Recon', icon: Radar },
            { id: 'admin', label: 'Admin Panel', icon: Shield },
            { id: 'webshell', label: 'Webshell', icon: Bug },
            { id: 'sensitive', label: 'Sensitive Files', icon: FileText },
            { id: 'wp-users', label: 'WP Users', icon: Users },
            { id: 'brute', label: 'Brute Force', icon: Key }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-md font-bold text-xs uppercase tracking-wider transition-all flex items-center gap-2 ${
                activeTab === tab.id 
                  ? 'bg-red-600 text-white' 
                  : 'bg-[var(--bg-secondary)] text-[var(--text-secondary)] hover:bg-[var(--bg-primary)]'
              }`}
            >
              <tab.icon size={14} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === 'subdomains' && (
          <form onSubmit={handleSubdomainSearch} className="space-y-6">
            <div className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-6">
              <h3 className="text-lg font-black text-[var(--text-primary)] mb-4">Subdomain Discovery</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                Search for subdomains using crt.sh certificate transparency logs
              </p>
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:opacity-90 disabled:opacity-50 text-white font-black uppercase tracking-widest text-xs py-5 transition-all shadow-lg flex items-center justify-center space-x-3 active:scale-[0.99]"
            >
              {loading ? <RefreshCw size={18} className="animate-spin" /> : <Search size={18} />}
              <span>{loading ? 'Searching...' : 'Search Subdomains'}</span>
            </button>
          </form>
        )}

        {activeTab === 'full' && (
          <form onSubmit={handleFullRecon} className="space-y-6">
            <div className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-6">
              <h3 className="text-lg font-black text-[var(--text-primary)] mb-4">Full Reconnaissance</h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                Complete reconnaissance including subdomain discovery, live probing, and vulnerability scanning
              </p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">Probe Concurrency</label>
                  <input 
                    type="number" 
                    min="1" 
                    max="20" 
                    value={options.probeConcurrency}
                    onChange={(e) => setOptions({...options, probeConcurrency: parseInt(e.target.value)})}
                    className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-3 text-[var(--text-primary)] focus:border-red-600 focus:outline-none transition-all font-medium"
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">Brute Force User</label>
                  <input 
                    type="text" 
                    value={options.bruteUser}
                    onChange={(e) => setOptions({...options, bruteUser: e.target.value})}
                    className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-3 text-[var(--text-primary)] focus:border-red-600 focus:outline-none transition-all font-medium"
                  />
                </div>
              </div>
              
              <div className="space-y-3 mt-4">
                {[
                  { key: 'findAdmins', label: 'Find Admin Panels' },
                  { key: 'huntShells', label: 'Hunt Webshells' },
                  { key: 'fuzzFiles', label: 'Fuzz Sensitive Files' },
                  { key: 'enumUsers', label: 'Enumerate WP Users' },
                  { key: 'bruteForce', label: 'Brute Force Login' }
                ].map(option => (
                  <label key={option.key} className="flex items-center gap-2 cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={options[option.key]}
                      onChange={(e) => setOptions({...options, [option.key]: e.target.checked})}
                      className="w-4 h-4 text-red-600 bg-[var(--bg-secondary)] border-[var(--border-color)] rounded focus:ring-red-500"
                    />
                    <span className="text-sm text-[var(--text-primary)]">{option.label}</span>
                  </label>
                ))}
              </div>
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:opacity-90 disabled:opacity-50 text-white font-black uppercase tracking-widest text-xs py-5 transition-all shadow-lg flex items-center justify-center space-x-3 active:scale-[0.99]"
            >
              {loading ? <RefreshCw size={18} className="animate-spin" /> : <Radar size={18} />}
              <span>{loading ? 'Scanning...' : 'Start Full Recon'}</span>
            </button>
          </form>
        )}

        {['admin', 'webshell', 'sensitive', 'wp-users', 'brute'].includes(activeTab) && (
          <form onSubmit={(e) => handleTargetScan(e, activeTab)} className="space-y-6">
            <div className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-6">
              <h3 className="text-lg font-black text-[var(--text-primary)] mb-4 capitalize">
                {activeTab === 'admin' && 'Admin Panel Finder'}
                {activeTab === 'webshell' && 'Webshell Hunter'}
                {activeTab === 'sensitive' && 'Sensitive Files Fuzzer'}
                {activeTab === 'wp-users' && 'WordPress User Enumeration'}
                {activeTab === 'brute' && 'Login Brute Force'}
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                {activeTab === 'admin' && 'Search for common admin panel paths'}
                {activeTab === 'webshell' && 'Hunt for potential webshell backdoors'}
                {activeTab === 'sensitive' && 'Fuzz for sensitive file exposures'}
                {activeTab === 'wp-users' && 'Enumerate WordPress users via REST API'}
                {activeTab === 'brute' && 'Attempt brute force login with common credentials'}
              </p>
              
              <div className="space-y-2">
                <label className="text-xs font-bold text-[var(--text-secondary)] uppercase tracking-wider">Target URL</label>
                <input 
                  type="url" 
                  name="url"
                  placeholder="https://example.com"
                  className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-3 text-[var(--text-primary)] focus:border-red-600 focus:outline-none transition-all font-medium"
                />
              </div>
            </div>
            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-red-600 hover:opacity-90 disabled:opacity-50 text-white font-black uppercase tracking-widest text-xs py-5 transition-all shadow-lg flex items-center justify-center space-x-3 active:scale-[0.99]"
            >
              {loading ? <RefreshCw size={18} className="animate-spin" /> : <Search size={18} />}
              <span>{loading ? 'Scanning...' : 'Start Scan'}</span>
            </button>
          </form>
        )}
      </div>

      {/* Error Message */}
      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 p-6 flex items-center gap-4 text-red-500 animate-in fade-in zoom-in-95">
          <AlertCircle className="shrink-0" size={24} />
          <p className="font-bold text-sm">{error}</p>
        </div>
      )}

      {/* Results */}
      {results && (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-[var(--text-primary)] uppercase tracking-tighter flex items-center gap-2">
              <Terminal size={20} className="text-red-600" />
              Scan Results
            </h3>
            <button 
              onClick={downloadResults}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md flex items-center gap-2 text-sm font-bold transition-colors"
            >
              <Download size={16} />
              Download
            </button>
          </div>
          
          <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 overflow-x-auto">
            <pre className="text-xs text-[var(--text-primary)] whitespace-pre-wrap">
              {JSON.stringify(results, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}