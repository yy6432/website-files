import { RepairRecord } from './types';
import { initialRepairData } from './data';

const STORAGE_KEY = 'repair_data_v1';

export function getRepairData(): RepairRecord[] {
  const data = localStorage.getItem(STORAGE_KEY);
  if (data) {
    try {
      return JSON.parse(data);
    } catch (e) {
      return initialRepairData;
    }
  }
  // Initialize on first load
  localStorage.setItem(STORAGE_KEY, JSON.stringify(initialRepairData));
  return initialRepairData;
}

export function saveRepairData(data: RepairRecord[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}
