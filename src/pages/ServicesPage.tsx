import { motion } from 'motion/react';
import pcIcon from '../assets/images/icon_pc_1779524788733.png';
import laptopIcon from '../assets/images/icon_laptop_1779524807495.png';
import networkIcon from '../assets/images/icon_network_1779524824694.png';
import databaseIcon from '../assets/images/icon_database_1779524837972.png';
import securityIcon from '../assets/images/icon_security_1779524853045.png';
import serverIcon from '../assets/images/icon_server_1779524871623.png';
import printerIcon from '../assets/images/icon_printer_1779524887456.png';
import monitorplayIcon from '../assets/images/icon_monitorplay_1779524911371.png';
import partsIcon from '../assets/images/icon_parts_1779525136612.png';

export default function ServicesPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="border border-white/5 bg-gradient-to-b from-transparent to-white/[0.02] p-6 md:p-8">
        <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block mb-4">Service Catalog</span>
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">核心服務清單</h1>
        <p className="text-sm text-white/40 max-w-sm leading-relaxed">全方位的 IT 支援，解決您從居家到企業的所有數位難題。</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        <ServiceCard 
          icon={pcIcon} 
          title="電腦維修組裝" 
          items={["硬體故障診斷", "全品牌主機排除", "系統重灌與優化"]} 
        />
        <ServiceCard 
          icon={laptopIcon} 
          title="筆電專業維修" 
          items={["液晶面板破裂更換", "電池鍵盤老化維修", "內部清灰散熱處理"]} 
        />
        <ServiceCard 
          icon={networkIcon} 
          title="企業網路規劃" 
          items={["商用 WiFi 佈建", "有線網路佈線工程", "頻寬優化與控管"]} 
        />
        <ServiceCard 
          icon={databaseIcon} 
          title="資料備份救援" 
          items={["硬碟誤刪資料救回", "電腦系統完整轉移", "異地備份機制建立"]} 
        />
        <ServiceCard 
          icon={securityIcon} 
          title="病毒清除資安" 
          items={["惡意勒索程式清除", "防毒系統建置", "資安防護與通報"]} 
        />
        <ServiceCard 
          icon={serverIcon} 
          title="伺服器整合" 
          items={["NAS 備份系統", "檔案共用權限控管", "VPN 遠端存取設定"]} 
        />
        <ServiceCard 
          icon={printerIcon} 
          title="印表機維修" 
          items={["卡紙連線問題排除", "碳粉墨水耗材更換", "網路列印共享設定"]} 
        />
        <ServiceCard 
          icon={monitorplayIcon} 
          title="螢幕顯示器維修" 
          items={["黑屏無法啟動", "供電模組檢修", "液晶面板更換評估"]} 
        />
        <ServiceCard 
          icon={partsIcon} 
          title="硬體零組件升級" 
          items={["硬碟無痛轉移 SSD", "記憶體擴充與檢測", "電競改裝排錯"]} 
        />
      </div>
    </div>
  );
}

function ServiceCard({ icon, title, items }: { icon: string, title: string, items: string[] }) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="bg-[#2c2c2e] border border-white/5 p-4 md:p-6 flex flex-col items-center transition-colors hover:bg-white/[0.02] group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,#00f2ff11,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="mb-3 md:mb-8 relative z-10 w-full flex items-center justify-center h-16 md:h-32">
        <img src={icon} alt={title} referrerPolicy="no-referrer" className="w-full h-full object-contain filter drop-shadow-[0_0_8px_rgba(0,242,255,0.4)] md:scale-[1.5] origin-center" />
      </div>
      <h3 className="text-[15px] md:text-xl font-serif text-white mb-2 md:mb-4 relative z-10 text-center">{title}</h3>
      <ul className="space-y-1 md:space-y-2 flex-grow relative z-10 w-fit mx-auto">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2 md:gap-4 text-[12px] font-sans text-white/40">
            <span className="text-[#00f2ff] font-serif text-[12px] leading-tight mt-[2px] md:mt-0">I</span>
             {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
