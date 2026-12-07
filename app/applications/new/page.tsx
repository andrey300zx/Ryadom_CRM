import Link from "next/link";
import { ApplicationForm } from "../../../components/application-form";
import { createApplication } from "../actions";

export default function NewApplicationPage() {
  return (
    <div className="narrow">
      <Link href="/" className="back-link">← Все заявки</Link>
      <div className="page-heading">
        <div>
          <p className="eyebrow">Новая карточка</p>
          <h1>Создать заявку</h1>
          <p className="muted">Заполните данные для подбора детской секции.</p>
        </div>
      </div>
      <ApplicationForm mode="create" action={createApplication} cancelHref="/" />
    </div>
  );
}
