import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "../../../lib/prisma";
import { StatusBadge } from "../../../components/status-badge";
import { StatusForm } from "../../../components/status-form";
import { DeleteForm } from "../../../components/delete-form";
import { archiveApplication, changeApplicationStatus, deleteApplication } from "../actions";

export const dynamic = "force-dynamic";

export default async function ApplicationPage({
  params,
}: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const application = await prisma.application.findUnique({ where: { id } });
  if (!application) notFound();

  return (
    <>
      <Link href="/" className="back-link">← Все заявки</Link>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Карточка заявки</p>
          <h1>{application.districtOrSchool}</h1>
          <div className="heading-status">
            <StatusBadge status={application.status} />
            {application.archivedAt && <span className="archive-marker">В архиве</span>}
          </div>
        </div>
        <Link href={`/applications/${id}/edit`} className="button secondary">Редактировать</Link>
      </div>
      <div className="detail-grid">
        <section className="content-card">
          <h2>Данные заявки</h2>
          <dl className="detail-fields">
            <div><dt>Возраст ребёнка</dt><dd>{application.childAge}</dd></div>
            <div><dt>Район или школа</dt><dd>{application.districtOrSchool}</dd></div>
            <div><dt>Удобное время</dt><dd>{application.convenientTime}</dd></div>
            <div><dt>Способ связи</dt><dd>{application.contactMethod}</dd></div>
          </dl>
          <div className="comment-block">
            <h3>Короткий комментарий</h3>
            <p className={application.comment ? "comment-text" : "muted"}>{application.comment || "Комментарий пока не добавлен."}</p>
          </div>
        </section>
        <section className="content-card status-card">
          <h2>Этап обработки</h2>
          <p className="muted small">Выберите актуальный этап работы с заявкой.</p>
          <StatusForm
            status={application.status}
            archived={application.archivedAt !== null}
            action={changeApplicationStatus.bind(null, id)}
            archiveAction={archiveApplication.bind(null, id)}
          />
        </section>
      </div>
      <DeleteForm action={deleteApplication.bind(null, id)} />
    </>
  );
}
