import { useEffect, useState } from "react";

export function useLocalStorage(key, first) {
  const [data, setdata] = useState(first);
  const [loaded, setLoaded] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem(key);
    if (stored) {
      setdata(JSON.parse(stored));
    }
    setLoaded(true);
  }, [key]);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(key, JSON.stringify(data));
    }
  }, [key, data, loaded]);
  return [data, setdata];
}
