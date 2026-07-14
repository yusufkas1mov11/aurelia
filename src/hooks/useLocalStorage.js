import { useCallback, useEffect, useState } from 'react';

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? JSON.parse(stored) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // LocalStorage can fail in strict privacy contexts; the UI still works in memory.
    }
  }, [key, value]);

  const updateValue = useCallback((nextValue) => {
    setValue((current) => (typeof nextValue === 'function' ? nextValue(current) : nextValue));
  }, []);

  return [value, updateValue];
}
