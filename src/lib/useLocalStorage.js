import { useEffect, useState } from "react";

// useState that remembers its value. Storage can be blocked in private windows, so reads and writes are guarded.
export function useLocalStorage(key, initial) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initial;
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The app still works, it just won't remember this value.
    }
  }, [key, value]);

  return [value, setValue];
}
