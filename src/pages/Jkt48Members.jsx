import { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, X, ExternalLink, Users } from 'lucide-react';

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
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] flex items-center gap-3">
            <Users className="text-red-600" size={36} />
            JKT48 Members
          </h2>
          <p className="text-[var(--text-secondary)] font-medium mt-1">Directory of active JKT48 idols.</p>
        </div>
        <div className="relative w-full md:w-80">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[var(--text-secondary)]" size={18} />
          <input 
            type="text" 
            placeholder="Search by name or status..." 
            className="w-full bg-[var(--bg-primary)] border-2 border-[var(--border-color)] text-[var(--text-primary)] pl-12 pr-4 py-3 focus:outline-none focus:border-[var(--accent-color)] transition-all font-medium"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      {loading && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-[var(--bg-secondary)] animate-pulse border-2 border-[var(--border-color)]" />
          ))}
        </div>
      )}
      
      {error && (
        <div className="bg-red-500/10 border-l-4 border-red-500 text-red-500 p-4 font-bold">
          {error}
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {filteredMembers.map((member, idx) => (
            <div 
              key={idx} 
              onClick={() => fetchDetail(member.profileUrl)}
              className="bg-[var(--bg-primary)] border-2 border-[var(--border-color)] overflow-hidden hover:border-red-600 transition-all group cursor-pointer"
            >
              <div className="aspect-[3/4] overflow-hidden bg-[var(--bg-secondary)] relative border-b-2 border-[var(--border-color)] group-hover:border-red-600">
                {member.imgUrl ? (
                  <img src={member.imgUrl} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                ) : (
                  <div className="flex items-center justify-center h-full text-[var(--text-secondary)] font-black text-xs uppercase tracking-widest">No Image</div>
                )}
                <div className="absolute bottom-0 left-0 right-0 bg-red-600 text-[10px] font-black uppercase text-white px-2 py-1 tracking-[0.2em] transform translate-y-full group-hover:translate-y-0 transition-transform">
                  {member.status}
                </div>
              </div>
              <div className="p-3">
                <h3 className="font-bold text-sm uppercase tracking-tight text-[var(--text-primary)] truncate group-hover:text-red-600 transition-colors" title={member.name}>
                  {member.name}
                </h3>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal Detail */}
      {(selectedMember || detailLoading) && (
        <div className="fixed inset-0 bg-[var(--bg-primary)]/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[var(--bg-primary)] border-4 border-[var(--border-color)] max-w-3xl w-full relative">
            <button 
              onClick={() => setSelectedMember(null)}
              className="absolute -top-4 -right-4 bg-red-600 text-white p-2 border-2 border-[var(--border-color)] hover:bg-black transition-colors"
            >
              <X size={20} />
            </button>
            
            {detailLoading ? (
              <div className="p-20 text-center flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-4 border-red-600 border-t-transparent animate-spin" />
                <span className="font-black uppercase tracking-widest text-xs">Loading Profile</span>
              </div>
            ) : (
              <div className="grid md:grid-cols-2">
                <div className="aspect-[3/4] bg-[var(--bg-secondary)] border-b-4 md:border-b-0 md:border-r-4 border-[var(--border-color)]">
                  <img src={selectedMember.imgUrl} alt={selectedMember.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-8 space-y-8">
                  <div>
                    <h3 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)] leading-none">{selectedMember.name}</h3>
                    <div className="mt-2 inline-block bg-red-600 text-white px-3 py-1 text-[10px] font-black uppercase tracking-[0.3em]">
                      Official Profile
                    </div>
                  </div>

                  <div className="grid gap-4">
                    {[
                      { label: 'Nickname', value: selectedMember.nickname },
                      { label: 'Birth Date', value: selectedMember.birthDate },
                      { label: 'Blood Type', value: selectedMember.bloodType },
                      { label: 'Horoscope', value: selectedMember.horoscope },
                      { label: 'Height', value: selectedMember.height },
                    ].map(item => (
                      <div key={item.label} className="border-b-2 border-[var(--border-color)] pb-2">
                        <div className="text-[10px] font-black uppercase text-[var(--text-secondary)] tracking-widest">{item.label}</div>
                        <div className="text-lg font-bold text-[var(--text-primary)]">{item.value || 'N/A'}</div>
                      </div>
                    ))}
                  </div>

                  <a 
                    href={`https://jkt48.com/member/detail/id/${selectedMember.idMatch || ''}?lang=id`} 
                    target="_blank" 
                    rel="noreferrer"
                    className="block w-full bg-black text-white text-center py-4 font-black uppercase tracking-widest text-xs hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                  >
                    <ExternalLink size={16} />
                    View Original Profile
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

