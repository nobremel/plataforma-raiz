import { prisma } from "@/lib/prisma";

export async function PATCH(request, { params }) {
  const id = params.id;
  const { concluido } = await request.json();

  const passo = await prisma.projetoPasso.update({
    where: { id },
    data: { concluido }
  });

  return new Response(JSON.stringify(passo), {
    headers: { "Content-Type": "application/json" }
  });
}
