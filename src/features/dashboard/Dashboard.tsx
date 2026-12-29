import { dentalDataset } from "../../data/dataset";

/** Отображает общую статистику и примеры записей датасета. */
export default function Dashboard() {
  const totalCases = dentalDataset.length;

  const totalPatients = new Set(dentalDataset.map((item) => item.patientId))
    .size;

  const completeCases = dentalDataset.filter(
    (item) =>
      item.chiefComplaint !== null &&
      item.photographs.length > 0 &&
      item.radiographs.length > 0,
  ).length;

  const incompleteCases = totalCases - completeCases;

  return (
    <section>
      <div className="page-heading">
        <h1>Обзор датасета</h1>
        <p>Синтетические стоматологические данные</p>
      </div>

      <div className="statistics-grid">
        <article className="stat-card">
          <span>Клинические случаи</span>
          <strong>{totalCases}</strong>
        </article>

        <article className="stat-card">
          <span>Пациенты</span>
          <strong>{totalPatients}</strong>
        </article>

        <article className="stat-card">
          <span>Полные записи</span>
          <strong className="positive">{completeCases}</strong>
        </article>

        <article className="stat-card">
          <span>Неполные записи</span>
          <strong>{incompleteCases}</strong>
        </article>
      </div>

      <article className="panel">
        <h2>Примеры клинических случаев</h2>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Случай</th>
                <th>Пациент</th>
                <th>Диагноз</th>
                <th>Фото</th>
                <th>Рентген</th>
                <th>Выборка</th>
              </tr>
            </thead>

            <tbody>
              {dentalDataset.slice(0, 5).map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.patientId}</td>
                  <td>{item.diagnosis.join(", ")}</td>
                  <td>{item.photographs.length}</td>
                  <td>{item.radiographs.length}</td>
                  <td>{item.split}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}
