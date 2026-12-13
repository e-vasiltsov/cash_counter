import { useSyncExternalStore } from "react";

export interface PersistedStore<T> {
  get(): T;
  set(next: T | ((prev: T) => T)): void;
  subscribe(listener: () => void): () => void;
  getServerSnapshot(): T;
}

/**
 * A value mirrored to localStorage. Reads lazily on first client access,
 * writes through on every change, and follows changes made in other tabs.
 */
export function createPersistedStore<T>(options: {
  key: string;
  parse: (raw: string | null) => T;
  serialize: (value: T) => string;
  serverValue: T;
  onChange?: (value: T) => void;
}): PersistedStore<T> {
  const { key, parse, serialize, serverValue, onChange } = options;
  let value: T | undefined;
  const listeners = new Set<() => void>();

  const get = () => {
    if (value === undefined) {
      let raw: string | null = null;
      try {
        raw = localStorage.getItem(key);
      } catch {}
      value = parse(raw);
    }
    return value;
  };

  const notify = () => listeners.forEach((l) => l());

  const onStorage = (e: StorageEvent) => {
    if (e.key !== key) return;
    value = undefined;
    onChange?.(get());
    notify();
  };

  return {
    get,
    getServerSnapshot: () => serverValue,
    set(next) {
      const resolved = typeof next === "function" ? (next as (prev: T) => T)(get()) : next;
      if (Object.is(resolved, value)) return;
      value = resolved;
      try {
        localStorage.setItem(key, serialize(resolved));
      } catch {}
      onChange?.(resolved);
      notify();
    },
    subscribe(listener) {
      if (listeners.size === 0) window.addEventListener("storage", onStorage);
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", onStorage);
      };
    },
  };
}

export function usePersistedStore<T>(store: PersistedStore<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.getServerSnapshot);
}
