import type { DentalCase } from "../types/dental-case";
import { getModalityCount } from "./case-utils";

/** Подсчитывает число случаев для каждого диагноза. */
export function getDiagnosisDistribution(cases: readonly DentalCase[]) {
  const counts = new Map<string, number>();

  for (const item of cases) {
    for (const diagnosis of new Set(item.diagnosis)) {
      counts.set(diagnosis, (counts.get(diagnosis) ?? 0) + 1);
    }
  }

  return Array.from(counts, ([name, value]) => ({ name, value })).sort(
    (a, b) => b.value - a.value || a.name.localeCompare(b.name, "ru-RU"),
  );
}

/** Подсчитывает наличие и отсутствие каждой модальности. */
export function getModalityAvailability(cases: readonly DentalCase[]) {
  const availability = [
    {
      name: "Текст",
      available: cases.filter((item) => item.chiefComplaint !== null).length,
    },
    {
      name: "Фото",
      available: cases.filter((item) => item.photographs.length > 0).length,
    },
    {
      name: "Рентген",
      available: cases.filter((item) => item.radiographs.length > 0).length,
    },
  ];

  return availability.map((item) => ({
    ...item,
    missing: cases.length - item.available,
  }));
}

/** Подсчитывает число случаев по количеству доступных модальностей. */
export function getCompletenessDistribution(cases: readonly DentalCase[]) {
  return [0, 1, 2, 3].map((count) => ({
    name: `${count}/3`,
    value: cases.filter((item) => getModalityCount(item) === count).length,
  }));
}

/** Подсчитывает число случаев в каждой выборке. */
export function getSplitDistribution(cases: readonly DentalCase[]) {
  return (["train", "validation", "test"] as const).map((split) => ({
    name: split,
    value: cases.filter((item) => item.split === split).length,
  }));
}
