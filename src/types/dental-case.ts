export type DatasetSplit = "train" | "validation" | "test";

export interface DentalCase {
  id: string;
  patientId: string;
  checkupDate: string;
  diagnosis: string[];
  chiefComplaint: string | null;
  photographs: string[];
  radiographs: string[];
  split: DatasetSplit;
}
