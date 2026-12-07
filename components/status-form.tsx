"use client";

import { useActionState, useEffect, useRef } from "react";
import type { ApplicationStatus } from "@prisma/client";
import { type FormState, STATUS_LABELS, STATUS_VALUES } from "../lib/application-validation";

type Action = (previous: FormState, formData: FormData) => Promise<FormState>;

type Props = {
  status: ApplicationStatus;
  archived: boolean;
  action: Action;
  archiveAction: Action;
};

export function StatusForm({ status, archived, action, archiveAction }: Props) {
  const [state, formAction, pending] = useActionState(action, {} as FormState);
  const [archiveState, submitArchive, archiving] = useActionState(archiveAction, {} as FormState);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const eligible = status === "CLOSED" && !archived;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!eligible && dialog.open) dialog.close();
    if (eligible && state.offerArchive && !dialog.open) dialog.showModal();
  }, [eligible, state]);

  function openArchive() {
    if (eligible && !dialogRef.current?.open) dialogRef.current?.showModal();
  }

  return (
    <>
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
      {eligible && (
        <div className="archive-offer">
          <p className="muted small">Заявка закрыта. Можно убрать её в архив, не удаляя данные.</p>
          <button type="button" className="button secondary" onClick={openArchive} disabled={pending || archiving}>
            Убрать заявку в архив
          </button>
        </div>
      )}
      {archived && (
        <p className="archive-notice muted small">Заявка находится в архиве. При смене статуса на любой другой она вернётся в основной список.</p>
      )}
      <dialog ref={dialogRef} className="archive-dialog" aria-labelledby="archive-title" aria-describedby="archive-description"
        onCancel={event => { if (archiving) event.preventDefault(); }}
      >
        <h2 id="archive-title">Убрать заявку в архив?</h2>
        <p id="archive-description" className="muted">
          Заявка останется в базе данных и будет отображаться в разделе «Архив заявок» под основным списком.
        </p>
        <form action={submitArchive}>
          {archiveState.message && <p role="alert" className="alert error">{archiveState.message}</p>}
          <div className="form-actions archive-dialog-actions">
            <button type="submit" className="button primary" disabled={archiving || !eligible}>
              {archiving ? "Архивируем…" : "Убрать заявку в архив"}
            </button>
            <button type="button" className="button secondary" disabled={archiving} onClick={() => dialogRef.current?.close()}>
              Оставить в списке
            </button>
          </div>
        </form>
      </dialog>
    </>
  );
}
