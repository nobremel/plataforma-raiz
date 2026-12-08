"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function adicionarFruto(formData: FormData) {
  const titulo = formData.get("titulo") as string;
  const descricao = formData.get("descricao") as string;
  const categoria = formData.get("categoria") as string;
  const origem = formData.get("origem") as string;
  const ficheiro = formData.get("ficheiro") as string;
  const thumbnail = formData.get("thumbnail") as string;

  await prisma.fruto.create({
    data: {
      titulo,
      descricao,
      categoria,
      origem,
      ficheiro,
      thumbnail
    }
  });

  revalidatePath("/fruto");
}
