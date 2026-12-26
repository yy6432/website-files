import { useState, useEffect } from 'react';
import { getRepairData, saveRepairData } from '../store';
import { RepairRecord } from '../types';
import { Trash2, Plus, Save, Download, Upload } from 'lucide-react';
import { motion } from 'motion/react';

export default function AdminPage() {
  const [data, setData] = useState<RepairRecord[]>([]);

  useEffect(() => {
    setData(getRepairData());
  }, []);

  const handleAdd = () => {
    const newRecord: RepairRecord = {
      id: `2026${String(data.length + 1).padStart(3, '0')}`,
      date: new Date().toISOString().slice(0, 10),
      name: ``,
      device: '',
      status: '檢測中',
      notes: ''
    };
    setData([...data, newRecord]);
  };

  const handleUpdate = (index: number, field: keyof RepairRecord, value: string) => {
    const newData = [...data];
    newData[index] = { ...newData[index], [field]: value };
    setData(newData);
  };

  const handleDelete = (index: number) => {
    if (confirm('確定刪除此單據？')) {
      const newData = data.filter((_, i) => i !== index);
      setData(newData);
    }
  };

  const handleSave = () => {
    saveRepairData(data);
    alert('資料已儲存！');
  };

  const handleExport = () => {
    const exportData = data.map(item => ({
      "單號": item.id,
      "日期": item.date,
      "姓名": item.name,
      "設備": item.device,
      "進度": item.status,
      "備註": item.notes
    }));
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'data.json';
    a.click();
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const json = JSON.parse(event.target?.result as string);
        const importedData: RepairRecord[] = json.map((item: any) => ({
          id: item["單號"] || "",
          date: item["日期"] || "",
          name: item["姓名"] || "",
          device: item["設備"] || "",
          status: item["進度"] || "",
          notes: item["備註"] || ""
        }));
        setData(importedData);
        saveRepairData(importedData);
        alert('資料匯入成功！');
      } catch (err) {
        alert('檔案格式錯誤');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="flex flex-col gap-12">
      <div className="border border-white/5 bg-gradient-to-b from-transparent to-white/[0.02] p-10 md:p-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block mb-4">Command Center</span>
          <h1 className="text-3xl font-serif text-white mb-2">系統後台</h1>
          <p className="text-xs text-white/40">維修單進度管理與資料維護</p>
        </div>
        <div className="flex flex-wrap gap-4">
          <button 
            onClick={handleAdd}
            className="flex items-center gap-2 border border-white/20 hover:bg-white/5 text-white text-[10px] uppercase tracking-[0.2em] px-6 py-3 transition-colors"
          >
            <Plus strokeWidth={1.5} className="h-4 w-4" /> 新增單據
          </button>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={handleExport}
              className="flex items-center gap-2 border border-white/20 hover:bg-white/5 text-[#00f2ff] text-[10px] uppercase tracking-[0.2em] px-4 py-3 transition-colors"
              title="匯出資料"
            >
              <Download strokeWidth={1.5} className="h-4 w-4" /> 存檔下載
            </button>
            <label className="flex items-center gap-2 border border-white/20 hover:bg-white/5 text-[#00f2ff] text-[10px] uppercase tracking-[0.2em] px-4 py-3 transition-colors cursor-pointer" title="匯入資料">
              <Upload strokeWidth={1.5} className="h-4 w-4" /> 匯入檔案
              <input type="file" accept=".json" onChange={handleImport} className="hidden" />
            </label>
            <button 
              onClick={handleSave}
              className="flex items-center gap-2 bg-[#00f2ff] hover:bg-[#00f2ff]/80 text-[#0a0e14] text-[10px] uppercase tracking-[0.2em] px-6 py-3 font-bold transition-colors shadow-[0_0_20px_rgba(0,242,255,0.2)]"
            >
              <Save strokeWidth={1.5} className="h-4 w-4" /> 儲存變更
            </button>
          </div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="border border-white/5 bg-[#2c2c2e] overflow-x-auto"
      >
        <table className="w-full text-left border-collapse min-w-[800px]">
          <thead>
            <tr className="border-b border-white/10 bg-[#3a3a3c]">
              <th className="px-4 py-6 text-[13px] uppercase tracking-widest text-[#00f2ff] w-[120px]">單號</th>
              <th className="px-3 py-6 text-[13px] uppercase tracking-widest text-[#00f2ff] whitespace-nowrap w-[140px]">日期</th>
              <th className="px-3 py-6 text-[13px] uppercase tracking-widest text-[#00f2ff] whitespace-nowrap w-[130px]">姓名</th>
              <th className="px-3 py-6 text-[13px] uppercase tracking-widest text-[#00f2ff] w-[180px]">送修設備</th>
              <th className="px-3 py-6 text-[13px] uppercase tracking-widest text-[#00f2ff] whitespace-nowrap w-[140px]">目前進度</th>
              <th className="p-6 text-[13px] uppercase tracking-widest text-[#00f2ff] text-center w-[60px]">刪除</th>
            </tr>
          </thead>
          {data.map((item, idx) => (
            <tbody key={idx} className="border-b border-white/5 hover:bg-white/[0.02] transition-colors group">
              <tr>
                <td className="px-4 pt-4 pb-1">
                  <input 
                    type="text" 
                    value={item.id} 
                    onChange={(e) => handleUpdate(idx, 'id', e.target.value)}
                    className="w-full bg-transparent text-white font-mono text-[13px] outline-none border border-transparent focus:border-[#00f2ff]/50 p-2"
                  />
                </td>
                <td className="px-2 pt-4 pb-1">
                  <input 
                    type="date" 
                    value={item.date} 
                    onChange={(e) => handleUpdate(idx, 'date', e.target.value)}
                    className="w-full bg-transparent text-white font-mono text-[13px] outline-none border border-transparent focus:border-[#00f2ff]/50 p-2 [color-scheme:dark]"
                  />
                </td>
                <td className="px-2 pt-4 pb-1">
                  <input 
                    type="text" 
                    value={item.name} 
                    onChange={(e) => handleUpdate(idx, 'name', e.target.value)}
                    className="w-full bg-transparent text-white text-sm outline-none border border-transparent focus:border-[#00f2ff]/50 p-2"
                  />
                </td>
                <td className="px-2 pt-4 pb-1">
                  <input 
                    type="text" 
                    value={item.device} 
                    onChange={(e) => handleUpdate(idx, 'device', e.target.value)}
                    className="w-full bg-transparent text-white text-sm outline-none border border-transparent focus:border-[#00f2ff]/50 p-2"
                  />
                </td>
                <td className="px-2 pt-4 pb-1">
                  <select 
                    value={item.status} 
                    onChange={(e) => handleUpdate(idx, 'status', e.target.value)}
                    className="w-full bg-[#2c2c2e] text-[#00f2ff] text-sm outline-none border border-white/10 p-2"
                  >
                    <option value="檢測中">檢測中</option>
                    <option value="待料更換">待料更換</option>
                    <option value="維修中">維修中</option>
                    <option value="完工">完工 (待取)</option>
                    <option value="已取件">已取件</option>
                  </select>
                </td>
                <td className="p-2 pt-4 text-center">
                  <button 
                    onClick={() => handleDelete(idx)}
                    className="p-2 text-red-500/50 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                  >
                    <Trash2 strokeWidth={1.5} className="h-5 w-5 mx-auto" />
                  </button>
                </td>
              </tr>
              <tr>
                <td colSpan={6} className="px-4 pb-4 pt-1">
                  <div className="flex items-center gap-3">
                    <span className="text-[#00f2ff]/60 text-[13px] whitespace-nowrap uppercase tracking-widest group-focus-within:text-[#00f2ff] transition-colors">備註 / 故障情形</span>
                    <input 
                      type="text" 
                      value={item.notes} 
                      onChange={(e) => handleUpdate(idx, 'notes', e.target.value)}
                      className="flex-1 bg-transparent text-white text-sm outline-none border border-transparent focus:border-[#00f2ff]/50 p-2 rounded"
                      placeholder="請輸入故障情形細節..."
                    />
                  </div>
                </td>
              </tr>
            </tbody>
          ))}
          {data.length === 0 && (
            <tbody>
              <tr>
                <td colSpan={6} className="p-10 text-center text-[10px] uppercase tracking-widest text-[#00f2ff]/50">
                  目前沒有維修紀錄。點擊上方「新增單據」。
                </td>
              </tr>
            </tbody>
          )}
        </table>
      </motion.div>
    </div>
  );
}
