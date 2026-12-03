"use client";

import { useSyncExternalStore } from "react";

let webGLSupport: boolean | undefined;

function getWebGLSupport() {
  if (webGLSupport === undefined) {
    try {
      const canvas = document.createElement("canvas");
      webGLSupport = !!(
        canvas.getContext("webgl2") || canvas.getContext("webgl")
      );
    } catch {
      webGLSupport = false;
    }
  }

  return webGLSupport;
}

function subscribe() {
  return () => {};
}

export function useWebGLSupport() {
  return useSyncExternalStore(subscribe, getWebGLSupport, () => null);
}
