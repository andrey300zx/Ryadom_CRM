import type { ApplicationStatus } from "@prisma/client";
import { z } from "zod";

export const STATUS_VALUES = [
  "NEW",
  "CLARIFYING",
  "OPTIONS_PROPOSED",
  "PARENT_RESPONDED",
  "CLOSED",
] as const satisfies readonly ApplicationStatus[];

export const STATUS_LABELS: Record<ApplicationStatus, string> = {
  NEW: "Новая заявка",
  CLARIFYING: "Уточняем дорогу и время",
  OPTIONS_PROPOSED: "Предложили варианты",
  PARENT_RESPONDED: "Родитель ответил",
  CLOSED: "Закрыли или отказались",
};

const requiredText = (message: string, max: number) =>
  z.string({ error: message })
    .trim()
    .min(1, { error: message })
    .max(max, { error: `Не более ${max} символов.` });

export const applicationFieldsSchema = z.object({
  childAge: z.string({ error: "Укажите возраст ребёнка." })
    .trim()
    .min(1, { error: "Укажите возраст ребёнка." })
    .regex(/^\d+$/, { error: "Введите возраст целым числом от 0 до 17." })
    .transform(Number)
    .pipe(z.number().int().min(0).max(17, { error: "Возраст ребёнка должен быть от 0 до 17 лет." })),
  districtOrSchool: requiredText("Укажите район или школу.", 160),
  convenientTime: requiredText("Укажите удобное время.", 160),
  contactMethod: requiredText("Укажите способ связи.", 80),
  comment: z.string({ error: "Введите комментарий текстом." })
    .trim()
    .max(500, { error: "Комментарий должен быть не длиннее 500 символов." }),
});

export const statusSchema = z.object({
  status: z.enum(STATUS_VALUES, { error: "Выберите допустимый статус заявки." }),
});

export const createApplicationSchema = applicationFieldsSchema.extend({
  status: z.literal("NEW", { error: "Новая заявка должна иметь статус «Новая заявка»." }),
});

export function readApplicationFields(formData: FormData) {
  return {
    childAge: formData.get("childAge"),
    districtOrSchool: formData.get("districtOrSchool"),
    convenientTime: formData.get("convenientTime"),
    contactMethod: formData.get("contactMethod"),
    comment: formData.get("comment") ?? "",
  };
}

export type ApplicationFields = z.output<typeof applicationFieldsSchema>;
export type FormField = keyof ApplicationFields | "status";

export type FormState = {
  errors?: Partial<Record<FormField, string[]>>;
  message?: string;
  success?: boolean;
  offerArchive?: boolean;
};
