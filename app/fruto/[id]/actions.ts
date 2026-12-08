"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

/* ============================================================
   ELIMINAR FRUTO
   ============================================================ */
export async function eliminarFruto(formData: FormData) {
  const id = formData.get("id") as string;

  await prisma.fruto.delete({
    where: { id }
  });

  revalidatePath("/fruto");
}

/* ============================================================
   EDITAR FRUTO
   ============================================================ */
export async function editarFruto(formData: FormData) {
  const id = formData.get("id") as string;

  const data = {
    titulo: formData.get("titulo") as string,
    descricao: formData.get("descricao") as string,
    categoria: formData.get("categoria") as string,
    origem: formData.get("origem") as string,
    ficheiro: formData.get("ficheiro") as string,
    thumbnail: formData.get("thumbnail") as string,
  };

  await prisma.fruto.update({
    where: { id },
    data,
  });

  revalidatePath(`/fruto/${id}`);
  revalidatePath("/fruto");
}
