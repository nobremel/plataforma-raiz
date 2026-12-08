import { prisma } from "@/lib/prisma";

export async function getPassosFlor() {
  return prisma.projetoPasso.findMany({
    where: { secaoId: "flor" },
    orderBy: { ordem: "asc" }
  });
}
