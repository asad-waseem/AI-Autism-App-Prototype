import { useNavigate, useLocation } from "react-router-dom";
import { Home, Camera, BarChart3, Settings } from "lucide-react";

const navItems = [
  { icon: Home, label: "Account", path: "/dashboard" },
  { icon: Camera, label: "Camera", path: "/live-monitor" },
  { icon: BarChart3, label: "Report", path: "/progress-report" },
  { icon: Settings, label: "Settings", path: "/settings" },
];

export function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const activeIdx = navItems.findIndex((item) => {
    if (item.path === "/dashboard") return location.pathname === "/dashboard";
    return location.pathname.startsWith(item.path);
  });

  return (
    <div className="absolute bottom-0 left-0 w-full px-0 pointer-events-none z-50">
      <div className="relative mx-6 mb-5 pointer-events-auto">
        {/* Main bar */}
        <div className="bg-white/80 backdrop-blur-2xl border border-white/60 shadow-[0_8px_40px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.04)] rounded-[28px] px-5 py-3 flex justify-between items-center relative overflow-hidden">
          {/* Subtle gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/60 to-transparent pointer-events-none rounded-[28px]" />
          <div className="absolute -top-8 -left-8 w-20 h-20 bg-blue-100/40 rounded-full blur-2xl" />
          <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-purple-100/40 rounded-full blur-2xl" />

          {navItems.map((item, i) => {
            const isActive = i === activeIdx;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className="relative flex flex-col items-center justify-center gap-1 py-1 px-3 min-w-[56px] transition-all"
              >
                {isActive && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full shadow-lg shadow-blue-500/30" />
                )}
                <div
                  className={`p-2.5 rounded-2xl transition-all duration-300 ${
                    isActive
                      ? "bg-gradient-to-br from-blue-500 to-indigo-500 shadow-lg shadow-blue-500/25 scale-110"
                      : "text-slate-400 group-hover:text-slate-600"
                  }`}
                >
                  <item.icon
                    className="w-5 h-5 transition-all duration-300"
                    strokeWidth={isActive ? 2.5 : 2}
                    color={isActive ? "white" : undefined}
                  />
                </div>
                <span
                  className={`text-[9px] font-bold uppercase tracking-wider transition-all duration-300 ${
                    isActive ? "text-blue-600 scale-105" : "text-slate-400"
                  }`}
                >
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
