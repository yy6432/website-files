import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ContactPage() {
  const navigate = useNavigate();
  const [clockClicks, setClockClicks] = useState(0);

  const handleClockClick = () => {
    const newClicks = clockClicks + 1;
    setClockClicks(newClicks);
    if (newClicks >= 6) {
      navigate('/admin');
    }
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="border border-white/5 bg-gradient-to-b from-transparent to-white/[0.02] p-6 md:p-8">
        <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block mb-4">Support & Logistics</span>
        <h1 className="text-4xl md:text-5xl font-serif text-white mb-4">聯繫中心</h1>
        <p className="text-sm text-white/40 max-w-sm leading-relaxed">歡迎聯絡我們 ‧ 竭誠為您服務</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#2c2c2e] border border-white/5 p-6 md:p-8 flex flex-col gap-6"
        >
          <h2 className="text-2xl font-serif text-[#00f2ff]">門市資訊</h2>
          
          <div className="flex flex-col gap-6">
            <div className="flex items-start gap-4">
              <div className="p-3 border border-white/10 text-[#00f2ff]">
                <MapPin strokeWidth={1.5} />
              </div>
              <div className="mt-1">
                <span className="block text-[13px] uppercase tracking-widest text-[#00f2ff] mb-1">Location</span>
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=三訊電腦+新北市三峽區和平街59號" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white text-sm hover:text-[#00f2ff] transition-colors"
                >
                  新北市三峽區和平街59號 <br/>
                  (三訊電腦 韋冠科技)
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 border border-white/10 text-[#00f2ff]">
                <Phone strokeWidth={1.5} />
              </div>
              <div className="mt-1">
                <span className="block text-[13px] uppercase tracking-widest text-[#00f2ff] mb-1">Direct Line</span>
                <a href="tel:02-2673-1866" className="text-white text-sm font-mono hover:text-[#00f2ff] transition-colors">
                  02-2673-1866
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 border border-white/10 text-[#00f2ff]">
                <MessageCircle strokeWidth={1.5} />
              </div>
              <div className="mt-1">
                <span className="block text-[13px] uppercase tracking-widest text-[#00f2ff] mb-1">LINE Chat</span>
                <a href="https://line.me/ti/p/0226723373" className="text-white text-sm font-mono hover:text-[#00f2ff] transition-colors">
                  0226723373
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div 
                className="p-3 border border-white/10 text-[#00f2ff]"
                onClick={handleClockClick}
              >
                <Clock strokeWidth={1.5} />
              </div>
              <div className="mt-1">
                <span className="block text-[13px] uppercase tracking-widest text-[#00f2ff] mb-1">Hours</span>
                <p className="text-white/80 text-sm font-mono leading-relaxed">
                  1-5: 09:00 - 21:00<br/>
                  6-7: 09:00 - 18:00
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="border border-white/5 min-h-[400px] lg:min-h-full bg-black relative p-2"
        >
          <div className="absolute inset-0 border border-white/10 m-2 pointer-events-none"></div>
          <iframe 
            src="https://www.google.com/maps?q=三訊電腦+新北市三峽區和平街59號&output=embed" 
            width="100%" 
            height="100%" 
            style={{ border: 0, minHeight: '400px', filter: 'invert(90%) hue-rotate(180deg) contrast(100%)' }} 
            allowFullScreen={false} 
            loading="lazy"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
}
