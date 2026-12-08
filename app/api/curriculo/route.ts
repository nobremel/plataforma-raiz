import curriculo from "@/app/data/curriculo.json";

export async function GET() {
  return Response.json(curriculo);
}
