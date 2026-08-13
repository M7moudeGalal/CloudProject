import { useEffect, useState, useCallback } from 'react';
import type { Route } from '@/config/routes';

function parseHash(): Route {
  const h = window.location.hash.replace('#/', '').replace('#', '').trim();
  if (h === 'simulation') return 'simulation';
  if (h === 'about') return 'about';
  return 'home';
}

export function useRouter() {
  const [route, setRoute] = useState<Route>(parseHash());

  useEffect(() => {
    const onChange = () => {
      setRoute(parseHash());
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const navigate = useCallback((to: Route) => {
    window.location.hash = to === 'home' ? '#/' : `#/${to}`;
  }, []);

  return { route, navigate };
}
