import { Link, useLocation } from 'react-router-dom';

export default function NavItem({ to, icon: Icon, label, onClick }) {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`flex items-center space-x-3 px-4 py-2.5 transition-all duration-200 border-l-2 ${
        isActive
          ? 'bg-[var(--bg-secondary)] text-[var(--accent-color)] border-[var(--accent-color)] font-bold'
          : 'text-[var(--text-secondary)] border-transparent hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
      }`}
    >
      <Icon size={18} strokeWidth={isActive ? 2.5 : 2} />
      <span className="text-sm tracking-tight">{label}</span>
    </Link>
  );
}
