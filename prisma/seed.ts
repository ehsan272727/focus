import { PrismaClient, Prisma } from "./generated/client";
import { PrismaPg } from "@prisma/adapter-pg";
import "dotenv/config";

const connectionString = process.env.DATABASE_URL;

const adapter = new PrismaPg({
  connectionString,
});
const prisma = new PrismaClient({
  adapter,
});

const userData: Prisma.UserCreateInput[] = [
  {
    name: "Ehsan",
    email: "ehsan@mail.com",
    password: "2525",
    tasks: {
      create: [
        {
          title: "Go to gym",
          description: "Pack your stuff and go home",
          dueDate: new Date("2026-6-15"),
        },
      ],
    },
    habits: {
      create: [
        {
          name: "Drink",
          logs: { create: [{}] },
        },
      ],
    },
  },
];

async function main() {
  for (const u of userData) {
    await prisma.user.create({ data: u });
  }
}

main().then(() => prisma.$disconnect());
