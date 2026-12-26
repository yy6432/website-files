import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { Home, Cpu, Search, Send, Settings, Boxes, IdCard, Headset, Phone } from 'lucide-react';

const LineIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M24 10.304c0-5.369-5.383-9.738-12-9.738-6.616 0-12 4.369-12 9.738 0 4.814 4.269 8.846 10.036 9.608.391.084.922.258 1.057.592.122.303.08.778.039 1.085l-.171 1.027c-.053.303-.242 1.186 1.039.647 1.281-.54 6.911-4.069 9.428-6.967 1.739-1.907 2.572-3.843 2.572-5.992zm-15.602 1.43c-.22-.057-.42-.178-.567-.344-.146-.167-.23-.38-.236-.606v-3.238c.006-.226.09-.439.236-.606.147-.166.347-.287.567-.344.22-.057.45-.035.65.063.2.098.361.266.456.474l1.326 3.208V7.126c0-.495.402-.897.897-.897s.897.402.897.897v4.656c-.006.226-.09-.439-.236.606-.147.166-.347.287-.567.344-.22.057-.45.035-.65-.063l-2.023-4.89v3.854c0 .495-.402.897-.897.897-.249.006-.487-.091-.664-.268-.176-.177-.275-.415-.269-.664zm7.654.51h-2.923c-.495 0-.897-.402-.897-.897v-4.656c0-.495.402-.897.897-.897s.897.402.897.897V11.23h2.026c.495 0 .897.402.897.897s-.402.897-.897.897zm4.729-2.02H18.9v1.123h1.88c.495 0 .897.402.897.897s-.402.897-.897.897h-2.777c-.495 0-.897-.402-.897-.897v-4.656c0-.495.402-.897.897-.897h2.777c.495 0 .897.402.897.897s-.402.897-.897.897H18.9v.944h1.88c.495 0 .897.402.897.897s-.402.897-.897.897zm-11.89-2.615v4.65c0 .495-.402.897-.897.897s-.897-.402-.897-.897v-4.65c0-.495.402-.897.897-.897s.897.402.897.897z" />
  </svg>
);

