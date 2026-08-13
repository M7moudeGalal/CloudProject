import { getIcon } from '@/components/icons';

interface FeatureCardProps {
  icon: string;
  title: string;
  description: string;
  accent?: 'brand' | 'blue' | 'amber';
}

const accents: Record<NonNullable<FeatureCardProps['accent']>, string> = {
  brand: 'from-brand-500 to-brand-700 text-white shadow-glow',
  blue: 'from-sky-500 to-blue-700 text-white',
  amber: 'from-amber-500 to-orange-600 text-white',
};

export default function FeatureCard({ icon, title, description, accent = 'brand' }: FeatureCardProps) {
  const Icon = getIcon(icon);
  return (
    <div className="card card-hover group p-6 dark:border-ink-800 dark:bg-ink-900">
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${accents[accent]} shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
      >
        <Icon className="h-6 w-6" strokeWidth={2} />
      </div>
      <h3 className="mt-5 text-lg font-semibold text-ink-900 dark:text-white">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-600 dark:text-ink-300">{description}</p>
    </div>
  );
}
