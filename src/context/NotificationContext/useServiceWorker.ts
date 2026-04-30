import { useEffect } from 'react';

const registerSW = async () => {
  if (!('serviceWorker' in navigator)) return;
  try {
    await navigator.serviceWorker.register('/sw.js');
  } catch {
    /* empty */
  }
};

export const useServiceWorker = () => {
  useEffect(() => {
    registerSW();
  }, []);
};
