import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search } from 'lucide-react';

export default function Jkt48Members() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const { data } = await axios.get('/api/jkt48/members');
      if (Array.isArray(data)) {
        setMembers(data);
      } else {
        throw new Error('Invalid data format');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const [selectedMember, setSelectedMember] = useState(null);
  const [detailLoading, setDetailLoading] = useState(false);

  const fetchDetail = async (profileUrl) => {
    // URL format: /member/detail/id/260?lang=id
    const idMatch = profileUrl.match(/\/id\/(\d+)/);
    if (!idMatch) return;
    
    const id = idMatch[1];
    setDetailLoading(true);
    try {
      const { data } = await axios.get(`/api/jkt48/members/${id}`);
      setSelectedMember(data);
    } catch (err) {
      console.error(err);
    } finally {
      setDetailLoading(false);
    }
  };

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(filter.toLowerCase()) || 
    m.status.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-bold">JKT48 Members</h2>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500" size={18} />
          <input 
            type="text" 
            placeholder="Search member..." 
            className="bg-gray-800 border border-gray-700 text-white pl-10 pr-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      {loading && <div className="text-center py-10"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div><p className="mt-4 text-gray-400">Loading members...</p></div>}
      
      {error && <div className="bg-red-900/30 border border-red-800 text-red-200 p-4 rounded-lg">{error}</div>}

      {!loading && !error && (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredMembers.map((member, idx) => (
            <div key={idx} className="bg-gray-950 border border-gray-800 rounded-xl overflow-hidden hover:border-gray-600 transition-all group">
              <div className="aspect-[3/4] overflow-hidden bg-gray-900 relative">
                {member.imgUrl ? (
                  <img src={member.imgUrl} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                ) : (
                  <div className="flex items-center justify-center h-full text-gray-600">No Image</div>
                )}
                <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-sm text-xs px-2 py-1 rounded text-white">
                  {member.status}
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg truncate" title={member.name}>{member.name}</h3>
                <button 
                  onClick={() => fetchDetail(member.profileUrl)}
                  className="text-sm text-blue-400 hover:text-blue-300 mt-2 block w-full text-left"
                >
                  View Detail &rarr;
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Detail */}
      {(selectedMember || detailLoading) && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-gray-950 border border-gray-800 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative">
            <button 
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              ✕
            </button>
            
            {detailLoading ? (
              <div className="p-20 text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
              </div>
            ) : (
              <div className="p-6 md:p-8 flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/2 aspect-[3/4] bg-gray-900 rounded-xl overflow-hidden shrink-0">
                  <img src={selectedMember.imgUrl} alt={selectedMember.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 space-y-6">
                  <h3 className="text-3xl font-bold border-b border-gray-800 pb-4">{selectedMember.name}</h3>
                  <div className="space-y-4">
                    {[
                      { label: 'Nama Panggilan', value: selectedMember.nickname },
                      { label: 'Tanggal Lahir', value: selectedMember.birthDate },
                      { label: 'Golongan Darah', value: selectedMember.bloodType },
                      { label: 'Horoskop', value: selectedMember.horoscope },
                      { label: 'Tinggi Badan', value: selectedMember.height },
                    ].map(item => (
                      <div key={item.label} className="flex justify-between border-b border-gray-900 pb-2">
                        <span className="text-gray-500">{item.label}</span>
                        <span className="font-medium">{item.value || '-'}</span>
                      </div>
                    ))}
                  </div>
                  <a 
                    href={`https://jkt48.com/member/detail/id/${selectedMember.idMatch || ''}?lang=id`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="block w-full bg-blue-600 hover:bg-blue-700 text-white text-center py-3 rounded-xl font-bold transition-colors"
                  >
                    Buka Website JKT48
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

