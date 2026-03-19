export function saveState(key, data) {
  sessionStorage.setItem(key, JSON.stringify(data));
}

export function loadState(key) {
  const saved = sessionStorage.getItem(key);
  return saved ? JSON.parse(saved) : null;
}
