import Link from "next/link";

export default function NotFound() {
  return (
    <section className="content-card empty">
      <h1>Заявка не найдена</h1>
      <p className="muted">Возможно, она была удалена или адрес указан неверно.</p>
      <Link href="/" className="button primary">Вернуться к списку</Link>
    </section>
  );
}
