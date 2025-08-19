'use client';
import React, { createContext, useContext, useState, ReactNode } from 'react';

type Ctx = { loading: boolean; setLoading: (b: boolean) => void; withOverlay: <T>(fn: () => Promise<T>) => Promise<T>; };
const LoadingCtx = createContext<Ctx | null>(null);

export function LoadingProvider({ children }: { children: ReactNode }) {
  const [loading, setLoading] = useState(false);
  async function withOverlay<T>(fn: () => Promise<T>) {
    setLoading(true);
    try { return await fn(); } finally { setLoading(false); }
  }
  return (
    <LoadingCtx.Provider value={{ loading, setLoading, withOverlay }}>
      {children}
      {loading && (
        <div className="loading-overlay">
          <div className="flex flex-col items-center gap-4">
            <div className="loading-spinner" />
            <p className="text-lg font-semibold">Loading… hold on ✨</p>
          </div>
        </div>
      )}
    </LoadingCtx.Provider>
  );
}

export function useLoading() {
  const ctx = useContext(LoadingCtx);
  if (!ctx) throw new Error('useLoading must be used within LoadingProvider');
  return ctx;
}
