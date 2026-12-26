import { motion } from 'motion/react';
import cable2Icon from '../assets/images/icon_cable2_1779525035780.png';
import speakerIcon from '../assets/images/icon_speaker_1779525052481.png';
import mouseIcon from '../assets/images/icon_mouse_1779525071065.png';
import storageIcon from '../assets/images/icon_storage_1779525086651.png';
import keyboardIcon from '../assets/images/icon_keyboard_1779525101958.png';
import cableIcon from '../assets/images/icon_cable_1779525118839.png';
import partsIcon from '../assets/images/icon_parts_1779525136612.png';
import fanIcon from '../assets/images/icon_fan_1779525154687.png';
import networkIcon from '../assets/images/icon_network_1779524824694.png';

export default function ProductsPage() {
  return (
    <div className="flex flex-col gap-6">
      <div className="border border-white/5 bg-gradient-to-b from-transparent to-white/[0.02] p-6 md:p-8">
        <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block mb-4">Hardware Archive</span>
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">精選數位商品</h1>
        <p className="text-sm text-white/40 max-w-sm leading-relaxed">品質穩定有保障，提供各大品牌嚴選周邊設備。</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6">
        <ProductCard 
          icon={cable2Icon} 
          title="影音傳輸線" 
          items={["HDMI 2.1 高速線材", "DisplayPort 連接線", "各類轉接轉接頭"]} 
        />
        <ProductCard 
          icon={speakerIcon} 
          title="聲音設備" 
          items={["抗噪耳機麥克風", "高音質立體聲喇叭", "無線藍牙耳機組"]} 
        />
        <ProductCard 
          icon={mouseIcon} 
          title="滑鼠專區" 
          items={["羅技原廠有線滑鼠", "靜音藍牙無線滑鼠", "高準度電競滑鼠"]} 
        />
        <ProductCard 
          icon={storageIcon} 
          title="儲存裝置" 
          items={["高速防震隨身碟", "外接 SSD 固態硬碟", "大容量備份硬碟"]} 
        />
        <ProductCard 
          icon={keyboardIcon} 
          title="鍵盤專區" 
          items={["機械式電競鍵盤", "靜音防水鍵盤組", "無線鍵鼠超值組"]} 
        />
        <ProductCard 
          icon={cableIcon} 
          title="高速網路線" 
          items={["CAT6 純銅網路線", "客製長度手工壓製", "高穩定扁平網路線"]} 
        />
        <ProductCard 
          icon={partsIcon} 
          title="電腦零件" 
          items={["高效能雙通道記憶體", "各大廠牌獨立顯示卡", "高瓦數穩定電源供應器"]}
        />
        <ProductCard 
          icon={fanIcon} 
          title="電腦散熱" 
          items={["極靜音塔式散熱器", "專業級高效能導熱膏", "機殼對流散熱風扇"]} 
        />
        <ProductCard 
          icon={networkIcon} 
          title="網通設備" 
          items={["Wi-Fi 無線分享器", "多埠網路交換器", "隨插即用無線網卡"]} 
        />
      </div>
    </div>
  );
}

function ProductCard({ icon, title, items }: { icon: string, title: string, items: string[] }) {
  return (
    <motion.div 
      whileHover={{ y: -2 }}
      className="bg-[#2c2c2e] border border-white/5 p-4 md:p-6 flex flex-col items-center transition-colors hover:bg-white/[0.02] group relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_100%,#00f2ff11,transparent_50%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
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
