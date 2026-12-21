import { useEffect, useRef } from 'react';
import { appMarkup } from './appMarkup';
import { startLegacyFeatures } from './legacyFeatures';

export default function App() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount || mount.dataset.initialized === 'true') return;
    mount.innerHTML = appMarkup;
    mount.dataset.initialized = 'true';
    startLegacyFeatures(mount);
    return () => {
      // The original application manages its own DOM listeners and timers.
      // Keep the mounted app alive for the lifetime of this page.
    };
  }, []);

  return <div ref={mountRef} id="aethrix-legacy-root" />;
}
