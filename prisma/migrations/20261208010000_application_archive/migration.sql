-- Архивирование не удаляет заявки. Все существующие заявки остаются в основном списке.
ALTER TABLE "Application" ADD COLUMN "archivedAt" TIMESTAMP(3);

-- В архиве могут находиться только закрытые заявки.
ALTER TABLE "Application" ADD CONSTRAINT "Application_archive_closed_check"
  CHECK ("archivedAt" IS NULL OR "status" = 'CLOSED'::"ApplicationStatus");
