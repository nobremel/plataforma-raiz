"use server";

import { prisma } from "@/lib/prisma";

export async function concluirPassoProjeto(formData: FormData) {
  const id = formData.get("id") as string;

  await prisma.projetoPasso.update({
    where: { id },
    data: { concluido: true },
  });
}
