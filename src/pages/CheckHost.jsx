import { useState } from 'react';
import axios from 'axios';
import { Server, Globe, Shield } from 'lucide-react';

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
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold">Host Checker</h2>
        <p className="text-gray-400">Get IP Information and Provider Details</p>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <input 
          type="text" 
          placeholder="Enter Domain or IP (e.g., google.com)" 
          className="w-full bg-gray-950 border border-gray-800 text-white p-4 pr-32 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-600 focus:border-transparent transition-all shadow-lg font-mono"
          value={host}
          onChange={(e) => setHost(e.target.value)}
        />
        <button 
          type="submit" 
          disabled={loading}
          className="absolute right-2 top-2 bottom-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {loading ? 'Checking...' : 'Check'}
        </button>
      </form>

      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg text-center">{error}</div>}

      {data && (
        <div className="space-y-6">
          <div className="flex items-center space-x-3 text-xl font-bold text-indigo-400">
             <Globe size={24} />
             <span>Results for: {data.host}</span>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {data.providers.map((provider, idx) => (
              <div key={idx} className="bg-gray-950 border border-gray-800 rounded-xl p-6 hover:border-indigo-500/50 transition-all">
                <div className="flex items-center space-x-3 mb-4 pb-4 border-b border-gray-800">
                  <Shield className="text-indigo-500" size={20} />
                  <h3 className="font-bold text-lg">{provider.provider}</h3>
                </div>
                
                <div className="space-y-3">
                  {Object.entries(provider.data).map(([key, value]) => (
                    <div key={key} className="flex justify-between text-sm">
                       <span className="text-gray-500">{key}:</span>
                       <span className="text-gray-200 font-mono text-right truncate ml-4" title={value}>{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {data.providers.length === 0 && (
            <div className="text-center text-gray-500 py-10 bg-gray-950 rounded-xl border border-gray-800">
              No detailed provider info found.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
