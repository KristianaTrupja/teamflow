"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useSearchParams } from "next/navigation";

const ROUTE_LOADING_TIMEOUT_MS = 12000;

type GlobalLoadingContextValue = {
  isLoading: boolean;
  startLoading: () => () => void;
  withLoading: <T>(work: Promise<T> | (() => Promise<T>)) => Promise<T>;
};

const GlobalLoadingContext = createContext<GlobalLoadingContextValue | undefined>(undefined);

export function GlobalLoadingProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [pendingCount, setPendingCount] = useState(0);
  const routeCleanupRef = useRef<(() => void) | null>(null);
  const routeTimeoutRef = useRef<number | null>(null);

  const stopRouteLoading = useCallback(() => {
    if (routeTimeoutRef.current !== null) {
      window.clearTimeout(routeTimeoutRef.current);
      routeTimeoutRef.current = null;
    }
    if (routeCleanupRef.current) {
      routeCleanupRef.current();
      routeCleanupRef.current = null;
    }
  }, []);

  const startLoading = useCallback(() => {
    let isActive = true;
    setPendingCount((current) => current + 1);

    return () => {
      if (!isActive) return;
      isActive = false;
      setPendingCount((current) => (current > 0 ? current - 1 : 0));
    };
  }, []);

  const startRouteLoading = useCallback(() => {
    if (routeCleanupRef.current) return;
    routeCleanupRef.current = startLoading();
    routeTimeoutRef.current = window.setTimeout(() => {
      stopRouteLoading();
    }, ROUTE_LOADING_TIMEOUT_MS);
  }, [startLoading, stopRouteLoading]);

  const withLoading = useCallback(
    async <T,>(work: Promise<T> | (() => Promise<T>)) => {
      const stopLoading = startLoading();
      try {
        if (typeof work === "function") {
          return await work();
        }
        return await work;
      } finally {
        stopLoading();
      }
    },
    [startLoading],
  );

  const searchKey = searchParams.toString();

  useEffect(() => {
    stopRouteLoading();
  }, [pathname, searchKey, stopRouteLoading]);

  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const clickTarget = event.target;
      if (!(clickTarget instanceof Element)) return;

      const anchor = clickTarget.closest("a[href]");
      if (!(anchor instanceof HTMLAnchorElement)) return;
      if (anchor.target && anchor.target !== "_self") return;
      if (anchor.hasAttribute("download")) return;

      const rawHref = anchor.getAttribute("href");
      if (!rawHref || rawHref.startsWith("#")) return;

      const destination = new URL(anchor.href, window.location.href);
      if (destination.origin !== window.location.origin) return;

      const isSameRoute =
        destination.pathname === window.location.pathname && destination.search === window.location.search;
      if (isSameRoute) return;

      startRouteLoading();
    };

    const handlePopState = () => {
      startRouteLoading();
    };

    document.addEventListener("click", handleDocumentClick, true);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      window.removeEventListener("popstate", handlePopState);
      stopRouteLoading();
    };
  }, [startRouteLoading, stopRouteLoading]);

  const contextValue = useMemo<GlobalLoadingContextValue>(
    () => ({
      isLoading: pendingCount > 0,
      startLoading,
      withLoading,
    }),
    [pendingCount, startLoading, withLoading],
  );

  return (
    <GlobalLoadingContext.Provider value={contextValue}>
      {children}
      <GlobalLoadingOverlay isVisible={pendingCount > 0} />
    </GlobalLoadingContext.Provider>
  );
}

function GlobalLoadingOverlay({ isVisible }: { isVisible: boolean }) {
  return (
    <div
      className="tf-global-loading-overlay"
      data-visible={isVisible ? "true" : "false"}
      role="status"
      aria-live="polite"
      aria-label="Loading"
      aria-hidden={isVisible ? undefined : true}
    >
      <div className="tf-global-loading__inner">
        <span className="tf-global-loading__spinner" aria-hidden="true" />
        <p className="tf-global-loading__text">Loading TeamTide...</p>
      </div>
    </div>
  );
}

export function useGlobalLoading() {
  const context = useContext(GlobalLoadingContext);
  if (!context) {
    throw new Error("useGlobalLoading must be used inside GlobalLoadingProvider.");
  }
  return context;
}
