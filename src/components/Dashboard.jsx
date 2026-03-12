import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-4xl font-black uppercase tracking-tighter text-[var(--text-primary)]">
          System Overview
        </h2>
        <p className="text-[var(--text-secondary)] font-medium mt-2">
          Integrated tools and automation services.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { title: 'AI Assistant', desc: 'Chat and Image Generation', path: '/ai', color: 'bg-blue-600' },
          { title: 'BMKG Weather', desc: 'Real-time weather & forecast', path: '/bmkg-weather', color: 'bg-sky-500' },
          { title: 'Calendar', desc: 'Indonesian & Javanese calendar', path: '/calendar', color: 'bg-orange-500' },
          { title: 'JKT48 Members', desc: 'Active member database', path: '/jkt48/members', color: 'bg-red-600' },
          { title: 'Dens.TV', desc: 'Dens.TV Live Channels', path: '/denstv-live', color: 'bg-teal-600' },
          { title: 'TikTok', desc: 'Media extraction service', path: '/tiktok', color: 'bg-black' },
          { title: 'Aksara Jawa', desc: 'Linguistic transliteration', path: '/aksara', color: 'bg-amber-600' },
          { title: 'BG Remover', desc: 'HD background removal AI', path: '/bg-remover', color: 'bg-indigo-500' },
          { title: 'Lyrics Finder', desc: 'Global song lyrics search', path: '/lirik', color: 'bg-pink-600' },
          { title: 'Football Schedule', desc: 'Match schedule & TV listings', path: '/jadwal-bola', color: 'bg-yellow-500' },
          { title: 'Nonton Film', desc: 'Streaming film online gratis', path: '/nontonfilm', color: 'bg-red-700' },
          { title: 'PDDikti', desc: 'Student database search', path: '/pddikti', color: 'bg-indigo-700' },
          { title: 'Food Prices', desc: 'Real-time commodity prices', path: '/food-prices', color: 'bg-emerald-600' },
          { title: 'Financial', desc: 'Currency and stock market data', path: '/finance', color: 'bg-emerald-600' },
        ].map((item) => (
          <Link key={item.path} to={item.path} className="group">
            <div className="h-full p-6 border border-[var(--border-color)] bg-[var(--bg-primary)] hover:border-[var(--accent-color)] transition-all duration-200">
              <div className={`w-10 h-10 ${item.color} flex items-center justify-center mb-6 text-white font-black text-sm`}>
                {item.title.substring(0, 2).toUpperCase()}
              </div>
              <h3 className="text-lg font-bold mb-1 text-[var(--text-primary)] group-hover:text-[var(--accent-color)] transition-colors">
                {item.title}
              </h3>
              <p className="text-[var(--text-secondary)] text-xs font-medium leading-relaxed">
                {item.desc}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
