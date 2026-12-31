import { createContext, useCallback, useEffect, useMemo, useRef, useState } from 'react';

export const QuoteContext = createContext(null);

const STORAGE_KEY = 'southbelt.quote.v1';

/** The stored list, or null when site data is blocked and storage throws. */
function readStoredItems() {
  let stored;
  try {
    stored = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

/** Returns false when storage is blocked or full. */
function writeStoredItems(items) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

// An emptied quantity field is stored as '', which would join as text instead of adding.
const quantityOf = (item) => Number(item.quantity) || 0;

/** Adding a part already on the list bumps its quantity rather than duplicating the row. */
function withItem(items, added) {
  if (!items.some((item) => item.slug === added.slug)) return [...items, added];
  return items.map((item) =>
    item.slug === added.slug
      ? {
          ...item,
          quantity: quantityOf(item) + quantityOf(added),
          details: added.details || item.details,
        }
      : item
  );
}

export function QuoteProvider({ children }) {
  const [items, setItems] = useState(() => readStoredItems() ?? []);
  const latest = useRef(items);
  const lastStored = useRef(items);
  // Set after a failed write, when this tab's copy is newer than the stored one.
  const unsaved = useRef(false);

  // Every open tab shares the stored list, so this tab takes it over its own copy. After a failed
  // write it keeps its copy and takes only the parts other tabs have added since.
  const pull = useCallback(() => {
    const stored = readStoredItems();
    if (!stored) return latest.current;
    const known = new Set([...lastStored.current, ...latest.current].map((item) => item.slug));
    latest.current = unsaved.current
      ? [...latest.current, ...stored.filter((item) => !known.has(item.slug))]
      : stored;
    lastStored.current = stored;
    return latest.current;
  }, []);

  // Reads, changes and writes in one step, so a part added in another tab is never dropped.
  const edit = useCallback(
    (change) => {
      const next = change(pull());
      latest.current = next;
      unsaved.current = !writeStoredItems(next);
      if (!unsaved.current) lastStored.current = next;
      setItems(next);
    },
    [pull]
  );

  // `pageshow` covers a page restored by the back button, which missed the storage events.
  useEffect(() => {
    const refresh = () => setItems(pull());
    window.addEventListener('storage', refresh);
    window.addEventListener('pageshow', refresh);
    return () => {
      window.removeEventListener('storage', refresh);
      window.removeEventListener('pageshow', refresh);
    };
  }, [pull]);

  const addItem = useCallback(
    (part, quantity = 1, details = '') => {
      const added = { slug: part.slug, name: part.name, quantity, details };
      edit((current) => withItem(current, added));
    },
    [edit]
  );

  const updateItem = useCallback(
    (slug, changes) => {
      edit((current) =>
        current.map((item) => (item.slug === slug ? { ...item, ...changes } : item))
      );
    },
    [edit]
  );

  const removeItem = useCallback(
    (slug) => {
      edit((current) => current.filter((item) => item.slug !== slug));
    },
    [edit]
  );

  const clear = useCallback(() => edit(() => []), [edit]);

  /** Puts a cleared list back, keeping anything added since it was cleared. */
  const restore = useCallback(
    (previous) => edit((current) => current.reduce(withItem, previous)),
    [edit]
  );

  const value = useMemo(
    () => ({
      items,
      count: items.reduce((total, item) => total + quantityOf(item), 0),
      addItem,
      updateItem,
      removeItem,
      clear,
      restore,
      has: (slug) => items.some((item) => item.slug === slug),
    }),
    [items, addItem, updateItem, removeItem, clear, restore]
  );

  return <QuoteContext.Provider value={value}>{children}</QuoteContext.Provider>;
}
