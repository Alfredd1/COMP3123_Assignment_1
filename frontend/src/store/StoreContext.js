// frontend/src/store/StoreContext.js
import { createContext, useContext, useSyncExternalStore } from 'react';
import store from './store';

// React Context that holds the store
const StoreContext = createContext(null);

// Provider — wrap your app with this
export function StoreProvider({ children }) {
  return (
    <StoreContext.Provider value={store}>{children}</StoreContext.Provider>
  );
}

// Hook: read state (re-renders when store changes)
export function useSelector(selectorFn) {
  const store = useContext(StoreContext);
  // useSyncExternalStore is React 18+'s official way to subscribe to external stores
  return useSyncExternalStore(
    store.subscribe, // (5) Subscribe
    () => selectorFn(store.getState()), // (0) read State via selector
  );
}

// Hook: get the dispatch function
export function useDispatch() {
  const store = useContext(StoreContext);
  return store.dispatch; // (4) Dispatch
}
