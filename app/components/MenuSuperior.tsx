"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function MenuSuperior() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Escola Virtual" },
    { href: "/curriculo", label: "Currículo" },
    { href: "/painel", label: "Painel" },
    { href: "/mapa", label: "Mapa" },
    { href: "/ritualdiario", label: "Ritual Diário" },
    { href: "/ritualsemanal", label: "Ritual Semanal" },
    { href: "/sementes", label: "Sementes" },
  ];

  return (
    <nav className="menu-superior">
      <Link href="/" className="logo-menu">
  <Image
    src="/logo-professor-mario.png"
    alt="Professor Mário"
    width={60}
    height={60}
    priority
  />
</Link>
      {links.map((link) => {
        const ativo = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            className={`menu-item ${ativo ? "ativo" : ""}`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
