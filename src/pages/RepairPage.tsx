import { useState } from 'react';
import { getRepairData } from '../store';
import { RepairRecord } from '../types';
import { motion } from 'motion/react';
import { Search } from 'lucide-react';

export default function RepairPage() {
  const [queryId, setQueryId] = useState('');
  const [result, setResult] = useState<RepairRecord | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = () => {
    if (!queryId.trim()) return;
    const data = getRepairData();
    const found = data.find(item => item.id === queryId.trim());
    setResult(found || null);
    setSearched(true);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[50vh] w-full max-w-2xl mx-auto gap-6">
      
      <div className="text-center w-full">
        <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block mb-4">Diagnostics Tracking</span>
        <h1 className="text-4xl font-serif text-white mb-4">維修進度查詢</h1>
        <p className="text-sm text-white/40">請輸入您的維修單號以追蹤最新進度</p>
      </div>

      <div className="bg-[#2c2c2e] border border-white/5 p-6 md:p-8 w-full flex flex-col gap-6 relative overflow-hidden group">
        <div className="absolute inset-0 bg-[#00f2ff]/5 blur-3xl rounded-full opacity-50 pointer-events-none"></div>
        
        <div className="relative z-10 space-y-4">
          <div className="relative">
            <input 
              type="text" 
              placeholder="輸入單號 (如: 2026001)" 
              value={queryId}
              onChange={(e) => setQueryId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full bg-[#1c1c1e] border border-white/10 px-6 py-5 text-sm font-mono text-white outline-none focus:border-[#00f2ff] transition-colors pr-16 placeholder:font-sans placeholder:text-white/20"
            />
            <button 
              onClick={handleSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-3 text-[#00f2ff] hover:bg-[#00f2ff]/10 transition-colors"
            >
              <Search strokeWidth={1.5} className="h-5 w-5" />
            </button>
          </div>

          <button 
            onClick={handleSearch}
            className="w-full py-5 bg-[#00f2ff] text-[#0a0e14] font-bold text-[14px] uppercase tracking-[0.2em] transition-transform hover:bg-[#00f2ff]/90 active:scale-[0.98] shadow-[0_0_20px_rgba(0,242,255,0.2)]"
          >
            開始連線查詢
          </button>
        </div>

        {searched && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`mt-4 p-8 border border-white/5 relative z-10 ${result ? 'bg-[#00f2ff]/[0.02]' : 'bg-red-500/5'}`}
          >
            {result ? (
              <div className="flex flex-col gap-6">
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-[13px] uppercase tracking-[0.2em] text-white/30">客戶姓名</span>
                  <span className="text-white text-sm">{result.name}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-[13px] uppercase tracking-[0.2em] text-white/30">送修設備</span>
                  <span className="text-white text-sm">{result.device}</span>
                </div>
                <div className="flex justify-between items-center border-b border-white/5 pb-4">
                  <span className="text-[13px] uppercase tracking-[0.2em] text-white/30">目前進度</span>
                  <span className="text-[#00f2ff] font-serif text-xl">{result.status}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[13px] uppercase tracking-[0.2em] text-white/30">備註 / 故障情形</span>
                  <span className="text-white/70 text-sm max-w-[60%] text-right">{result.notes || "無"}</span>
                </div>
              </div>
            ) : (
              <div className="text-center text-red-400 py-4 text-xs tracking-wider">
                找不到此單號，請確認輸入是否正確。
              </div>
            )}
          </motion.div>
        )}
      </div>

    </div>
  );
}
