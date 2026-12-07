import Link from "next/link";
import type { Application } from "@prisma/client";
import { prisma } from "../lib/prisma";
import { StatusBadge } from "../components/status-badge";

export const dynamic = "force-dynamic";

function ApplicationList({ applications, archived = false }: { applications: Application[]; archived?: boolean }) {
  return (
    <section className={`list-card${archived ? " archive-list" : ""}`} aria-label={archived ? "Архив заявок" : "Список заявок"}>
      <div className="list-heading">
        <h2>{archived ? "Архив заявок" : "Все заявки"}</h2>
        <span className="muted small">Всего: {applications.length}</span>
      </div>
      {applications.length === 0 ? (
        <div className={archived ? "empty archive-empty" : "empty"}>
          {archived ? (
            <p className="muted">В архиве пока нет заявок.</p>
          ) : (
            <>
              <h2>Пока нет заявок</h2>
              <p className="muted">Создайте первую заявку «Рядом».</p>
              <Link href="/applications/new" className="button primary">Создать заявку</Link>
            </>
          )}
        </div>
      ) : (
        <div className="table-scroll" tabIndex={0} role="region" aria-label={archived ? "Таблица архивных заявок" : "Таблица заявок"}>
          <table>
            <thead>
              <tr>
                <th scope="col">Район или школа</th>
                <th scope="col">Возраст</th>
                <th scope="col">Удобное время</th>
                <th scope="col">Способ связи</th>
                <th scope="col">Статус</th>
                <th scope="col">Карточка</th>
              </tr>
            </thead>
            <tbody>
              {applications.map(application => (
                <tr key={application.id}>
                  <th scope="row"><Link className="record-link" href={`/applications/${application.id}`}>{application.districtOrSchool}</Link></th>
                  <td>{application.childAge}</td>
                  <td>{application.convenientTime}</td>
                  <td>{application.contactMethod}</td>
                  <td><StatusBadge status={application.status} /></td>
                  <td><Link className="open-link" href={`/applications/${application.id}`} aria-label={`Открыть заявку: ${application.districtOrSchool}`}>Открыть →</Link></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default async function ApplicationsPage() {
  const applications = await prisma.application.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "asc" }],
  });
  const active = applications.filter(application => application.archivedAt === null);
  const archived = applications.filter(application => application.archivedAt !== null);

  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Рабочее пространство</p>
          <h1>Заявки</h1>
          <p className="muted">Просматривайте заявки родителей и отмечайте этапы их обработки.</p>
        </div>
        <Link href="/applications/new" className="button primary"><span aria-hidden="true">＋</span> Новая заявка</Link>
      </div>
      <ApplicationList applications={active} />
      <ApplicationList applications={archived} archived />
    </>
  );
}
