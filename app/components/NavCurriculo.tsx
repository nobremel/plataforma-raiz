"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function NavCurriculo() {
  const pathname = usePathname();

  const links = [
    { href: "/curriculo/caule", label: "Caule", icon: "🌿" },
    { href: "/curriculo/folha", label: "Folha", icon: "🍃" },
    { href: "/curriculo/flor", label: "Flor", icon: "🌸" },
  ];

  return (
    <nav className="nav-curriculo">
      {links.map((link) => {
        const ativo = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`nav-item ${ativo ? "ativo" : ""}`}
          >
            <span className="nav-icon">{link.icon}</span>
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
