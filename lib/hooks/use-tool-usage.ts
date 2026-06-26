"use client";

import * as React from "react";

import { TOOLS } from "@/lib/registry";
import { useLocalStorageState } from "./use-local-storage-state";

const RECENT_KEY = "devkit:recent-tools";
const FAVORITES_KEY = "devkit:favorite-tools";
const MAX_RECENT = 6;

function knownSlugs(slugs: string[]): string[] {
  const known = new Set(TOOLS.map((tool) => tool.slug));
  return slugs.filter((slug) => known.has(slug));
}

export function useToolUsage() {
  const [recent, setRecent] = useLocalStorageState<string[]>(RECENT_KEY, []);
  const [favorites, setFavorites] = useLocalStorageState<string[]>(FAVORITES_KEY, []);

  const cleanRecent = React.useMemo(() => knownSlugs(recent).slice(0, MAX_RECENT), [recent]);
  const cleanFavorites = React.useMemo(() => knownSlugs(favorites), [favorites]);

  const recordToolUse = React.useCallback(
    (slug: string) => {
      setRecent((current) => {
        const next = [slug, ...current.filter((item) => item !== slug)];
        return knownSlugs(next).slice(0, MAX_RECENT);
      });
    },
    [setRecent],
  );

  const toggleFavorite = React.useCallback(
    (slug: string) => {
      setFavorites((current) => {
        if (current.includes(slug)) return current.filter((item) => item !== slug);
        return knownSlugs([slug, ...current]);
      });
    },
    [setFavorites],
  );

  const isFavorite = React.useCallback(
    (slug: string) => cleanFavorites.includes(slug),
    [cleanFavorites],
  );

  return {
    recent: cleanRecent,
    favorites: cleanFavorites,
    recordToolUse,
    toggleFavorite,
    isFavorite,
  };
}
