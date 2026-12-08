// app/api/objetivos/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const objetivos = await prisma.objetivo.findMany({
      orderBy: { nome: "asc" },
    });

    return NextResponse.json(objetivos);
  } catch (error) {
    console.error("Erro ao obter objetivos:", error);
    return NextResponse.json(
      { error: "Erro ao obter objetivos" },
      { status: 500 }
    );
  }
}

