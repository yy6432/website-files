import { motion } from 'motion/react';

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-6 max-w-5xl">
      <div className="border border-white/5 bg-gradient-to-b from-transparent to-white/[0.02] p-6 md:p-8">
        <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block mb-4">Laboratory History</span>
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">關於我們</h1>
        <p className="text-sm text-white/40 max-w-sm leading-relaxed">深耕三峽 ‧ 專業誠信的在地首選</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex flex-col gap-6"
        >
          <h2 className="text-3xl font-serif text-[#00f2ff]">超過 30 年的技術淬鍊</h2>
          
          <div className="space-y-6 text-white/50 leading-relaxed text-[13px] font-sans">
            <p>
              我們深耕新北市三峽、鶯歌、樹林、土城及北大特區多年，始終秉持著「專業技術、誠信至上、即時服務」的經營理念，致力於為在地居民與中小企業提供可靠的電腦維修、電腦買賣與 IT 資訊技術支援。
            </p>
            <p>
              無論是個人的桌上型電腦維修、筆記型電腦升級、客製化電腦組裝、精選周邊耗材零售，還是企業級的高速網路規劃、伺服器建置、資料備份，我們皆擁有豐富的實戰經驗。
            </p>
            <div className="border-l border-[#00f2ff] pl-6 py-2 mt-4">
              <p className="text-white/80 font-serif italic tracking-wide text-sm">
                "我們堅持先檢測、後報價，流程透明，並嚴選品質穩定的硬體零組件與耗材。未來我們將持續精進技術，提供更安心、省心的專業服務。"
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative overflow-hidden border border-white/10 aspect-square lg:aspect-[4/5] bg-[#2c2c2e]"
        >
          <img 
            src="https://images.unsplash.com/photo-1597733336794-12d05021d510?auto=format&fit=crop&w=800&q=80" 
            alt="專業維修" 
            className="w-full h-full object-cover opacity-60 mix-blend-luminosity hover:opacity-100 transition-opacity duration-700"
          />
          <div className="absolute inset-0 border-[10px] border-[#1c1c1e]/50 pointer-events-none"></div>
        </motion.div>
      </div>
    </div>
  );
}
