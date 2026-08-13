import { ArrowRight, Info } from 'lucide-react';
import { Reveal } from '@/hooks/useScrollReveal';
import FeatureCard from '@/components/FeatureCard';
import type { Route } from '@/config/routes';

interface AboutPageProps {
  onNavigate: (r: Route) => void;
}

export default function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div className="container-page pt-28 sm:pt-32 pb-20">
      <Reveal className="mx-auto max-w-2xl text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 dark:border-brand-800 bg-brand-50/80 dark:bg-brand-950/80 px-4 py-1.5 text-sm font-medium text-brand-700 dark:text-brand-300 backdrop-blur">
          <Info className="h-4 w-4" />
          About CRSM
        </div>
        <h1 className="mt-5 font-display text-3xl font-bold text-ink-900 dark:text-white sm:text-4xl text-balance">
          Transparent, educational machine learning risk simulation
        </h1>
        <p className="mt-4 text-lg text-ink-600 dark:text-ink-300 text-balance">
          CRSM — the Cancer Risk Simulation Model — evaluates personal, lifestyle, medical,
          and environmental factors through an XGBoost machine learning model.
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-12 max-w-3xl card p-8 dark:border-ink-800 dark:bg-ink-900">
        <h2 className="font-display text-xl font-semibold text-ink-900 dark:text-white">What CRSM does</h2>
        <p className="mt-3 leading-relaxed text-ink-600 dark:text-ink-300">
          You provide 15 clinical factors — age, sex, BMI, family history of cancer, smoking pack-years,
          alcohol units per week, physical activity, diet quality score, diabetes, chronic inflammation,
          immune suppression, air pollution, occupational carcinogens, and radiation exposure.
        </p>
        <p className="mt-3 leading-relaxed text-ink-600 dark:text-ink-300">
          These inputs are evaluated by an XGBoost model trained on 100,000 global patient profiles,
          returning an accurate risk score (0–100) and risk classification label (Low Risk or High Risk).
        </p>
      </Reveal>

      <Reveal stagger className="mt-12 grid gap-6 sm:grid-cols-2">
        <FeatureCard
          icon="Database"
          title="15 Exact Features"
          accent="brand"
          description="Covers demographic, physical, lifestyle, chronic medical conditions, and environmental carcinogen exposures."
        />
        <FeatureCard
          icon="Brain"
          title="XGBoost ML Backend"
          accent="blue"
          description="High-performance Gradient Boosting Classifier loaded dynamically with optimal decision thresholds."
        />
        <FeatureCard
          icon="LineChart"
          title="Interactive Tooltips"
          accent="amber"
          description="Every input includes an interactive ! icon explaining its clinical significance regarding cancer risk."
        />
        <FeatureCard
          icon="ShieldCheck"
          title="Educational & Scientific"
          accent="brand"
          description="Provides educational evaluation of risk factors. Not a substitute for clinical medical diagnosis."
        />
      </Reveal>

      <Reveal className="mx-auto mt-12 max-w-3xl">
        <div className="rounded-2xl border border-ink-100 dark:border-ink-800 bg-ink-50/60 dark:bg-ink-900/60 p-6">
          <h3 className="flex items-center gap-2 font-display text-lg font-semibold text-ink-900 dark:text-white">
            <Info className="h-5 w-5 text-brand-600 dark:text-brand-400" />
            Important Disclaimer
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">
            The results produced by CRSM are machine learning simulations for educational purposes only. They are not
            medical diagnoses or predictions for an individual patient. Always consult a qualified healthcare provider for personal medical concerns.
          </p>
        </div>
      </Reveal>

      <Reveal className="mt-16 text-center">
        <button onClick={() => onNavigate('simulation')} className="btn-primary text-base">
          Try the simulation
          <ArrowRight className="h-4 w-4" />
        </button>
      </Reveal>
    </div>
  );
}
