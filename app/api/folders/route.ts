import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function GET() {
 try {
  const folders = await prisma.folder.findMany();
  return NextResponse.json(folders);
 } catch (err) {
  console.error(err);
  return NextResponse.json(
   { error: "Failed to load folders" },
   { status: 500 }
  );
 }
}
