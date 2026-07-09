import { createContext, useContext, useState, useCallback } from 'react';
import { loadStuff, saveStuff, resetStuff } from './store.js';

// One instance of "my stuff" shared by every screen.
const StuffContext = createContext(null);

export function StuffProvider({ children }) {
  const [stuff, setStuff] = useState(loadStuff);

  const update = useCallback((patch) => setStuff(saveStuff(patch)), []);
  const refresh = useCallback(() => setStuff(loadStuff()), []); // after setHome/setDay etc.
  const reset = useCallback(() => setStuff(resetStuff()), []);

  return (
    <StuffContext.Provider value={{ stuff, update, refresh, reset }}>
      {children}
    </StuffContext.Provider>
  );
}

export function useMyStuff() {
  const ctx = useContext(StuffContext);
  if (!ctx) throw new Error('useMyStuff must be used inside <StuffProvider>');
  return ctx;
}