export default function Layout() {
  return (
    <div className="flex min-h-screen bg-[#0a0a0c] text-[#e5e5e5] font-sans selection:bg-[#00f2ff] selection:text-[#0a0a0c] relative overflow-x-hidden">
      {/* Blueprint Grid Background */}
      <div className="fixed inset-0 pointer-events-none z-0" 
           style={{
             backgroundImage: 'linear-gradient(rgba(0, 242, 255, 0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 242, 255, 0.04) 1px, transparent 1px)',
             backgroundSize: '30px 30px',
             backgroundPosition: 'center center'
           }}
      ></div>
      {/* Vignette effect */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,#0a0a0c_100%)]"></div>
      
      {/* Sidebar Desktop */}
      <aside className="fixed bottom-0 left-0 top-0 z-50 flex h-20 w-full flex-row items-center justify-between border-t border-white/5 bg-[#2c2c2e]/98 px-4 backdrop-blur-md md:h-screen md:w-[220px] lg:w-[280px] md:flex-col md:items-stretch md:justify-start md:border-r md:border-t-0 md:px-4 lg:px-6 md:py-8 lg:py-12 md:overflow-y-auto md:overflow-x-hidden [&::-webkit-scrollbar]:hidden">
        <div className="hidden md:flex md:flex-col md:items-center md:pb-4 w-full shrink-0">
          <div className="flex h-20 w-20 lg:h-24 lg:w-24 items-center justify-center rounded-[1.2rem] border-[2px] border-[#00f2ff] p-1 shadow-[0_0_15px_rgba(0,242,255,0.3)] shrink-0">
            <div className="flex h-full w-full items-center justify-center overflow-hidden rounded-[0.9rem] bg-white p-0">
              <img src="/logo.jpg" alt="Sun Shiner Logo" className="w-full h-full object-contain scale-[1.2]" />
            </div>
          </div>
          <h2 className="mt-4 lg:mt-6 mb-2 lg:mb-4 text-[16px] lg:text-[20px] font-bold text-white tracking-widest whitespace-nowrap text-center shrink-0">三訊電腦 韋冠科技</h2>
        </div>

        <nav className="w-full h-full md:h-auto md:w-auto md:flex-1 md:mt-2 md:overflow-y-auto md:overflow-x-hidden [&::-webkit-scrollbar]:hidden flex items-center md:items-stretch">
          <ul className="flex w-full h-full items-center justify-between md:flex-col md:justify-start md:space-y-2 lg:space-y-4">
            <NavItem to="/" icon={<Home className="fill-current" strokeWidth={2.5} />} label="首頁" />
            <NavItem to="/services" icon={<Cpu strokeWidth={2.5} />} label="專業服務" />
            <NavItem to="/products" icon={<Boxes strokeWidth={2.5} />} label="周邊設備" />
            <NavItem to="/repair" icon={<Search strokeWidth={2.5} />} label="進度查詢" />
            <NavItem to="/about" icon={<IdCard strokeWidth={2.5} />} label="關於我們" />
            <NavItem to="/contact" icon={<Headset strokeWidth={2.5} />} label="聯繫中心" />
          </ul>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="relative z-10 mb-20 flex min-h-screen w-full flex-col px-4 py-6 md:mb-0 md:ml-[220px] lg:ml-[280px] md:px-8 md:py-8">
        <div className="flex-1">
          <Outlet />
        </div>
        
        <div className="mt-12 bg-transparent relative z-10 w-full">
          <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr] gap-6">
            <div className="border border-white/5 bg-black/50 p-6 md:p-8 flex flex-col justify-center">
              <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block mb-4">About the Lab</span>
              <h3 className="text-3xl font-serif text-white mb-6">關於三訊 韋冠</h3>
              <p className="text-sm text-white/40 leading-relaxed mb-6">
                三訊電腦創立於 1988 年，深耕三峽、鶯歌、樹林、土城與北大特區，提供電腦維修、筆電維修、電腦買賣、客製化組裝、周邊商品銷售、網路架設、資料備份與企業資訊系統整合服務。
              </p>
              <Link to="/about" className="inline-block border border-white/20 text-white text-[14px] uppercase tracking-[0.2em] px-10 py-4 hover:bg-white/5 transition-colors self-start">
                View History
              </Link>
            </div>
            <div className="border border-white/5 bg-black/50 p-6 md:p-8 flex flex-col justify-center">
              <span className="text-[#00f2ff] text-[13px] uppercase tracking-widest block mb-4">Operation Hours</span>
              <h3 className="text-3xl font-serif text-white mb-6">服務時間</h3>
              <ul className="space-y-6">
                <li className="flex flex-col gap-1">
                  <span className="text-[14px] uppercase tracking-tighter text-white/30">週一至週五</span>
                  <span className="font-mono text-[17px] text-white/80">09:00 - 21:00</span>
                </li>
                <li className="flex flex-col gap-1">
                  <span className="text-[14px] uppercase tracking-tighter text-white/30">週六至週日</span>
                  <span className="font-mono text-[17px] text-white/80">09:00 - 18:00</span>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="text-center pt-8 mt-8 border-t border-white/5 text-[10px] uppercase tracking-[0.2em] text-white/30 pb-4">
            © 1988-2026 三訊電腦 ‧ 韋冠科技 版權所有
          </div>
        </div>
      </main>

      {/* Floating Action Buttons */}
      <div className="fixed bottom-24 right-4 z-[9999] flex flex-col gap-4 md:bottom-10 md:right-10">
        <div className="group relative flex items-center justify-end">
          <a
            href="tel:02-2673-1866"
            className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-[1.2rem] border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:scale-110 group-hover:border-[#00f2ff]/30 group-hover:shadow-[0_0_20px_rgba(0,242,255,0.2)] bg-[#2c2c2e] hover:bg-[#2c2c2e]"
          >
            <Phone className="w-6 h-6 text-[#00f2ff] transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12" />
          </a>
        </div>
        
        <div className="group relative flex items-center justify-end">
          <a
            href="https://line.me/ti/p/0226723373"
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-[1.2rem] border border-white/10 shadow-[0_0_15px_rgba(0,0,0,0.5)] transition-all duration-300 group-hover:scale-110 group-hover:border-[#06c755]/30 group-hover:shadow-[0_0_20px_rgba(6,199,85,0.2)] bg-[#2c2c2e] hover:bg-[#2c2c2e]"
          >
            <LineIcon className="w-7 h-7 text-[#06c755] transition-transform duration-300 group-hover:scale-125 group-hover:rotate-12" />
          </a>
        </div>
      </div>
    </div>
  );
}

function NavItem({ to, icon, label, className = "" }: { to: string; icon: React.ReactNode; label: string; className?: string }) {
  return (
    <li className={`flex-1 md:w-full relative shrink-0 ${className}`}>
      <NavLink
        to={to}
        className={({ isActive }) =>
          `group flex flex-col md:flex-row items-center justify-center md:justify-start gap-1 md:gap-3 lg:gap-4 px-1 py-1 lg:py-2 md:px-3 lg:px-5 md:py-2 lg:py-3 text-[14px] sm:text-[16px] md:text-[16px] lg:text-[20px] font-bold tracking-wider md:tracking-widest transition-all duration-300 rounded-xl md:rounded-2xl mx-0.5 md:mx-0 ${
            isActive
              ? 'bg-[#3a3a3c] text-white shadow-[inset_0_3px_0_#00f2ff] md:shadow-[inset_4px_0_0_#00f2ff]'
              : 'text-[#888888] hover:text-[#cccccc]'
          }`
        }
      >
        {({ isActive }) => (
          <>
            <span className={`w-6 h-6 md:w-5 md:h-5 lg:w-7 lg:h-7 flex items-center justify-center transition-all duration-500 group-hover:scale-125 group-hover:-rotate-3 ${isActive ? 'text-[#00f2ff] drop-shadow-[0_0_8px_rgba(0,242,255,0.5)]' : 'group-hover:text-white'}`}>
              {icon}
            </span>
            <span className={isActive ? 'text-white' : ''}>{label}</span>
          </>
        )}
      </NavLink>
    </li>
  );
}



