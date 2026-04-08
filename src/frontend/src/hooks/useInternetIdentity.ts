// Re-export useInternetIdentity from the platform's core-infrastructure package
// so pages can import it from a stable local path.

export {
  useInternetIdentity,
  type InternetIdentityContext,
  type Status,
} from "@caffeineai/core-infrastructure";
