"use client";

import { useActionState, useState } from "react";
import type { FormState } from "../lib/application-validation";

export function DeleteForm({
  action,
}: { action: (previous: FormState, formData: FormData) => Promise<FormState> }) {
  const [confirming, setConfirming] = useState(false);
  const [state, formAction, pending] = useActionState(action, {} as FormState);

  return (
    <section className="danger-section">
      <div>
        <h2>Удаление заявки</h2>
        <p className="muted small">Удалённую заявку нельзя восстановить через интерфейс.</p>
      </div>
      {!confirming ? (
        <button type="button" className="button danger-outline" onClick={() => setConfirming(true)}>
          Удалить заявку
        </button>
      ) : (
        <form action={formAction} className="delete-confirm">
          <p>Удалить эту заявку окончательно?</p>
          {state.message && <p role="alert" className="alert error">{state.message}</p>}
          <div className="form-actions">
            <button type="submit" className="button danger" disabled={pending}>
              {pending ? "Удаляем…" : "Удалить окончательно"}
            </button>
            <button type="button" className="button secondary" disabled={pending} onClick={() => setConfirming(false)}>
              Отмена
            </button>
          </div>
        </form>
      )}
    </section>
  );
}
