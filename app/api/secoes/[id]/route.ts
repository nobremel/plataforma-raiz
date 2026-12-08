import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

type SecaoRouteProps = {
  params: {
    id: string;
  };
};

export async function GET(request: Request, { params }: SecaoRouteProps) {
  const { id } = params;

  const secao = await prisma.secao.findUnique({
    where: { id },
  });

  return NextResponse.json(secao);
}

