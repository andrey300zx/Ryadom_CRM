import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { controlApplications } from "./control-data";

const prisma = new PrismaClient();

async function main() {
  const args = process.argv.slice(2);
  if (args.length > 1 || (args.length === 1 && args[0] !== "--reset")) {
    throw new Error("Допустимая команда: npm run seed или npm run reset.");
  }

  const reset = args[0] === "--reset";
  if (reset && process.env.NODE_ENV === "production") {
    throw new Error("reset запрещён в production.");
  }

  // reset удаляет только заявки CRM из выделенной учебной базы.
  // Удаление и восстановление происходят в одной транзакции.
  await prisma.$transaction(async (tx) => {
    if (reset) {
      await tx.application.deleteMany();
    }
    for (const { id, ...data } of controlApplications) {
      await tx.application.upsert({
        where: { id },
        create: { id, ...data },
        update: data,
      });
    }
  });

  console.log(reset ? "База восстановлена." : "Контрольные заявки подготовлены.");
  console.log("Контрольных заявок:", controlApplications.length);
}

main()
  .catch((error) => {
    console.error("Ошибка подготовки заявок:", error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
