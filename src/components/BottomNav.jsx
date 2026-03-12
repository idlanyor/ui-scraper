import { Home, Book, Radio, Menu } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export default function BottomNav({ onOpenMenu }) {
  const location = useLocation();

  const items = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/jadwal-sholat', icon: Book, label: 'Prayers' },
    { to: '/jkt48/live', icon: Radio, label: 'JKT48' },
    { to: null, icon: Menu, label: 'Menu', onClick: onOpenMenu },
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-[var(--bg-primary)] border-t-2 border-[var(--border-color)] flex z-50">
      {items.map((item, idx) => {
        const isActive = item.to && location.pathname === item.to;
        
        const content = (
          <div className={`flex flex-col items-center justify-center py-4 gap-1.5 transition-all relative ${
            isActive 
            ? 'text-[var(--accent-color)]' 
            : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
          }`}>
            {isActive && (
              <div className="absolute top-[-2px] left-0 right-0 h-[2px] bg-[var(--accent-color)] animate-in fade-in zoom-in duration-300"></div>
            )}
            <item.icon size={20} strokeWidth={isActive ? 2.5 : 2} />
            <span className="text-[9px] font-black uppercase tracking-widest">{item.label}</span>
          </div>
        );

        if (item.to) {
          return (
            <Link key={idx} to={item.to} className="flex-1">
              {content}
            </Link>
          );
        }

        return (
          <button key={idx} onClick={item.onClick} className="flex-1">
            {content}
          </button>
        );
      })}
    </div>
  );
}
