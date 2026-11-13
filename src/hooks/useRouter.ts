import { useState, useEffect } from 'react';

export function useRouter() {
  const [currentHash, setCurrentHash] = useState<string>(() => window.location.hash || '#/');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash || '#/');
      window.scrollTo(0, 0);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigate = (to: string) => {
    const targetHash = to.startsWith('#') ? to : `#${to}`;
    if (window.location.hash === targetHash) {
      window.scrollTo(0, 0);
    } else {
      window.location.hash = targetHash;
    }
  };

  // Parse path and params
  const cleanPath = currentHash.replace(/^#\/?/, '').split('?')[0];
  const queryParams = new URLSearchParams(currentHash.split('?')[1] || '');

  return {
    currentHash,
    cleanPath: '/' + cleanPath,
    queryParams,
    navigate,
  };
}
