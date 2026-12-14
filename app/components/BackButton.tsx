"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";

export default function BackButton() {
  const pathname = usePathname();
  const router = useRouter();
  const previousPath = useRef<string | null>(null);
  const lastPath = useRef<string | null>(null);

  useEffect(() => {
    if (lastPath.current && lastPath.current !== pathname) {
      previousPath.current = lastPath.current;
    }
    lastPath.current = pathname;
  }, [pathname]);

  if (pathname === "/") return null;

  const goBack = () => {
    const target = previousPath.current;
    if (target && target !== pathname) {
      router.push(target);
      return;
    }
    router.push("/colecciones");
  };

  return (
    <button
      type="button"
      onClick={goBack}
      aria-label="Volver a la página anterior"
      className="fixed right-6 top-[92px] z-40 inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#050505]/85 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white shadow-lg backdrop-blur transition hover:border-[#ff5c8a] hover:bg-[#ff5c8a] hover:text-[#050505]"
    >
      <span aria-hidden="true" className="text-base leading-none">←</span>
      Volver
    </button>
  );
}
