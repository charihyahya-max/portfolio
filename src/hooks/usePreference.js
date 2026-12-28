import { useState } from 'react';

export default function usePreference(key, fallback) {
  const [value, setValue] = useState(() => {
    try { return localStorage.getItem(key) || fallback(); } catch { return fallback(); }
  });
  const save = (next) => {
    setValue(next);
    try { localStorage.setItem(key, next); } catch { /* storage unavailable */ }
  };
  return [value, save];
}
