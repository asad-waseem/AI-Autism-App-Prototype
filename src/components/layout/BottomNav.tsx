import { Home, UserCircle, Camera, BarChart2, Settings } from "lucide-react";
import { cn } from "@/src/utils/cn";

export function BottomNav() {
  const navItems = [
    { icon: Home, label: "Dashboard", active: true },
    { icon: UserCircle, label: "Child Profile", active: false },
    { icon: Camera, label: "Camera Monitor", active: false },
    { icon: BarChart2, label: "Reports", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  return (
    <div className="absolute bottom-6 left-0 w-full px-6 flex justify-center pointer-events-none z-50">
      <div className="bg-white/90 backdrop-blur-xl border border-white/40 shadow-2xl shadow-blue-900/10 rounded-3xl px-6 py-4 flex justify-between w-full max-w-[380px] pointer-events-auto">
        {navItems.map((item, i) => (
          <button
            key={i}
            className={cn(
              "flex flex-col items-center justify-center gap-1.5 transition-all group relative",
              item.active ? "text-blue-600 scale-110" : "text-slate-400 hover:text-blue-500 hover:scale-105"
            )}
          >
            <div className={cn("p-2 rounded-2xl transition-colors", item.active && "bg-blue-50/80")}>
              <item.icon className="w-6 h-6" strokeWidth={item.active ? 2.5 : 2} />
            </div>
            {item.active && (
              <div className="absolute -bottom-2 w-1 h-1 bg-blue-600 rounded-full" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
