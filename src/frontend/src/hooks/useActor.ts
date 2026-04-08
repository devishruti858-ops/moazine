// Wraps @caffeineai/core-infrastructure's useActor with the moazine backend's
// createActor factory so every hook in useQueries.ts can simply call useActor().

import { useActor as useCoreActor } from "@caffeineai/core-infrastructure";
import { createActor } from "../backend";
import type { BackendActor } from "../types";

export function useActor(): {
  actor: BackendActor | null;
  isFetching: boolean;
} {
  // createActor returns Backend, which has an empty interface until bindgen runs.
  // We cast through unknown to BackendActor so TypeScript accepts all method calls.
  const result = useCoreActor(createActor);
  return {
    actor: result.actor as unknown as BackendActor | null,
    isFetching: result.isFetching,
  };
}
