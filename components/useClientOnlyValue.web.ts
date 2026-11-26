import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

// During server rendering (and hydration) React uses the server snapshot,
// then switches to the client snapshot, so this returns `server` on the
// server and `client` in the browser without a setState-in-effect.
export function useClientOnlyValue<S, C>(server: S, client: C): S | C {
  const isClient = useSyncExternalStore(
    subscribe,
    () => true,
    () => false
  );
  return isClient ? client : server;
}
