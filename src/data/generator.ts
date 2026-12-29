import type { DentalCase, DatasetSplit } from "../types/dental-case";

const DIAGNOSES = [
  "Кариес",
  "Пульпит",
  "Периодонтит",
  "Гингивит",
  "Пародонтит",
  "Клинических признаков нет",
] as const;

const COMPLAINTS = [
  "Боль при жевании",
  "Чувствительность к холодному",
  "Кровоточивость дёсен",
  "Периодическая зубная боль",
  "Плановый осмотр без жалоб",
] as const;

/** Создаёт воспроизводимый генератор псевдослучайных чисел. */
function createRandom(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state = (Math.imul(1664525, state) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

/** Выбирает случайный элемент непустого массива. */
function pick<T>(items: readonly T[], random: () => number): T {
  return items[Math.floor(random() * items.length)]!;
}

/** Создаёт ссылки на условные медиафайлы. */
function createMedia(folder: string, caseId: string, count: number): string[] {
  return Array.from(
    { length: count },
    (_, index) => `synthetic/${folder}/${caseId}-${index + 1}.jpg`,
  );
}

/** Генерирует клинические случаи с разделением по пациентам. */
export function generateDataset(count = 5000, seed = 42): DentalCase[] {
  if (!Number.isInteger(count) || count < 0) {
    throw new RangeError(
      "Количество записей должно быть целым и неотрицательным",
    );
  }

  const random = createRandom(seed);
  const patientCount = Math.ceil(count * 0.65);

  const patientSplits = Array.from(
    { length: patientCount },
    (): DatasetSplit => {
      const value = random();

      if (value < 0.7) return "train";
      if (value < 0.85) return "validation";

      return "test";
    },
  );

  return Array.from({ length: count }, (_, index) => {
    const id = `CASE-${String(index + 1).padStart(5, "0")}`;

    const patientIndex = index % patientCount;

    const patientId = `PAT-${String(patientIndex + 1).padStart(5, "0")}`;

    const primaryDiagnosis = pick(DIAGNOSES, random);
    const diagnosis: string[] = [primaryDiagnosis];

    if (primaryDiagnosis !== "Клинических признаков нет" && random() < 0.2) {
      diagnosis.push(
        pick(
          DIAGNOSES.filter(
            (item) =>
              item !== primaryDiagnosis && item !== "Клинических признаков нет",
          ),
          random,
        ),
      );
    }

    const photoCount = random() < 0.82 ? 1 + Math.floor(random() * 4) : 0;

    const radiographCount = random() < 0.55 ? 1 + Math.floor(random() * 2) : 0;

    const checkupDate = new Date(
      Date.UTC(2024, 0, 1) + Math.floor(random() * 731) * 86400000,
    )
      .toISOString()
      .slice(0, 10);

    return {
      id,
      patientId,
      checkupDate,
      diagnosis,

      chiefComplaint: random() < 0.84 ? pick(COMPLAINTS, random) : null,

      photographs: createMedia("photos", id, photoCount),

      radiographs: createMedia("radiographs", id, radiographCount),

      split: patientSplits[patientIndex]!,
    };
  });
}
