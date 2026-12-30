import { useEffect } from "react";

import { Link, useLocation, useParams } from "react-router-dom";

import { dentalDataset } from "../../data/dataset";
import { getModalityCount } from "../../utils/case-utils";

import "./CaseDetails.css";

interface MediaSectionProps {
  title: string;
  files: string[];
}

/** Отображает информацию о медиафайлах случая. */
function MediaSection({ title, files }: MediaSectionProps) {
  return (
    <article className="panel detail-panel">
      <h2>
        {title} ({files.length})
      </h2>

      {files.length > 0 ? (
        <div className="detail-files">
          {files.map((file) => (
            <div className="media-file" key={file}>
              {file}
            </div>
          ))}
        </div>
      ) : (
        <p className="missing-data">Данные отсутствуют</p>
      )}
    </article>
  );
}

/** Отображает подробную информацию о клиническом случае. */
export default function CaseDetails() {
  const { caseId } = useParams<{ caseId: string }>();
  const location = useLocation();

  const caseItem = dentalDataset.find((item) => item.id === caseId);

  const backTo = {
    pathname: "/cases",
    search: location.search,
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [caseId]);

  if (!caseItem) {
    return (
      <section>
        <div className="page-heading">
          <h1>Клинический случай не найден</h1>
        </div>

        <Link className="back-link" to={backTo}>
          Вернуться к списку
        </Link>
      </section>
    );
  }

  const modalityCount = getModalityCount(caseItem);

  return (
    <section>
      <Link className="back-link" to={backTo}>
        ← Вернуться к списку
      </Link>

      <div className="page-heading">
        <h1>{caseItem.id}</h1>
        <p>Подробная информация о клиническом случае</p>
      </div>

      <div className="details-summary">
        <article className="stat-card">
          <span>Пациент</span>
          <strong>{caseItem.patientId}</strong>
        </article>

        <article className="stat-card">
          <span>Дата осмотра</span>
          <strong>{caseItem.checkupDate}</strong>
        </article>

        <article className="stat-card">
          <span>Выборка</span>
          <strong>{caseItem.split}</strong>
        </article>

        <article className="stat-card">
          <span>Полнота данных</span>
          <strong>{modalityCount}/3</strong>
        </article>
      </div>

      <div className="details-grid">
        <article className="panel detail-panel">
          <h2>Диагнозы</h2>

          <div className="diagnosis-list">
            {caseItem.diagnosis.map((item) => (
              <span className="diagnosis-item" key={item}>
                {item}
              </span>
            ))}
          </div>
        </article>

        <article className="panel detail-panel">
          <h2>Жалобы пациента</h2>

          <p>{caseItem.chiefComplaint ?? "Данные отсутствуют"}</p>
        </article>

        <MediaSection title="Фотографии" files={caseItem.photographs} />

        <MediaSection title="Рентгенограммы" files={caseItem.radiographs} />
      </div>

      <p className="synthetic-notice">
        Данные синтетические. Пути к изображениям являются демонстрационными и
        не содержат реальных медиафайлов.
      </p>
    </section>
  );
}
