import type { NextApiRequest, NextApiResponse } from "next";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export default async function handler(
 req: NextApiRequest,
 res: NextApiResponse
) {
 if (req.method === "GET") {
  try {
   const folders = await prisma.folder.findMany();
   res.status(200).json(folders);
  } catch (err) {
   console.error(err);
   res.status(500).json({ error: "Failed to load folders" });
  }
 } else {
  res.setHeader("Allow", ["GET"]);
  res.status(405).end(`Method ${req.method} Not Allowed`);
 }
}
