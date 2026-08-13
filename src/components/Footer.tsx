import { Activity, Github, HeartPulse } from 'lucide-react';
import { routes, type Route } from '@/config/routes';

interface FooterProps {
  onNavigate: (r: Route) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="mt-24 border-t border-ink-100 dark:border-ink-800 bg-white/60 dark:bg-ink-950/60">
      <div className="container-page py-12">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                <Activity className="h-5 w-5" strokeWidth={2.5} />
              </span>
              <span className="font-display text-lg font-bold text-ink-900 dark:text-white">CRSM</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-600 dark:text-ink-300">
              Cancer Risk Simulation Model — an educational machine learning tool for evaluating how
              clinical, lifestyle, and environmental factors relate to cancer risk.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink-900 dark:text-white">Navigation</h4>
            <ul className="mt-4 space-y-2">
              {(Object.keys(routes) as Route[]).map((key) => (
                <li key={key}>
                  <button
                    onClick={() => onNavigate(key)}
                    className="text-sm text-ink-600 dark:text-ink-300 transition-colors hover:text-brand-700 dark:hover:text-brand-400"
                  >
                    {routes[key].label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-ink-900 dark:text-white">Disclaimer</h4>
            <p className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
              <HeartPulse className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
              CRSM is an educational ML simulation. Results are not medical diagnoses.
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-ink-100 dark:border-ink-800 pt-6 text-xs text-ink-400 dark:text-ink-500 sm:flex-row">
          <p>© {new Date().getFullYear()} CRSM. XGBoost Model & Simulator.</p>
          <div className="flex items-center gap-1.5">
            <Github className="h-3.5 w-3.5" />
            <span>Open-source ML project</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
