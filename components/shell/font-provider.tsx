"use client";

import * as React from "react";

import { DEFAULT_CODE_FONT, getCodeFont, type CodeFontId } from "@/lib/font-options";

const STORAGE_KEY = "devkit:code-font";
const LINK_ID_PREFIX = "devkit-code-font-";

function ensureOnlineFont(fontId: CodeFontId) {
  const option = getCodeFont(fontId);
  if (!option.onlineHref) return;

  const id = `${LINK_ID_PREFIX}${option.id}`;
  if (document.getElementById(id)) return;

  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = option.onlineHref;
  link.dataset.codeFont = option.id;
  document.head.appendChild(link);
}

export function applyCodeFont(fontId: CodeFontId) {
  const option = getCodeFont(fontId);
  ensureOnlineFont(option.id);
  document.documentElement.dataset.codeFont = option.id;
  document.documentElement.style.setProperty("--font-mono-user", option.stack);
}

export function FontProvider({ children }: { children: React.ReactNode }) {
  React.useEffect(() => {
    let fontId = DEFAULT_CODE_FONT;
    try {
      fontId = (window.localStorage.getItem(STORAGE_KEY) as CodeFontId | null) ?? DEFAULT_CODE_FONT;
    } catch {
      fontId = DEFAULT_CODE_FONT;
    }
    applyCodeFont(fontId);
  }, []);

  return children;
}

export function readSavedCodeFont(): CodeFontId {
  try {
    return (window.localStorage.getItem(STORAGE_KEY) as CodeFontId | null) ?? DEFAULT_CODE_FONT;
  } catch {
    return DEFAULT_CODE_FONT;
  }
}

export function saveCodeFont(fontId: CodeFontId) {
  applyCodeFont(fontId);
  try {
    window.localStorage.setItem(STORAGE_KEY, fontId);
  } catch {
    // Ignore storage failures; the current session still receives the font.
  }
}
