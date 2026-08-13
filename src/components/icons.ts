import {
  Activity,
  Brain,
  ChevronRight,
  Database,
  FlaskConical,
  HeartPulse,
  Leaf,
  LineChart,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
  type LucideIcon,
} from 'lucide-react';

const map: Record<string, LucideIcon> = {
  Activity,
  Brain,
  ChevronRight,
  Database,
  FlaskConical,
  HeartPulse,
  Leaf,
  LineChart,
  ShieldCheck,
  Sparkles,
  Target,
  UserRound,
};

export function getIcon(name: string): LucideIcon {
  return map[name] ?? Activity;
}
