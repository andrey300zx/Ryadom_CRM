"use client";

import { useActionState } from "react";
import type { ApplicationStatus } from "@prisma/client";
import { type FormState, STATUS_LABELS, STATUS_VALUES } from "../lib/application-validation";

type Props = {
  status: ApplicationStatus;
  action: (previous: FormState, formData: FormData) => Promise<FormState>;
};

export function StatusForm({ status, action }: Props) {
  const [state, formAction, pending] = useActionState(action, {} as FormState);

  return (
    <form action={formAction} noValidate className="status-form">
      <div className="field">
        <label htmlFor="status">Изменить статус</label>
        <select
          key={status} id="status" name="status" required defaultValue={status}
          aria-invalid={!!state.errors?.status}
          aria-describedby={state.errors?.status ? "status-error" : undefined}
        >
          {STATUS_VALUES.map(item => <option key={item} value={item}>{STATUS_LABELS[item]}</option>)}
        </select>
        {state.errors?.status && <p id="status-error" role="alert" className="field-error">{state.errors.status[0]}</p>}
      </div>
      <button type="submit" className="button primary" disabled={pending}>
        {pending ? "Сохраняем…" : "Сохранить статус"}
      </button>
      {state.message && (
        <p role={state.success ? "status" : "alert"} className={`alert ${state.success ? "success" : "error"}`}>
          {state.message}
        </p>
      )}
    </form>
  );
}
