import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
 await prisma.folder.deleteMany();

 const rootA = await prisma.folder.create({ data: { name: "Documents" } });
 const rootB = await prisma.folder.create({ data: { name: "Pictures" } });
 const rootC = await prisma.folder.create({ data: { name: "Downloads" } });

 const a1 = await prisma.folder.create({
  data: { name: "Work", parentId: rootA.id },
 });
 const a2 = await prisma.folder.create({
  data: { name: "Personal", parentId: rootA.id },
 });
 await prisma.folder.create({ data: { name: "Taxes", parentId: a1.id } });
 await prisma.folder.create({ data: { name: "Reports", parentId: a1.id } });
 await prisma.folder.create({
  data: { name: "Photos 2024", parentId: rootB.id },
 });
 await prisma.folder.create({
  data: { name: "Vacations", parentId: rootB.id },
 });
 await prisma.folder.create({ data: { name: "Setup", parentId: rootC.id } });
 await prisma.folder.create({
  data: { name: "Chrome Downloads", parentId: rootC.id },
 });
}

main()
 .catch((e) => {
  console.error(e);
  process.exit(1);
 })
 .finally(async () => {
  await prisma.$disconnect();
 });
