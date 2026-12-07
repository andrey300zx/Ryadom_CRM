import { ApplicationStatus, type Prisma } from "@prisma/client";

// Синтетические учебные данные, без персональных данных родителей и детей.
export const controlApplications = [
  {
    id: "ryadom-demo-01",
    childAge: 7,
    districtOrSchool: "Октябрьский район",
    convenientTime: "Будни после 17:00",
    contactMethod: "Telegram",
    status: ApplicationStatus.NEW,
    comment: "",
    archivedAt: null,
  },
  {
    id: "ryadom-demo-02",
    childAge: 10,
    districtOrSchool: "Школа № 42 (учебный пример)",
    convenientTime: "Суббота утром",
    contactMethod: "Телефон",
    status: ApplicationStatus.CLARIFYING,
    comment: "Уточняем удобный маршрут до секции.",
    archivedAt: null,
  },
  {
    id: "ryadom-demo-03",
    childAge: 12,
    districtOrSchool: "Промышленный район",
    convenientTime: "Вторник и четверг после 16:00",
    contactMethod: "WhatsApp",
    status: ApplicationStatus.CLOSED,
    comment: "Родитель выбрал подходящий вариант; заявка закрыта.",
    archivedAt: null,
  },
] satisfies Prisma.ApplicationCreateManyInput[];
