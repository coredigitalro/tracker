"use client";

import { useState, useCallback, useEffect } from "react";
import { touchLastSaved } from "./memory";

function readStorage<T>(key: string, initialValue: T): T {
  if (typeof window === "undefined") return initialValue;
  try {
    const raw = window.localStorage.getItem(key);
    return raw !== null ? (JSON.parse(raw) as T) : initialValue;
  } catch {
    return initialValue;
  }
}

/**
 * localStorage-backed state. Starts with `initialValue` on the server
 * (and on the very first client render, to match SSR output), then
 * syncs to the real stored value right after mount. `hydrated` tells
 * consumers when the synced value is safe to trust for things like
 * computed totals.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(initialValue);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Reading localStorage must happen after mount (it doesn't exist during
    // SSR), so syncing state here — once, per key — is the correct pattern,
    // not an effect that should be replaced by render-time logic.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setValue(readStorage(key, initialValue));
    setHydrated(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      setValue((prev) => {
        const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
        try {
          window.localStorage.setItem(key, JSON.stringify(resolved));
          touchLastSaved();
        } catch {
          // ignore quota errors
        }
        return resolved;
      });
    },
    [key]
  );

  return [value, update, hydrated] as const;
}
