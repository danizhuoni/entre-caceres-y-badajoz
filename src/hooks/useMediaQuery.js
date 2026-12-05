import { useCallback, useSyncExternalStore } from 'react';

// Devuelve si se cumple una media query y se actualiza al girar el móvil o cambiar preferencias.
// En el prerenderizado (sin navegador) devuelve false; al hidratar, React lo corrige sin errores.
export default function useMediaQuery(query) {
  const subscribe = useCallback(
    (onChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener('change', onChange);
      return () => mql.removeEventListener('change', onChange);
    },
    [query],
  );
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  );
}
