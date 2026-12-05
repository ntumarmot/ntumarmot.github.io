"use client";

import { createContext, useContext, useSyncExternalStore } from "react";

const CLICKS_KEY = "admission-article-blog-clicks";
let clicks = 0;
let initialized = false;
const listeners = new Set<() => void>();

function getClicks() {
  if (!initialized && typeof window !== "undefined") {
    initialized = true;
    try {
      const navigation = performance.getEntriesByType("navigation")[0] as
        | PerformanceNavigationTiming
        | undefined;
      if (navigation?.type === "reload") {
        sessionStorage.removeItem(CLICKS_KEY);
      } else {
        const saved = Number(sessionStorage.getItem(CLICKS_KEY));
        clicks = Number.isInteger(saved) && saved > 0 && saved <= 3 ? saved : 0;
      }
    } catch {
      // The counter still works on this page if storage is unavailable.
    }
  }
  return clicks;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function registerBlogClick() {
  clicks = Math.min(getClicks() + 1, 3);
  try {
    sessionStorage.setItem(CLICKS_KEY, String(clicks));
  } catch {
    // Keep counting in memory if storage is unavailable.
  }
  listeners.forEach((listener) => listener());
}

function resetClicks() {
  clicks = 0;
  try {
    sessionStorage.removeItem(CLICKS_KEY);
  } catch {
    // Keep the reset in memory if storage is unavailable.
  }
  listeners.forEach((listener) => listener());
}

const AdmissionArticleAccessContext = createContext<{
  unlocked: boolean;
  registerBlogClick: () => void;
  resetClicks: () => void;
} | null>(null);

export function AdmissionArticleAccessProvider({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const currentClicks = useSyncExternalStore(subscribe, getClicks, () => 0);

  return (
    <AdmissionArticleAccessContext.Provider
      value={{
        unlocked: currentClicks >= 3,
        registerBlogClick,
        resetClicks,
      }}
    >
      {children}
    </AdmissionArticleAccessContext.Provider>
  );
}

export function useAdmissionArticleAccess() {
  const access = useContext(AdmissionArticleAccessContext);
  if (!access) {
    throw new Error("AdmissionArticleAccessProvider is missing");
  }
  return access;
}
