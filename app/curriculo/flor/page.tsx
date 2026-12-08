import { getPassosFlor } from "./getPassos";
import PassoChecklist from "./PassoChecklist";

export default async function FlorPage() {
  const passos = await getPassosFlor();

  return (
    <main className="p-10 space-y-6">
      <h1 className="text-3xl font-bold text-raiz">🌸 Flor</h1>

      <p className="text-raiz leading-relaxed">
        A Flor acolhe projetos de estudo, investigação e intervenção no meio.
        É o espaço onde a criança age, transforma e comunica.
      </p>

      <PassoChecklist passos={passos} />
    </main>
  );
}
