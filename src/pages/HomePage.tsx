import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, CircleDollarSign, Zap, Award, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="flex flex-col gap-6">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden border border-white/5 bg-gradient-to-b from-transparent to-white/[0.02] p-6 md:p-8"
      >
        <div className="absolute inset-0 bg-[#00f2ff]/5 blur-3xl rounded-full pointer-events-none"></div>
        <div className="relative z-10 flex flex-col lg:flex-row justify-between items-start lg:items-end h-full gap-8 lg:gap-12">
          <div className="space-y-4 shrink-0">
            <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block font-sans">Since 1988</span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight">專業技術<br/>熱誠服務</h1>
          </div>
          <p className="text-base md:text-lg font-bold text-[#00f2ff] max-w-2xl lg:max-w-md leading-relaxed drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] filter brightness-110">
            一站式數位解決方案。我們提供最透明的維修報價與高品質技術支援。解決藍屏、無法開機、筆電損壞、企業網路建置等各類問題。為大三鶯地區提供即時、專業的到府服務。
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
        <AdvantageCard 
          icon={<ShieldCheck className="w-8 h-8 text-[#00f2ff] transition-transform duration-500 group-hover:scale-125 group-hover:rotate-3" />}
          title="專業技術"
          desc="擁有超過 30 年實務經驗，精準判斷並解決各類疑難雜症"
        />
        <AdvantageCard 
          icon={<CircleDollarSign className="w-8 h-8 text-[#00f2ff] transition-transform duration-500 group-hover:scale-125 group-hover:-rotate-3" />}
          title="價格透明"
          desc="堅持先檢測後報價，確認費用與項目後才進行維修"
        />
        <AdvantageCard 
          icon={<Zap className="w-8 h-8 text-[#00f2ff] transition-transform duration-500 group-hover:scale-125 group-hover:rotate-[-10deg]" />}
          title="快速完修"
          desc="常備各類重點零組件庫存，提供高效率的檢修服務"
        />
        <AdvantageCard 
          icon={<Award className="w-8 h-8 text-[#00f2ff] transition-transform duration-500 group-hover:scale-125 group-hover:translate-y-[-4px]" />}
          title="品質保固"
          desc="嚴格把關維修零件品質，提供完善的售後保固與技術支援"
        />
      </div>

      <div className="border border-white/5 bg-[#2c2c2e] p-8 md:p-12 relative overflow-hidden flex flex-col items-center">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#00f2ff]/5 blur-[100px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#00f2ff]/5 blur-[100px] rounded-full pointer-events-none"></div>
        
        <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block mb-4 relative z-10">Standard Workflow</span>
        <h3 className="text-3xl font-serif text-white mb-12 text-center relative z-10">標準服務流程</h3>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 w-full relative z-10">
          <ProcessStep num="01" title="聯絡諮詢" desc="透過電話、LINE 或親臨現場描述您的設備問題" />
          <ProcessStep num="02" title="專業檢測" desc="由工程師進行硬體與系統檢測" />
          <ProcessStep num="03" title="透明報價" desc="提供詳細問題原因與維修方案" />
          <ProcessStep num="04" title="安心完修" desc="確認同意後維修，並提供保證" />
        </div>

        <div className="mt-12 flex flex-wrap justify-center gap-4 relative z-10">
          <Link to="/services" className="flex items-center gap-2 border border-white/20 bg-white/5 px-8 py-4 text-[14px] font-medium tracking-widest text-white hover:bg-white/10 transition-colors">
            查看服務項目 <ArrowRight className="w-4 h-4" />
          </Link>
          <Link to="/contact" className="flex items-center gap-2 border border-[#00f2ff]/30 bg-[#00f2ff]/10 px-8 py-4 text-[14px] font-medium tracking-widest text-[#00f2ff] hover:bg-[#00f2ff]/20 transition-colors">
            立即預約檢測 <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function AdvantageCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="bg-[#2c2c2e] border border-white/5 p-4 md:p-6 flex flex-col items-center transition-colors hover:bg-white/[0.02] group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,#00f2ff11,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="mb-3 md:mb-6 relative z-10 w-full flex items-center justify-center h-16 md:h-24">
        <div className="p-2 md:p-3 bg-white/5 rounded-xl border border-white/5 group-hover:border-[#00f2ff]/30 transition-colors flex items-center justify-center">
          {icon}
        </div>
      </div>
      <h3 className="text-[15px] md:text-xl font-serif text-white mb-2 md:mb-4 relative z-10 text-center">{title}</h3>
      <p className="text-[12px] text-white/40 leading-relaxed font-sans relative z-10 flex-grow text-center px-1">{desc}</p>
    </motion.div>
  );
}

function ProcessStep({ num, title, desc }: { num: string; title: string; desc: string }) {
  return (
    <div className="flex flex-col items-center text-center group">
      <span className="text-[30px] font-serif text-white/10 mb-2 md:mb-4 group-hover:text-[#00f2ff]/30 transition-colors">{num}</span>
      <h4 className="text-[14px] md:text-lg font-serif text-white mb-1 md:mb-2">{title}</h4>
      <p className="text-[12px] text-white/40 leading-relaxed font-sans max-w-[200px]">{desc}</p>
    </div>
  );
}
