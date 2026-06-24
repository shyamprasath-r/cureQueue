import { Link, useLocation } from 'react-router-dom';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/reception', label: 'Reception' },
  { to: '/doctor', label: 'Doctor' },
  { to: '/patient', label: 'Patient' },
  { to: '/display', label: 'Display Board' },
];

export default function Layout({ children, connected }) {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-mesh">
      <header className="sticky top-0 z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-violet-500 flex items-center justify-center text-white font-bold text-lg">
              +
            </div>
            <span className="font-bold text-lg hidden sm:block">
              Clinic<span className="gradient-text">Flow</span>
            </span>
          </Link>

          <nav className="flex items-center gap-1 overflow-x-auto">
            {navLinks.map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                  location.pathname === to
                    ? 'bg-brand-500/20 text-brand-300'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`w-2 h-2 rounded-full ${connected ? 'bg-emerald-400 animate-pulse' : 'bg-red-400'}`}
            />
            <span className="text-xs text-slate-400 hidden md:inline">
              {connected ? 'Live' : 'Offline'}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">{children}</main>
    </div>
  );
}
