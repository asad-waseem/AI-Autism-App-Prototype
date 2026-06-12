import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Camera, Activity, Heart, Thermometer, Wifi, Eye, Watch, BellRing, Radio, Zap, RefreshCw, AlertTriangle, Maximize2, ChevronRight } from "lucide-react";

type SensorReading = { label: string; value: string; unit: string; icon: any; status: "normal" | "warning" | "alert"; color: string; bgColor: string; borderColor: string; iconBg: string };

export default function LiveMonitorPage() {
  const navigate = useNavigate();
  const [time, setTime] = useState("");
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const statusDot = (s: string) => {
    if (s === "normal") return "bg-emerald-400";
    if (s === "warning") return "bg-amber-400";
    return "bg-rose-400";
  };

  const statusBar = (s: string) => {
    if (s === "normal") return "bg-emerald-400";
    if (s === "warning") return "bg-amber-400";
    return "bg-rose-400";
  };

  const sensors: SensorReading[] = [
    { label: "Heart Rate", value: "72", unit: "bpm", icon: Heart, status: "normal", color: "text-rose-500", bgColor: "#fff1f2", borderColor: "border-rose-100", iconBg: "#ffe4e6" },
    { label: "Motion", value: "0.8", unit: "m/s²", icon: Activity, status: "normal", color: "text-blue-500", bgColor: "#eff6ff", borderColor: "border-blue-100", iconBg: "#dbeafe" },
    { label: "Temp", value: "36.6", unit: "°C", icon: Thermometer, status: "normal", color: "text-amber-500", bgColor: "#fffbeb", borderColor: "border-amber-100", iconBg: "#fef3c7" },
    { label: "Signal", value: "-42", unit: "dBm", icon: Wifi, status: "normal", color: "text-emerald-500", bgColor: "#ecfdf5", borderColor: "border-emerald-100", iconBg: "#d1fae5" },
  ];

  const alerts = [
    { id: 1, label: "Sudden Movement", time: "Just now", severity: "warning" as const, desc: "MPU6050 detected rapid motion spike" },
    { id: 2, label: "Heart Rate Spike", time: "2 min ago", severity: "alert" as const, desc: "Heart rate increased to 98 bpm" },
    { id: 3, label: "Camera: Face Detected", time: "5 min ago", severity: "info" as const, desc: "Child detected in designated zone" },
  ];

  const alertColors = (severity: string) => {
    if (severity === "alert") return { bg: "bg-rose-500/10", border: "border-rose-500/20", iconBg: "bg-rose-500/20", iconColor: "text-rose-400" };
    if (severity === "warning") return { bg: "bg-amber-500/10", border: "border-amber-500/20", iconBg: "bg-amber-500/20", iconColor: "text-amber-400" };
    return { bg: "bg-blue-500/10", border: "border-blue-500/20", iconBg: "bg-blue-500/20", iconColor: "text-blue-400" };
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-900 overflow-hidden">
      <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950 px-6 pt-12 pb-4 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-emerald-500/10 rounded-full blur-3xl"></div>

        <div className="flex items-center justify-between mb-4 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white/70 hover:bg-white/10 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 border border-emerald-500/30 rounded-full">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold text-emerald-300 uppercase tracking-wider">
                {isLive ? "LIVE" : "OFFLINE"}
              </span>
            </div>
            <div className="text-[11px] font-mono text-white/50 font-bold tracking-wider">{time}</div>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-white drop-shadow-md relative z-10">Live Monitor</h1>
        <p className="text-sm text-slate-400 font-medium relative z-10">Real-time sensor & camera feed</p>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar bg-slate-900">
        <div className="p-4 flex flex-col gap-4">
          <div className="relative bg-slate-800 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl aspect-[16/9] group">
            <div className="absolute inset-0 flex items-center justify-center bg-slate-800">
              <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-blue-950">
                <div className="absolute inset-0 opacity-5" style={{
                  backgroundImage: "radial-gradient(circle at 20% 50%, rgba(59,130,246,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(16,185,129,0.2) 0%, transparent 50%)"
                }}></div>
                <div className="absolute top-0 left-0 w-full h-full flex items-center justify-center">
                  <div className="text-center">
                    <Camera className="w-16 h-16 text-slate-600 mx-auto mb-3" />
                    <p className="text-slate-500 text-sm font-medium">Camera Feed</p>
                    <p className="text-slate-600 text-xs mt-1">Waiting for video stream...</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-3 left-3 flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-[10px] font-bold text-white/80 uppercase tracking-wider bg-black/40 px-2 py-0.5 rounded-full backdrop-blur-sm">Cloud Cam</span>
            </div>
            <div className="absolute top-3 right-3 flex items-center gap-1.5">
              <div className="bg-black/40 backdrop-blur-sm rounded-full px-2 py-0.5 flex items-center gap-1">
                <Eye className="w-3 h-3 text-white/70" />
                <span className="text-[10px] text-white/70 font-medium">Vision AI</span>
              </div>
              <button className="w-7 h-7 bg-black/40 backdrop-blur-sm rounded-lg flex items-center justify-center text-white/70 hover:bg-black/60 transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="flex -space-x-1">
                    <div className="w-6 h-6 rounded-full border-2 border-white/20 bg-emerald-500 flex items-center justify-center text-[8px] text-white font-bold">A</div>
                  </div>
                  <span className="text-xs text-white/80 font-medium">Ahmed Ali</span>
                </div>
                <div className="flex items-center gap-3 text-[10px] text-white/60 font-medium">
                  <span className="flex items-center gap-1"><Activity className="w-3 h-3" /> Active</span>
                  <span className="flex items-center gap-1"><Wifi className="w-3 h-3" /> Stable</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {sensors.map((sensor, i) => (
              <div key={i} className="rounded-2xl p-4 border relative overflow-hidden group cursor-pointer hover:shadow-lg transition-all" style={{ backgroundColor: sensor.bgColor, borderColor: sensor.borderColor }}>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center border" style={{ backgroundColor: sensor.iconBg, borderColor: sensor.borderColor }}>
                    <sensor.icon className={`w-4 h-4 ${sensor.color}`} />
                  </div>
                  <div className={`w-2 h-2 rounded-full ${statusDot(sensor.status)} animate-pulse`}></div>
                </div>
                <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">{sensor.label}</p>
                <div className="flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-slate-900">{sensor.value}</span>
                  <span className="text-[11px] font-semibold text-slate-400">{sensor.unit}</span>
                </div>
                <div className="mt-2 h-1 bg-slate-200/50 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${statusBar(sensor.status)} transition-all duration-1000`} style={{ width: `${Math.min(parseInt(sensor.value) || 50, 100)}%` }}></div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-slate-800/50 rounded-3xl border border-slate-700/50 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-500/20 border border-rose-500/30 flex items-center justify-center">
                  <BellRing className="w-4 h-4 text-rose-400" />
                </div>
                <h3 className="font-bold text-white text-sm">Live Alerts</h3>
              </div>
              <button className="text-[10px] font-bold text-blue-400 uppercase tracking-widest hover:text-blue-300 transition-colors" onClick={() => navigate("/alerts")}>
                View All
              </button>
            </div>
            <div className="flex flex-col gap-2">
              {alerts.map((alert) => {
                const ac = alertColors(alert.severity);
                return (
                  <div key={alert.id} className={`rounded-2xl p-3.5 border flex items-start gap-3 cursor-pointer hover:brightness-110 transition-all ${ac.bg} ${ac.border}`}>
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${ac.iconBg} ${ac.iconColor}`}>
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h4 className="text-sm font-bold text-white truncate">{alert.label}</h4>
                        <span className="text-[10px] text-slate-500 font-mono shrink-0 font-medium">{alert.time}</span>
                      </div>
                      <p className="text-xs text-slate-400 font-medium mt-0.5">{alert.desc}</p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-600 shrink-0 mt-1" />
                  </div>
                );
              })}
            </div>
          </div>

          <div className="bg-slate-800/50 rounded-3xl border border-slate-700/50 p-5">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                  <Radio className="w-4 h-4 text-blue-400" />
                </div>
                <h3 className="font-bold text-white text-sm">Connected Devices</h3>
              </div>
              <button className="text-[10px] font-bold text-blue-400 uppercase tracking-widest hover:text-blue-300 transition-colors" onClick={() => navigate("/sensor-pairing")}>
                Manage
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-3 bg-slate-700/30 rounded-xl p-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center">
                  <Watch className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-white">MPU6050 Wristband</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Motion Sensor • FW v2.4.1</p>
                </div>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              </div>
              <div className="flex items-center gap-3 bg-slate-700/30 rounded-xl p-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center">
                  <Camera className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1">
                  <h4 className="text-sm font-bold text-white">Cloud Camera</h4>
                  <p className="text-[10px] text-slate-400 font-medium">Vision Analysis • Online</p>
                </div>
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
