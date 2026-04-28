const STORAGE_KEY = 'negocio_patricio_data';

export function loadData() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) { console.error('Error loading data', e); }
  return null;
}

export function saveData(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) { console.error('Error saving data', e); }
}

export function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}
