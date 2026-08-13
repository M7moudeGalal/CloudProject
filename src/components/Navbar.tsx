import { useEffect, useState } from 'react';
import { Activity, Menu, Moon, Sun, X } from 'lucide-react';
import { routes, type Route } from '@/config/routes';
import { useTheme } from '@/hooks/useTheme';

interface NavbarProps {
  current: Route;
  onNavigate: (r: Route) => void;
}

export default function Navbar({ current, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (r: Route) => {
    onNavigate(r);
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'border-b border-ink-100 dark:border-ink-800 bg-white/85 dark:bg-ink-950/85 backdrop-blur-xl shadow-card'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-page flex h-16 items-center justify-between sm:h-18">
        <button
          onClick={() => go('home')}
          className="group flex items-center gap-2.5"
          aria-label="CRSM home"
        >
          <span className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-glow transition-transform duration-300 group-hover:scale-105">
            <Activity className="h-5 w-5" strokeWidth={2.5} />
            <span className="absolute inset-0 rounded-xl bg-brand-400 opacity-0 transition-opacity duration-300 group-hover:opacity-30" />
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-ink-900 dark:text-white">
            CRSM
          </span>
        </button>

        <ul className="hidden items-center gap-1 md:flex">
          {(Object.keys(routes) as Route[]).map((key) => {
            const r = routes[key];
            const active = current === key;
            return (
              <li key={key}>
                <button
                  onClick={() => go(key)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active
                      ? 'text-brand-700 dark:text-brand-400'
                      : 'text-ink-600 dark:text-ink-300 hover:text-ink-900 dark:hover:text-white'
                  }`}
                >
                  {r.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-500 animate-scale-in" />
                  )}
                </button>
              </li>
            );
          })}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          {/* Dark Mode Toggle Button */}
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200 transition-all duration-200 hover:bg-ink-100 dark:hover:bg-ink-800"
            aria-label="Toggle theme"
            title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-ink-700" />}
          </button>

          <button onClick={() => go('simulation')} className="btn-primary text-sm">
            Run Simulation
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={toggleTheme}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-ink-200 dark:border-ink-800 bg-white dark:bg-ink-900 text-ink-700 dark:text-ink-200"
            aria-label="Toggle theme"
          >
            {isDark ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-ink-700" />}
          </button>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-xl text-ink-700 dark:text-ink-200 hover:bg-ink-100 dark:hover:bg-ink-900"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-t border-ink-100 dark:border-ink-800 bg-white/95 dark:bg-ink-950/95 backdrop-blur-xl transition-all duration-400 md:hidden ${
          mobileOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
        style={{ transitionTimingFunction: 'cubic-bezier(0.22,1,0.36,1)' }}
      >
        <ul className="container-page flex flex-col gap-1 py-4">
          {(Object.keys(routes) as Route[]).map((key) => {
            const active = current === key;
            return (
              <li key={key}>
                <button
                  onClick={() => go(key)}
                  className={`block w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                    active
                      ? 'bg-brand-50 dark:bg-brand-950/50 text-brand-700 dark:text-brand-400'
                      : 'text-ink-700 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-ink-900'
                  }`}
                >
                  {routes[key].label}
                </button>
              </li>
            );
          })}
          <li className="mt-2">
            <button onClick={() => go('simulation')} className="btn-primary w-full text-sm">
              Run Simulation
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
