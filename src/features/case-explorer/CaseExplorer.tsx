import { useSearchParams } from "react-router-dom";

import { dentalDataset } from "../../data/dataset";

import { filterCases, sortCases } from "../../utils/case-utils";

import CaseRow from "./CaseRow";
import "./CaseExplorer.css";

/** Отображает таблицу, поиск, фильтры и сортировку. */
export default function CaseExplorer() {
  const [searchParams, setSearchParams] = useSearchParams();

  const query = searchParams.get("q") ?? "";
  const diagnosis = searchParams.get("diagnosis") ?? "all";
  const split = searchParams.get("split") ?? "all";
  const modality = searchParams.get("modality") ?? "all";
  const sortBy = searchParams.get("sort") ?? "id";

  const direction = searchParams.get("direction") === "desc" ? "desc" : "asc";

  const diagnoses = [
    ...new Set(dentalDataset.flatMap((item) => item.diagnosis)),
  ].sort((a, b) => a.localeCompare(b, "ru-RU"));

  const filteredCases = filterCases(dentalDataset, {
    query,
    diagnosis,
    split,
    modality,
  });

  const sortedCases = sortCases(filteredCases, sortBy, direction);

  const queryString = searchParams.toString();
  const detailsSearch = queryString ? `?${queryString}` : "";

  /** Обновляет параметр фильтрации в URL. */
  function updateParam(name: string, value: string) {
    const next = new URLSearchParams(searchParams);

    if (value === "" || value === "all") {
      next.delete(name);
    } else {
      next.set(name, value);
    }

    setSearchParams(next, { replace: true });
  }

  /** Сбрасывает все фильтры и сортировку. */
  function resetFilters() {
    setSearchParams({}, { replace: true });
  }

  return (
    <section>
      <div className="page-heading">
        <h1>Клинические случаи</h1>
        <p>Поиск и исследование записей датасета</p>
      </div>

      <div className="panel filter-panel">
        <div className="case-filters">
          <label className="filter-field">
            Поиск
            <input
              type="search"
              value={query}
              placeholder="ID, диагноз, жалоба..."
              onChange={(event) => updateParam("q", event.target.value)}
            />
          </label>

          <label className="filter-field">
            Диагноз
            <select
              value={diagnosis}
              onChange={(event) => updateParam("diagnosis", event.target.value)}
            >
              <option value="all">Все диагнозы</option>

              {diagnoses.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>

          <label className="filter-field">
            Выборка
            <select
              value={split}
              onChange={(event) => updateParam("split", event.target.value)}
            >
              <option value="all">Все выборки</option>
              <option value="train">Train</option>
              <option value="validation">Validation</option>
              <option value="test">Test</option>
            </select>
          </label>

          <label className="filter-field">
            Полнота данных
            <select
              value={modality}
              onChange={(event) => updateParam("modality", event.target.value)}
            >
              <option value="all">Все записи</option>
              <option value="complete">Полные записи</option>
              <option value="incomplete">Неполные записи</option>
              <option value="no-text">Без текста</option>
              <option value="no-photo">Без фотографий</option>
              <option value="no-xray">Без рентгенограмм</option>
            </select>
          </label>

          <label className="filter-field">
            Сортировка
            <select
              value={sortBy}
              onChange={(event) => updateParam("sort", event.target.value)}
            >
              <option value="id">По ID случая</option>
              <option value="patientId">По ID пациента</option>
              <option value="checkupDate">По дате</option>
              <option value="diagnosis">По диагнозу</option>
              <option value="modalities">По полноте данных</option>
            </select>
          </label>

          <label className="filter-field">
            Направление
            <select
              value={direction}
              onChange={(event) => updateParam("direction", event.target.value)}
            >
              <option value="asc">По возрастанию</option>
              <option value="desc">По убыванию</option>
            </select>
          </label>
        </div>

        <div className="filter-actions">
          <button type="button" className="reset-button" onClick={resetFilters}>
            Сбросить фильтры
          </button>
        </div>
      </div>

      <article className="panel case-table-panel">
        <div className="case-table-toolbar">
          <h2>Записи датасета</h2>

          <span aria-live="polite">
            Найдено {sortedCases.length} из {dentalDataset.length}
          </span>
        </div>

        <div className="case-table-scroll">
          <table className="case-table">
            <thead>
              <tr>
                <th>Случай</th>
                <th>Пациент</th>
                <th>Дата</th>
                <th>Диагноз</th>
                <th>Жалоба</th>
                <th>Фото</th>
                <th>Рентген</th>
                <th>Выборка</th>
                <th>Полнота</th>
              </tr>
            </thead>

            <tbody>
              {sortedCases.map((item) => (
                <CaseRow key={item.id} item={item} search={detailsSearch} />
              ))}

              {sortedCases.length === 0 && (
                <tr>
                  <td colSpan={9} className="empty-table">
                    Записи не найдены
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </article>
    </section>
  );
}
