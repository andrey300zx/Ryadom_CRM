import "dotenv/config";
import assert from "node:assert/strict";
import { PrismaClient } from "@prisma/client";
import { controlApplications } from "./control-data";

const prisma = new PrismaClient();

async function main() {
  const actual = await prisma.application.findMany({
    orderBy: { id: "asc" },
    select: {
      id: true,
      childAge: true,
      districtOrSchool: true,
      convenientTime: true,
      contactMethod: true,
      status: true,
      comment: true,
      archivedAt: true,
    },
  });
  console.table(actual);
  assert.deepEqual(actual, controlApplications, "База не совпадает с контрольным набором заявок.");
  console.log("OK: ровно три контрольные заявки и все их поля совпадают.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
