// app/api/objetivos/[id]/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;
  const data = await request.json();

  try {
    const objetivo = await prisma.objetivo.update({
      where: { id },
      data,
    });

    return NextResponse.json(objetivo);
  } catch (error) {
    console.error("Erro ao atualizar objetivo:", error);
    return NextResponse.json(
      { error: "Erro ao atualizar objetivo" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const { id } = params;

  try {
    await prisma.objetivo.delete({
      where: { id },
    });

    return NextResponse.json({ message: "Objetivo apagado" });
  } catch (error) {
    console.error("Erro ao apagar objetivo:", error);
    return NextResponse.json(
      { error: "Erro ao apagar objetivo" },
      { status: 500 }
    );
  }
}
