"use server";

import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { prisma } from "../../lib/prisma";
import {
  applicationFieldsSchema,
  createApplicationSchema,
  readApplicationFields,
  statusSchema,
  type FormState,
} from "../../lib/application-validation";

function databaseError(error: unknown): FormState {
  if (error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2025") {
    return { message: "Заявка не найдена. Вернитесь к списку заявок." };
  }
  return { message: "Не удалось сохранить изменения. Проверьте подключение к базе и повторите попытку." };
}

function refreshApplication(id: string) {
  revalidatePath("/");
  revalidatePath(`/applications/${id}`);
  revalidatePath(`/applications/${id}/edit`);
}

export async function createApplication(
  _previous: FormState, formData: FormData,
): Promise<FormState> {
  const parsed = createApplicationSchema.safeParse({
    ...readApplicationFields(formData),
    status: formData.get("status"),
  });
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors };
  }

  let id: string;
  try {
    const created = await prisma.application.create({ data: parsed.data });
    id = created.id;
  } catch (error) {
    return databaseError(error);
  }
  refreshApplication(id);
  redirect(`/applications/${id}`);
}

export async function editApplication(
  id: string, _previous: FormState, formData: FormData,
): Promise<FormState> {
  const parsed = applicationFieldsSchema.safeParse(readApplicationFields(formData));
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors };
  }

  try {
    await prisma.application.update({ where: { id }, data: parsed.data });
  } catch (error) {
    return databaseError(error);
  }
  refreshApplication(id);
  redirect(`/applications/${id}`);
}

export async function changeApplicationStatus(
  id: string, _previous: FormState, formData: FormData,
): Promise<FormState> {
  const parsed = statusSchema.safeParse({ status: formData.get("status") });
  if (!parsed.success) {
    return { errors: z.flattenError(parsed.error).fieldErrors };
  }

  try {
    await prisma.application.update({ where: { id }, data: parsed.data });
  } catch (error) {
    return databaseError(error);
  }
  refreshApplication(id);
  return { message: "Статус обновлён.", success: true };
}

export async function deleteApplication(
  id: string, _previous: FormState, _formData: FormData,
): Promise<FormState> {
  try {
    await prisma.application.delete({ where: { id } });
  } catch (error) {
    return databaseError(error);
  }
  refreshApplication(id);
  redirect("/");
}
