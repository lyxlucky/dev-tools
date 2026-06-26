"use client";

import * as React from "react";

type SetState<T> = React.Dispatch<React.SetStateAction<T>>;

export function useLocalStorageState<T>(key: string, initialValue: T): [T, SetState<T>] {
  const initialRef = React.useRef(initialValue);
  const [value, setValue] = React.useState<T>(initialValue);
  const [hydrated, setHydrated] = React.useState(false);

  React.useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      if (raw !== null) {
        setValue(JSON.parse(raw) as T);
      }
    } catch {
      setValue(initialRef.current);
    } finally {
      setHydrated(true);
    }
  }, [key]);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be unavailable in private mode or restricted embedded browsers.
    }
  }, [hydrated, key, value]);

  return [value, setValue];
}
