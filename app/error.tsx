"use client";

import Link from "next/link";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <section className="content-card empty">
      <h1>Не удалось загрузить заявки</h1>
      <p className="muted">Проверьте подключение к базе данных и повторите попытку.</p>
      <div className="form-actions">
        <button type="button" className="button primary" onClick={() => reset()}>Повторить</button>
        <Link href="/" className="button secondary">Все заявки</Link>
      </div>
    </section>
  );
}
