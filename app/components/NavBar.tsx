import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="bg-stone-700 text-stone-100 p-3 flex gap-4">
      <Link href="/">Início</Link>
      <Link href="/curriculo">Currículo</Link>
      <Link href="/checklists">Checklists</Link>
      <Link href="/atividades">Atividades</Link>
      <Link href="/espacos">Espaços</Link>
    </nav>
  );
}
