import { ArrowRight, Activity, Sparkles, ShieldCheck, LineChart } from 'lucide-react';
import FeatureCard from '@/components/FeatureCard';
import { Reveal } from '@/hooks/useScrollReveal';
import type { Route } from '@/config/routes';

interface HomePageProps {
  onNavigate: (r: Route) => void;
}

const steps = [
  {
    n: '01',
    title: 'Enter your factors',
    body: 'Fill in personal, lifestyle, clinical, and environmental factors in a guided form with interactive tooltips.',
    icon: 'UserRound',
  },
  {
    n: '02',
    title: 'Run the simulation',
    body: 'Your inputs are evaluated instantly by the trained XGBoost Cancer Risk Prediction model.',
    icon: 'Brain',
  },
  {
    n: '03',
    title: 'Get your result',
    body: 'Receive a precise risk score and risk classification with a clear, visual radial gauge.',
    icon: 'LineChart',
  },
];

export default function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden pt-28 sm:pt-36">
        <div className="absolute inset-0 bg-hero-radial" aria-hidden />
        <div
          className="absolute inset-0 bg-grid-pattern opacity-50 dark:opacity-20"
          style={{ backgroundSize: '40px 40px', maskImage: 'radial-gradient(70% 50% at 50% 0%, black, transparent)' }}
          aria-hidden
        />

        <div className="container-page relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 dark:border-brand-800 bg-brand-50/80 dark:bg-brand-950/80 px-4 py-1.5 text-sm font-medium text-brand-700 dark:text-brand-300 animate-fade-up backdrop-blur">
              <Sparkles className="h-4 w-4" />
              Cancer Risk XGBoost Model & Simulator
            </div>

            <h1 className="mt-6 font-display text-4xl font-bold leading-[1.1] tracking-tight text-ink-900 dark:text-white text-balance animate-fade-up sm:text-6xl" style={{ animationDelay: '0.1s' }}>
              Understand your <span className="text-gradient">simulated risk</span> factors
            </h1>

            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-ink-600 dark:text-ink-300 text-balance animate-fade-up" style={{ animationDelay: '0.2s' }}>
              CRSM evaluates personal, lifestyle, medical, and environmental factors
              through an XGBoost ML model to compute a risk score — visualised clearly in seconds.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-3 animate-fade-up sm:flex-row" style={{ animationDelay: '0.3s' }}>
              <button onClick={() => onNavigate('simulation')} className="btn-primary text-base">
                Run a Simulation
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button onClick={() => onNavigate('about')} className="btn-secondary text-base">
                How it works
              </button>
            </div>
          </div>

          {/* Floating preview card */}
          <div className="relative mx-auto mt-16 max-w-4xl animate-fade-up" style={{ animationDelay: '0.4s' }}>
            <div className="absolute -inset-x-8 -top-8 bottom-0 rounded-3xl bg-gradient-to-b from-brand-200/40 dark:from-brand-900/30 to-transparent blur-2xl" aria-hidden />
            <div className="card relative overflow-hidden p-2 shadow-cardHover dark:border-ink-800">
              <div className="grid gap-4 rounded-2xl bg-gradient-to-br from-ink-50 to-white dark:from-ink-950 dark:to-ink-900 p-6 sm:grid-cols-3 sm:p-8">
                {[
                  { icon: Activity, label: 'XGBoost Accuracy', value: '84.6%', sub: 'Validated performance' },
                  { icon: ShieldCheck, label: 'Target Dataset', value: '100,000', sub: 'Global patient profiles' },
                  { icon: LineChart, label: 'Features Evaluated', value: '15', sub: 'Clinical factors' },
                ].map((s, i) => (
                  <div key={s.label} className="flex flex-col items-center text-center" style={{ animation: `fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both`, animationDelay: `${0.5 + i * 0.1}s` }}>
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white dark:bg-ink-800 text-brand-600 dark:text-brand-400 shadow-card">
                      <s.icon className="h-5 w-5" />
                    </span>
                    <span className="mt-3 text-xs font-medium uppercase tracking-wide text-ink-400 dark:text-ink-500">{s.label}</span>
                    <span className="font-display text-2xl font-bold text-ink-900 dark:text-white">{s.value}</span>
                    <span className="text-xs text-ink-500 dark:text-ink-400">{s.sub}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Decorative floating blobs */}
        <div className="pointer-events-none absolute left-[-60px] top-40 h-32 w-32 rounded-full bg-brand-300/20 blur-3xl animate-float" aria-hidden />
        <div className="pointer-events-none absolute right-[-40px] top-24 h-24 w-24 rounded-full bg-emerald-300/20 blur-3xl animate-float" style={{ animationDelay: '2s' }} aria-hidden />
      </section>

      {/* Features */}
      <section className="container-page py-24">
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold text-ink-900 dark:text-white sm:text-4xl text-balance">
            Designed for clarity, precision, and ease
          </h2>
          <p className="mt-4 text-base text-ink-600 dark:text-ink-300 text-balance">
            Evaluating complex health and risk factors through an intuitive interface.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FeatureCard
            icon="UserRound"
            title="Comprehensive Factors"
            description="Personal, lifestyle, medical history, and environmental factors measured with clear tooltips."
          />
          <FeatureCard
            icon="Brain"
            title="XGBoost ML Backend"
            description="Powered by XGBoost trained on 100,000 global patient profiles for high predictive accuracy."
          />
          <FeatureCard
            icon="LineChart"
            title="Visual Score & Gauge"
            description="Animated radial gauge displaying calculated risk score (0–100) and risk classification."
          />
        </div>
      </section>

      {/* Workflow */}
      <section className="border-t border-ink-100 dark:border-ink-800 bg-gradient-to-b from-white to-ink-50 dark:from-ink-900 dark:to-ink-950 py-24">
        <div className="container-page">
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-ink-900 dark:text-white sm:text-4xl text-balance">
              How the simulation works
            </h2>
            <p className="mt-4 text-base text-ink-600 dark:text-ink-300">
              Three simple steps to evaluate cancer risk factors.
            </p>
          </Reveal>

          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {steps.map((st) => (
              <Reveal key={st.n} className="card relative p-7 dark:border-ink-800 dark:bg-ink-900">
                <span className="font-mono text-3xl font-bold text-brand-600 dark:text-brand-400 opacity-90">{st.n}</span>
                <h3 className="mt-4 font-display text-xl font-bold text-ink-900 dark:text-white">{st.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{st.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-24">
        <Reveal className="card relative overflow-hidden bg-gradient-to-r from-brand-700 via-brand-800 to-emerald-900 p-10 text-white shadow-glow sm:p-14">
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Ready to test the model?
            </h2>
            <p className="mt-4 text-base text-brand-100">
              Fill in your factors and run the XGBoost risk evaluation instantly.
            </p>
            <button
              onClick={() => onNavigate('simulation')}
              className="mt-8 btn bg-white px-8 py-3.5 text-brand-900 hover:bg-brand-50 hover:scale-105 active:scale-100"
            >
              Start Simulation Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
