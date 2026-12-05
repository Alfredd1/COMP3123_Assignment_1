// frontend/src/store/store.js
import reducer from './reducer';

function createStore(reducer) {
  let state = reducer(undefined, { type: '@@INIT' }); // (0) seed initial State
  let listeners = []; // (5) subscriber list

  return {
    // (0) Read current state
    getState: () => state,

    // (4) Dispatch — send an action through the reducer
    dispatch: (action) => {
      state = reducer(state, action); // (2) reducer produces new state
      listeners.forEach((fn) => fn()); // (5) notify all subscribers
    },

    // (5) Subscribe — register a callback, returns an unsubscribe function
    subscribe: (fn) => {
      listeners.push(fn);
      return () => {
        listeners = listeners.filter((l) => l !== fn);
      };
    },
  };
}

// (1) The single Store instance
const store = createStore(reducer);
export default store;
