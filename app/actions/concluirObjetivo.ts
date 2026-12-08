"use server";

import { prisma } from "@/lib/prisma";

export async function concluirObjetivo(formData: FormData) {
  const id = formData.get("id") as string;

  await prisma.objetivo.update({
    where: { id },
    data: { concluido: true },
  });
}
