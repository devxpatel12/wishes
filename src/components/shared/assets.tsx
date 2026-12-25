"use client";

import { createContext, useContext, useMemo } from "react";

const AssetsContext = createContext<ReadonlySet<string>>(new Set());

export function AssetsProvider({ assets, children }: { assets: string[]; children: React.ReactNode }) {
  const set = useMemo(() => new Set(assets), [assets]);
  return <AssetsContext value={set}>{children}</AssetsContext>;
}

export function useHasAsset(src?: string) {
  const assets = useContext(AssetsContext);
  return !!src && assets.has(src);
}

export const isDev = process.env.NODE_ENV === "development";
