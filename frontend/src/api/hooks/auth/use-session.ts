import { supabase } from "@/supabase/client";
import { Session } from "@supabase/supabase-js";
import { useSyncExternalStore } from "react";

type SessionState = {
  session: Session | null;
  isLoading: boolean;
};

let state: SessionState = { session: null, isLoading: true };
const listeners = new Set<() => void>();
let subscribed = false;

function publish(next: SessionState) {
  state = next;
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (!subscribed) {
    subscribed = true;

    supabase.auth.getSession().then(({ data }) => {
      publish({ session: data.session ?? null, isLoading: false });
    });

    supabase.auth.onAuthStateChange((_, session) => {
      publish({ session, isLoading: false });
    });
  }

  return () => {
    listeners.delete(listener);
  };
}

/**
 * One session store shared by the root guard and the boot screen, so a
 * redirect can never run before the guard has observed the same session.
 */
export function useSession() {
  return useSyncExternalStore(
    subscribe,
    () => state,
    () => state,
  );
}
