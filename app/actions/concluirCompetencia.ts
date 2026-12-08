"use server";

import { prisma } from "@/lib/prisma";

export async function concluirCompetencia(formData: FormData) {
  const id = formData.get("id") as string;

  await prisma.competencia.update({
    where: { id },
    data: { concluido: true },
  });
}
