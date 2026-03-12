import { useState } from 'react';
import axios from 'axios';
import { Server, Globe, Shield, Activity, MapPin, Network } from 'lucide-react';

export default function CheckHost() {
  const [host, setHost] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!host) return;
    
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const { data: result } = await axios.post('/api/check-host/ip', { host });
      if (result.error) throw new Error(result.error);
      setData(result);
    } catch (err) {
      setError(err.message || 'Failed to check host');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
           <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Server className="text-[var(--accent-color)]" size={36} />
            Host Intelligence
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Deep analysis of IP addresses and domains.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="relative flex">
        <div className="relative flex-1">
            <Activity className="absolute left-5 top-1/2 -translate-y-1/2 text-[var(--text-secondary)]" size={20} />
            <input 
              type="text" 
              placeholder="Enter Domain or IP (e.g., google.com)" 
              className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] p-5 pl-14 focus:outline-none focus:border-[var(--accent-color)] transition-all font-medium"
              value={host}
              onChange={(e) => setHost(e.target.value)}
            />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="bg-[var(--accent-color)] hover:opacity-90 text-white px-8 font-black uppercase tracking-widest text-xs transition-all disabled:opacity-50 disabled:cursor-not-allowed border-2 border-[var(--accent-color)]"
        >
          {loading ? 'Scanning...' : 'Analyze'}
        </button>
      </form>

      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold text-sm">
          {error}
        </div>
      )}

      {data && (
        <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500">
          <div className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-6 flex items-center gap-4">
             <div className="bg-[var(--bg-secondary)] p-3 border border-[var(--border-color)]">
                <Globe className="text-[var(--accent-color)]" size={24} />
             </div>
             <div>
                 <div className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest">Target Host</div>
                 <div className="text-2xl font-black text-[var(--text-primary)] tracking-tight">{data.host}</div>
             </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            {data.providers.map((provider, idx) => (
              <div key={idx} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] hover:border-[var(--accent-color)] transition-all group">
                <div className="p-6 border-b-2 border-[var(--border-color)] bg-[var(--bg-secondary)] flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Shield className="text-[var(--accent-color)]" size={20} />
                    <h3 className="font-black text-sm uppercase tracking-wider text-[var(--text-primary)]">{provider.provider}</h3>
                  </div>
                  <div className="w-2 h-2 bg-[var(--accent-color)] opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                
                <div className="p-6 space-y-4">
                  {Object.entries(provider.data).map(([key, value]) => (
                    <div key={key} className="flex justify-between items-center text-sm group/item">
                       <span className="text-[var(--text-secondary)] font-bold uppercase text-[10px] tracking-wider">{key}</span>
                       <span className="text-[var(--text-primary)] font-mono text-right truncate ml-4 border-b border-transparent group-hover/item:border-[var(--accent-color)] transition-colors" title={value}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {data.providers.length === 0 && (
            <div className="text-center p-12 bg-[var(--bg-secondary)] border-2 border-[var(--border-color)]">
              <Network className="mx-auto text-[var(--text-secondary)] mb-4" size={48} />
              <p className="text-[var(--text-primary)] font-bold uppercase tracking-widest text-sm">No detailed provider info found.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
