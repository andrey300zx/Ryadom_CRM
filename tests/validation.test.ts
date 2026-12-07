import test from "node:test";
import assert from "node:assert/strict";
import { applicationFieldsSchema, createApplicationSchema, statusSchema, STATUS_VALUES } from "../lib/application-validation";

const validInput = {
  childAge: "8",
  districtOrSchool: "  Октябрьский район ",
  convenientTime: "Будни после 17:00",
  contactMethod: "Telegram",
  comment: "",
};

test("валидные поля: возраст преобразуется в число, пробелы убираются, комментарий необязателен", () => {
  assert.deepEqual(applicationFieldsSchema.parse(validInput), {
    ...validInput, childAge: 8, districtOrSchool: "Октябрьский район",
  });
});

for (const field of ["childAge", "districtOrSchool", "convenientTime", "contactMethod"] as const) {
  test(`пустое обязательное поле ${field} отклоняется с понятной ошибкой`, () => {
    const parsed = applicationFieldsSchema.safeParse({ ...validInput, [field]: "   " });
    assert.equal(parsed.success, false);
    if (!parsed.success) {
      assert.ok(parsed.error.issues.some(issue => issue.path[0] === field && issue.message.length > 0));
    }
  });
}

test("возраст: отклоняются пустое значение, отрицательное, дробь, 18 и не число", () => {
  for (const childAge of ["", "-1", "8.5", "18", "abc", "1e2", "99999999999"]) {
    assert.equal(applicationFieldsSchema.safeParse({ ...validInput, childAge }).success, false, childAge);
  }
  for (const childAge of ["0", "17"]) {
    assert.ok(applicationFieldsSchema.safeParse({ ...validInput, childAge }).success, childAge);
  }
});

test("отклоняются неверные типы обязательных полей и слишком длинный комментарий", () => {
  assert.equal(applicationFieldsSchema.safeParse({ ...validInput, districtOrSchool: null }).success, false);
  assert.equal(applicationFieldsSchema.safeParse({ ...validInput, comment: "а".repeat(501) }).success, false);
});

test("новая заявка создаётся только со статусом NEW", () => {
  assert.ok(createApplicationSchema.safeParse({ ...validInput, status: "NEW" }).success);
  for (const status of ["CLOSED", "BOGUS", "", null]) {
    assert.equal(createApplicationSchema.safeParse({ ...validInput, status }).success, false);
  }
});

test("Zod принимает ровно пять статусов из Plan.md и отклоняет подменённые значения", () => {
  for (const status of STATUS_VALUES) assert.ok(statusSchema.safeParse({ status }).success);
  for (const status of ["BOGUS", "", null, "new", "NEW "]) {
    const parsed = statusSchema.safeParse({ status });
    assert.equal(parsed.success, false);
    if (!parsed.success) assert.equal(parsed.error.issues[0].message, "Выберите допустимый статус заявки.");
  }
});
