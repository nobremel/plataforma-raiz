import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  try {
    const secao = await prisma.secao.findUnique({
      where: { id: params.id },
      include: {
        objetivos: true,
      },
    });

    if (!secao) {
      return NextResponse.json({ error: "Secao não encontrada" }, { status: 404 });
    }

    return NextResponse.json(secao);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Erro ao obter secao" }, { status: 500 });
  }
}
