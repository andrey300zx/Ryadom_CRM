import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "../../../../lib/prisma";
import { ApplicationForm } from "../../../../components/application-form";
import { editApplication } from "../../actions";

export const dynamic = "force-dynamic";

export default async function EditApplicationPage({
  params,
}: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const application = await prisma.application.findUnique({ where: { id } });
  if (!application) notFound();
  const detailHref = `/applications/${id}`;

  return (
    <div className="narrow">
      <Link href={detailHref} className="back-link">← Карточка заявки</Link>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Редактирование карточки</p>
          <h1>Изменить заявку</h1>
          <p className="muted">Обновите данные. Статус изменяется в карточке заявки.</p>
        </div>
      </div>
      <ApplicationForm
        mode="edit"
        action={editApplication.bind(null, id)}
        cancelHref={detailHref}
        initialValues={{
          childAge: String(application.childAge),
          districtOrSchool: application.districtOrSchool,
          convenientTime: application.convenientTime,
          contactMethod: application.contactMethod,
          comment: application.comment,
        }}
      />
    </div>
  );
}
