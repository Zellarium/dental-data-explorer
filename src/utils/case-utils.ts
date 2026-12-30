import type { DentalCase } from "../types/dental-case";

export interface CaseFilters {
  query: string;
  diagnosis: string;
  split: string;
  modality: string;
}

/** Определяет количество присутствующих модальностей. */
export function getModalityCount(item: DentalCase): number {
  return (
    Number(item.chiefComplaint !== null) +
    Number(item.photographs.length > 0) +
    Number(item.radiographs.length > 0)
  );
}

/** Фильтрует клинические случаи по заданным параметрам. */
export function filterCases(
  cases: readonly DentalCase[],
  filters: CaseFilters,
): DentalCase[] {
  const query = filters.query.trim().toLocaleLowerCase("ru-RU");

  return cases.filter((item) => {
    if (query) {
      const searchable = [
        item.id,
        item.patientId,
        item.checkupDate,
        ...item.diagnosis,
        item.chiefComplaint ?? "",
      ]
        .join(" ")
        .toLocaleLowerCase("ru-RU");

      if (!searchable.includes(query)) {
        return false;
      }
    }

    if (
      filters.diagnosis !== "all" &&
      !item.diagnosis.includes(filters.diagnosis)
    ) {
      return false;
    }

    if (filters.split !== "all" && item.split !== filters.split) {
      return false;
    }

    switch (filters.modality) {
      case "complete":
        return getModalityCount(item) === 3;

      case "incomplete":
        return getModalityCount(item) < 3;

      case "no-text":
        return item.chiefComplaint === null;

      case "no-photo":
        return item.photographs.length === 0;

      case "no-xray":
        return item.radiographs.length === 0;

      default:
        return true;
    }
  });
}

/** Сортирует копию массива, не изменяя исходный датасет. */
export function sortCases(
  cases: readonly DentalCase[],
  field: string,
  direction: "asc" | "desc",
): DentalCase[] {
  const modifier = direction === "asc" ? 1 : -1;

  return [...cases].sort((a, b) => {
    let result: number;

    switch (field) {
      case "patientId":
        result = a.patientId.localeCompare(b.patientId);
        break;

      case "checkupDate":
        result = a.checkupDate.localeCompare(b.checkupDate);
        break;

      case "diagnosis":
        result = a.diagnosis
          .join(", ")
          .localeCompare(b.diagnosis.join(", "), "ru-RU");
        break;

      case "modalities":
        result = getModalityCount(a) - getModalityCount(b);
        break;

      default:
        result = a.id.localeCompare(b.id);
    }

    return result * modifier || a.id.localeCompare(b.id);
  });
}
