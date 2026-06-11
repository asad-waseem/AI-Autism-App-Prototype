import { ReactNode } from "react";
import { Outlet } from "react-router-dom";

export function MobileLayout() {
  return (
    <div className="flex justify-center items-center h-screen w-full bg-slate-900 sm:p-4">
      <div className="relative w-full h-full max-w-[430px] max-h-[932px] sm:h-[850px] bg-[#f8fafc] sm:rounded-[3rem] shadow-2xl sm:border-[12px] sm:border-slate-800 overflow-hidden flex flex-col">
        {/* Notch simulation for desktop */}
        <div className="absolute top-0 inset-x-0 h-6 flex justify-center z-50 pointer-events-none hidden sm:flex">
          <div className="w-32 h-6 bg-slate-800 rounded-b-2xl"></div>
        </div>
        
        {/* Content Area */}
        <div className="flex-1 w-full h-full overflow-y-auto hide-scrollbar bg-[#f8fafc]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
