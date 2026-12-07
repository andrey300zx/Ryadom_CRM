"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { type FormState, type FormField, STATUS_LABELS } from "../lib/application-validation";
import { StatusBadge } from "./status-badge";

type Values = {
  childAge: string;
  districtOrSchool: string;
  convenientTime: string;
  contactMethod: string;
  comment: string;
};

type Props = {
  mode: "create" | "edit";
  action: (previous: FormState, formData: FormData) => Promise<FormState>;
  initialValues?: Values;
  cancelHref: string;
};

const emptyValues: Values = {
  childAge: "",
  districtOrSchool: "",
  convenientTime: "",
  contactMethod: "",
  comment: "",
};

export function ApplicationForm({ mode, action, initialValues, cancelHref }: Props) {
  const [values, setValues] = useState(initialValues ?? emptyValues);
  const [state, formAction, pending] = useActionState(action, {} as FormState);

  function field(name: keyof Values) {
    return {
      id: name,
      name,
      value: values[name],
      onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
        setValues(current => ({ ...current, [name]: event.target.value })),
      "aria-invalid": !!state.errors?.[name],
      "aria-describedby": state.errors?.[name] ? `${name}-error` : undefined,
    };
  }

  function error(name: FormField) {
    const errors = state.errors?.[name];
    return errors?.length ? (
      <p className="field-error" id={`${name}-error`} role="alert">{errors[0]}</p>
    ) : null;
  }

  return (
    <form action={formAction} noValidate className="form-card">
      <p className="muted small">Поля, отмеченные *, обязательны для заполнения.</p>
      {state.message && <p role="alert" className="alert error">{state.message}</p>}
      <div className="form-grid">
        <div className="field">
          <label htmlFor="childAge">Возраст ребёнка *</label>
          <input {...field("childAge")} type="number" min="0" max="17" step="1" placeholder="Например, 8" required />
          {error("childAge")}
        </div>
        <div className="field">
          <label htmlFor="districtOrSchool">Район или школа *</label>
          <input {...field("districtOrSchool")} type="text" placeholder="Например, Октябрьский район" required />
          {error("districtOrSchool")}
        </div>
        <div className="field">
          <label htmlFor="convenientTime">Удобное время *</label>
          <input {...field("convenientTime")} type="text" placeholder="Например, будни после 17:00" required />
          {error("convenientTime")}
        </div>
        <div className="field">
          <label htmlFor="contactMethod">Способ связи *</label>
          <input {...field("contactMethod")} type="text" placeholder="Например, Telegram или телефон" required />
          {error("contactMethod")}
        </div>
        <div className="field full-width">
          <label htmlFor="comment">Короткий комментарий</label>
          <textarea {...field("comment")} rows={4} placeholder="Уточнения по дороге, времени или договорённостям" />
          <span className="muted small">Необязательно · до 500 символов</span>
          {error("comment")}
        </div>
        {mode === "create" && (
          <div className="field full-width">
            <span className="label-like">Начальный статус</span>
            <div><StatusBadge status="NEW" /></div>
            <input type="hidden" name="status" value="NEW" aria-label={STATUS_LABELS.NEW} />
            {error("status")}
          </div>
        )}
      </div>
      <div className="form-actions">
        <button type="submit" className="button primary" disabled={pending}>
          {pending ? "Сохраняем…" : mode === "create" ? "Создать заявку" : "Сохранить изменения"}
        </button>
        <Link href={cancelHref} className="button secondary">Отмена</Link>
      </div>
    </form>
  );
}
