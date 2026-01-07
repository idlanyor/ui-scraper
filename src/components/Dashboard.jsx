import { Link } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold">Welcome Back</h2>
      <p className="text-gray-400">Select a tool from the sidebar to get started.</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: 'AI Assistant', desc: 'Chat and Generate Images', path: '/ai', color: 'bg-indigo-600' },
          { title: 'JKT48 Members', desc: 'Get latest member list', path: '/jkt48/members', color: 'bg-red-500' },
          { title: 'TikTok', desc: 'Download videos without watermark', path: '/tiktok', color: 'bg-black' },
          { title: 'Aksara Jawa', desc: 'Latin to Javanese transliteration', path: '/aksara', color: 'bg-orange-600' },
          { title: 'Lirik Lagu', desc: 'Cari lirik lagu lengkap', path: '/lirik', color: 'bg-pink-600' },
        ].map((item) => (
          <Link key={item.path} to={item.path} className="block group">
            <div className="p-6 rounded-xl border border-gray-800 bg-gray-950 hover:border-gray-700 transition-all hover:shadow-lg">
              <div className={`w-12 h-12 rounded-lg ${item.color} flex items-center justify-center mb-4 text-white font-bold text-xl`}>
                {item.title[0]}
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">{item.title}</h3>
              <p className="text-gray-400 text-sm">{item.desc}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
