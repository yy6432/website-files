import { RepairRecord } from './types';

export const initialRepairData: RepairRecord[] = [
  { id: "2026001", date: "2026-05-19", name: "張*先生", device: "華碩筆電", status: "檢測中", notes: "初步判定硬碟損壞，待客戶確認是否更換。" },
  { id: "2026002", date: "2026-05-19", name: "林*小姐", device: "DIY桌機", status: "待料更換", notes: "顯示卡晶片缺料，預計週四到貨。" },
  { id: "2026003", date: "2026-05-19", name: "陳*先生", device: "聯想主機", status: "完工", notes: "系統重灌完成，優化完畢，可於營業時間內前來取件。" }
];
