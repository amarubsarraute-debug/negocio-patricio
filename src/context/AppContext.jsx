import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { loadData, saveData, generateId } from '../utils/storage';
import { createInitialData } from '../data/initialData';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [data, setData] = useState(() => {
    const saved = loadData();
    return saved || createInitialData();
  });
  const [currentRole, setCurrentRole] = useState(data.role || 'amaru');

  useEffect(() => {
    saveData({ ...data, role: currentRole });
  }, [data, currentRole]);

  const updateCollection = useCallback((collection, items) => {
    setData(prev => ({ ...prev, [collection]: items }));
  }, []);

  const addItem = useCallback((collection, item) => {
    setData(prev => ({
      ...prev,
      [collection]: [...(prev[collection] || []), { ...item, id: generateId() }],
    }));
  }, []);

  const updateItem = useCallback((collection, id, updates) => {
    setData(prev => ({
      ...prev,
      [collection]: (prev[collection] || []).map(item =>
        item.id === id ? { ...item, ...updates } : item
      ),
    }));
  }, []);

  const deleteItem = useCallback((collection, id) => {
    setData(prev => ({
      ...prev,
      [collection]: (prev[collection] || []).filter(item => item.id !== id),
    }));
  }, []);

  const updateDashboardConfig = useCallback((updates) => {
    setData(prev => ({
      ...prev,
      dashboardConfig: { ...prev.dashboardConfig, ...updates },
    }));
  }, []);

  const resetData = useCallback(() => {
    const fresh = createInitialData();
    setData(fresh);
    setCurrentRole('amaru');
  }, []);

  const value = {
    data, currentRole, setCurrentRole,
    updateCollection, addItem, updateItem, deleteItem,
    updateDashboardConfig, resetData, generateId,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}
