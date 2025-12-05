const isBrowser = typeof window !== 'undefined';

const safeParse = (value, fallback) => {
  try {
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const storage = {
  get(key, fallback) {
    if (!isBrowser) return fallback;
    const raw = window.localStorage.getItem(key);
    return safeParse(raw, fallback);
  },
  set(key, value) {
    if (!isBrowser) return;
    window.localStorage.setItem(key, JSON.stringify(value));
  },
};
