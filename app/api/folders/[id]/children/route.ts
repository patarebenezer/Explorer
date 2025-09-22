import { PrismaClient } from "@prisma/client";
import { NextResponse } from "next/server";

const prisma = new PrismaClient();

export async function GET(
 req: Request,
 { params }: { params: { id: string } }
) {
 const children = await prisma.folder.findMany({
  where: { parentId: Number(params.id) },
 });
 return NextResponse.json(children);
}
