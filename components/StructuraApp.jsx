"use client";

import { useEffect } from "react";
import AppShell from "./shell/AppShell";

/* Vendored browser libraries, loaded in the original page order
   before the engine modules (they register window.THREE,
   THREE.OrbitControls and window.renderMathInElement). */
const VENDOR_SCRIPTS = [
  "/vendor/three.min.js",
  "/vendor/OrbitControls.js",
  "/vendor/katex.min.js",
  "/vendor/auto-render.min.js"
];

const loadedScripts = new Set();

function loadScript(src) {
  if (loadedScripts.has(src) || document.querySelector(`script[src="${src}"]`)) {
    loadedScripts.add(src);
    return Promise.resolve();
  }
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => {
      loadedScripts.add(src);
      resolve();
    };
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

/**
 * Mounts the reusable React shell, then boots the migrated
 * engine (lib/client-entry) once the vendor libraries are ready.
 * The engine's guarded boot makes this safe under React
 * StrictMode's double effect invocation in development.
 */
export default function StructuraApp() {
  useEffect(() => {
    let cancelled = false;
    (async () => {
      for (const src of VENDOR_SCRIPTS) {
        if (cancelled) return;
        await loadScript(src);
      }
      if (cancelled) return;
      await import("@/lib/client-entry");
    })().catch((error) => console.error("Structura failed to start", error));
    return () => {
      cancelled = true;
    };
  }, []);

  return <AppShell />;
}
