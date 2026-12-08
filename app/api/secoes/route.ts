import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const secoes = await prisma.secao.findMany({
      orderBy: { ordem: "asc" }
    });

    return NextResponse.json(secoes);
  } catch (error) {
    console.error("Erro ao carregar secções:", error);
    return NextResponse.json(
      { error: "Erro ao carregar secções" },
      { status: 500 }
    );
  }
}
