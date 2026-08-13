export type Route = 'home' | 'simulation' | 'about';

export const routes: Record<Route, { path: string; label: string }> = {
  home: { path: '#/', label: 'Home' },
  simulation: { path: '#/simulation', label: 'Simulation' },
  about: { path: '#/about', label: 'About' },
};
