import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function check() {
  const tenants = await prisma.tenant.count();
  const users = await prisma.user.count();
  const plans = await prisma.plan.count();
  const tickets = await prisma.ticket.count();

  console.log(`Tenants: ${tenants}`);
  console.log(`Users: ${users}`);
  console.log(`Plans: ${plans}`);
  console.log(`Tickets: ${tickets}`);
}

check()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
