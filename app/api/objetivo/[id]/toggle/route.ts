import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function POST(
  req: Request,
  { params }: { params: { id: string } }
) {
  const id = params.id;

  const objetivo = await prisma.objetivo.findUnique({
    where: { id }
  });

  if (!objetivo) {
    return NextResponse.json({ error: "Objetivo não encontrado" }, { status: 404 });
  }

  const updated = await prisma.objetivo.update({
    where: { id },
    data: {
      concluido: !objetivo.concluido
    }
  });

  return NextResponse.redirect(req.headers.get("referer") || "/curriculo");
}
