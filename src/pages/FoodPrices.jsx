import { useState, useEffect } from 'react';
import axios from 'axios';
import { ShoppingCart, MapPin, TrendingUp, TrendingDown, Minus, Info } from 'lucide-react';

export default function FoodPrices() {
  const [prices, setFoodPrices] = useState([]);
  const [provinces, setProvinces] = useState([]);
  const [selectedProvince, setSelectedProvince] = useState('');
  const [level, setLevel] = useState(1); // 1: Nasional, 2: Provinsi
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchProvinces();
    fetchPrices();
  }, []);

  const fetchProvinces = async () => {
    try {
      const { data } = await axios.get('/api/finance/provinces');
      setProvinces(data);
    } catch (err) {
      console.error('Failed to fetch provinces');
    }
  };

  const fetchPrices = async (provId = '', lvl = 1) => {
    setLoading(true);
    setError(null);
    try {
      const { data } = await axios.get(`/api/finance/food-prices?province_id=${provId}&level_harga_id=${lvl}`);
      setFoodPrices(data);
    } catch (err) {
      setError('Failed to fetch food prices');
    } finally {
      setLoading(false);
    }
  };

  const handleProvinceChange = (e) => {
    const val = e.target.value;
    setSelectedProvince(val);
    const newLevel = val === '' ? 1 : 2;
    setLevel(newLevel);
    fetchPrices(val, newLevel);
  };

  const formatCurrency = (val) => {
    if (!val) return 'N/A';
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
             <ShoppingCart className="text-emerald-600" size={36} />
             Food Prices
           </h2>
           <p className="text-[var(--text-secondary)] font-medium mt-1">Daily strategic food commodity prices (Bapanas).</p>
        </div>
        
        <div className="flex items-center w-full md:w-auto bg-[var(--bg-primary)] border-2 border-[var(--border-color)]">
            <div className="bg-[var(--bg-secondary)] px-4 py-3 border-r-2 border-[var(--border-color)]">
                <MapPin className="text-[var(--text-secondary)]" size={20} />
            </div>
            <select 
              className="bg-[var(--bg-primary)] text-[var(--text-primary)] font-bold px-4 py-3 focus:outline-none cursor-pointer flex-1 md:w-64 appearance-none"
              value={selectedProvince}
              onChange={handleProvinceChange}
            >
              <option value="">Nasional (Rata-rata)</option>
              {provinces.map(p => (
                <option key={p.id} value={p.id}>{p.nama}</option>
              ))}
            </select>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-20 flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent animate-spin" />
          <span className="font-black uppercase tracking-widest text-xs">Loading Prices</span>
        </div>
      ) : error ? (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold">{error}</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {prices.map((item) => (
            <div key={item.id} className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] p-5 hover:border-emerald-600 transition-all group">
              <div className="flex items-start justify-between mb-4">
                <div className="bg-[var(--bg-secondary)] p-3 border-2 border-[var(--border-color)] group-hover:border-emerald-600/30 transition-colors">
                  <img src={item.background} alt={item.name} className="w-10 h-10 object-contain" />
                </div>
                <div className={`flex items-center gap-1 px-2 py-1 text-[10px] font-black uppercase tracking-widest ${
                  item.gap_change === 'up' ? 'text-red-500 bg-red-500/10' : 
                  item.gap_change === 'down' ? 'text-emerald-500 bg-emerald-500/10' : 
                  'text-gray-500 bg-gray-500/10'
                }`}>
                  {item.gap_change === 'up' ? <TrendingUp size={12} /> : 
                   item.gap_change === 'down' ? <TrendingDown size={12} /> : 
                   <Minus size={12} />}
                  {item.gap_percentage}%
                </div>
              </div>
              
              <h3 className="font-black text-lg text-[var(--text-primary)] leading-tight mb-1 uppercase tracking-tighter">
                {item.name}
              </h3>
              <p className="text-[var(--text-secondary)] text-[10px] font-bold uppercase tracking-widest mb-4">
                Per {item.satuan}
              </p>
              
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest mb-1">Current Price</p>
                  <p className="text-2xl font-black text-[var(--text-primary)] tracking-tighter">
                    {formatCurrency(item.today)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-black text-[var(--text-secondary)] uppercase tracking-widest mb-1">Yesterday</p>
                  <p className="text-sm font-bold text-[var(--text-secondary)]">
                    {formatCurrency(item.yesterday)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="bg-[var(--bg-secondary)] border-2 border-[var(--border-color)] p-6">
        <div className="flex items-start gap-4">
          <Info className="text-emerald-600 shrink-0" size={24} />
          <div>
            <h4 className="font-black uppercase tracking-widest text-sm mb-2">Data Information</h4>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed font-medium">
              Prices are sourced from the National Food Agency (Bapanas) Price Panel. 
              Data represents the average price at the consumer level. 
              Price changes (up/down) are compared to the previous day's recorded data.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
