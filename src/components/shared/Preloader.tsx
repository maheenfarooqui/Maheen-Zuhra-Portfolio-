"use client";

import { useEffect, useState } from "react";

/**
 * Full-screen logo splash shown on first load. The markup is server
 * rendered so it appears instantly; it fades out once the page has
 * loaded (capped so a slow asset never blocks the site).
 */
export function Preloader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const hide = () => setHidden(true);
    const cap = window.setTimeout(hide, 2500);
    if (document.readyState === "complete") window.setTimeout(hide, 400);
    else window.addEventListener("load", hide, { once: true });
    return () => {
      window.clearTimeout(cap);
      window.removeEventListener("load", hide);
    };
  }, []);

  useEffect(() => {
    if (!hidden) return;
    const t = window.setTimeout(() => setRemoved(true), 600);
    return () => window.clearTimeout(t);
  }, [hidden]);

  if (removed) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-bg transition-opacity duration-500 ${
        hidden ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo.png" alt="" width={120} height={120} className="preloader-logo h-[120px] w-[120px]" />
    </div>
  );
}
