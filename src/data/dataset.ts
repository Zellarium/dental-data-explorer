import { generateDataset } from "./generator";

export const DATASET_SIZE = 5000;
export const DATASET_SEED = 42;

export const dentalDataset = generateDataset(DATASET_SIZE, DATASET_SEED);
