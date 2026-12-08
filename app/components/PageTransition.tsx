"use client";

import { useEffect, useState, ReactNode } from "react";
import { usePathname } from "next/navigation";

type PageTransitionProps = {
  children: ReactNode;
};

const soundMap = {
  raizes: "/sounds/raizes.mp3",
  caule: "/sounds/caule.mp3",
  folhas: "/sounds/folhas.mp3",
  flores: "/sounds/flores.mp3",
  frutos: "/sounds/frutos.mp3",
} as const;

type SectionKey = keyof typeof soundMap;

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const [isVisible, setIsVisible] = useState(false);

  const parts = pathname.split("/").filter(Boolean);
  const rawSection = parts[1] as SectionKey | undefined;

  useEffect(() => {
    setIsVisible(false);

    if (rawSection) {
      const sound = soundMap[rawSection];
      const audio = new Audio(sound);
      audio.volume = 0.35;
      audio.play().catch(() => {});
    }

    const timeout = setTimeout(() => {
      setIsVisible(true);
    }, 50);

    return () => clearTimeout(timeout);
  }, [pathname, rawSection]);

  return (
    <div
      className={`page-transition ${rawSection ?? ""} ${
        isVisible ? "show" : ""
      }`}
    >
      {children}
    </div>
  );
}

