import { createContext } from 'react';

export const SITE_URL =
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL) ||
  'https://rdsgroup.lk';

export const HeadCollectorContext = createContext(null);
