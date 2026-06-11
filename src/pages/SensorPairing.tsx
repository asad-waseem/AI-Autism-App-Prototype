import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Watch, Camera, Bluetooth, Wifi, Smartphone, Radio, Plus, RefreshCw, Settings, Trash2, CheckCircle2, XCircle, Search, ChevronRight, Activity, BatteryFull, Signal, Zap } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

type Device = {
  id: string;
  name: string;
  type: "wristband" | "camera" | "sensor";
  icon: any;
  status: "connected" | "pairing" | "offline" | "error";
  battery: number;
  signal: string;
  firmware: string;
  lastSeen: string;
  color: string;
  bg: string;
};

const initialDevices: Device[] = [
  { id: "w1", name: "MPU6050 Wristband", type: "wristband", icon: Watch, status: "connected", battery: 82, signal: "Excellent", firmware: "v2.4.1", lastSeen: "Just now", color: "text-emerald-600", bg: "bg-emerald-50" },
  { id: "w2", name: "Smart Band Pro", type: "wristband", icon: Watch, status: "offline", battery: 12, signal: "Poor", firmware: "v1.9.3", lastSeen: "2 days ago", color: "text-slate-500", bg: "bg-slate-50" },
  { id: "c1", name: "Cloud Camera - Living Room", type: "camera", icon: Camera, status: "connected", battery: 100, signal: "Excellent", firmware: "v3.2.1", lastSeen: "Just now", color: "text-blue-600", bg: "bg-blue-50" },
  { id: "c2", name: "Cloud Camera - Bedroom", type: "camera", icon: Camera, status: "pairing", battery: 100, signal: "Good", firmware: "v3.2.0", lastSeen: "Pairing...", color: "text-amber-600", bg: "bg-amber-50" },
  { id: "s1", name: "Temperature Sensor", type: "sensor", icon: Activity, status: "connected", battery: 65, signal: "Good", firmware: "v1.2.0", lastSeen: "5 min ago", color: "text-teal-600", bg: "bg-teal-50" },
];

const availableDevices = [
  { name: "NeuroBand Lite", type: "wristband", icon: Watch, color: "text-indigo-600", bg: "bg-indigo-50" },
  { name: "AI Camera Hub", type: "camera", icon: Camera, color: "text-purple-600", bg: "bg-purple-50" },
  { name: "Motion Sensor Puck", type: "sensor", icon: Activity, color: "text-cyan-600", bg: "bg-cyan-50" },
  { name: "Smart Button", type: "sensor", icon: Zap, color: "text-rose-600", bg: "bg-rose-50" },
];

export default function SensorPairingPage() {
  const navigate = useNavigate();
  const [devices, setDevices] = useState(initialDevices);
  const [showAvailable, setShowAvailable] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDevices = devices.filter(d =>
    d.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const removeDevice = (id: string) => {
    setDevices(devices.filter(d => d.id !== id));
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 px-6 pt-12 pb-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-white/20 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-blue-400/30 rounded-full mix-blend-overlay blur-3xl"></div>

        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-md">Sensor Pairing</h1>
            <p className="text-sm text-blue-200 font-medium">Manage connected devices</p>
          </div>
        </div>

        <div className="relative z-10 mt-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-300" />
          <input type="text" placeholder="Search devices..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full h-11 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl pl-10 pr-4 text-sm text-white placeholder-blue-300 outline-none focus:ring-2 focus:ring-white/30 transition-all" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5 hide-scrollbar pb-8">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Paired Devices ({filteredDevices.length})</h2>
          <button onClick={() => setShowAvailable(!showAvailable)} className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-blue-100 transition-colors">
            <Plus className="w-3.5 h-3.5" /> Add Device
          </button>
        </div>

        <div className="flex flex-col gap-3">
          {filteredDevices.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-slate-400">
              <Radio className="w-16 h-16 mb-4 opacity-30" />
              <p className="text-sm font-medium">No devices paired</p>
              <p className="text-xs mt-1">Tap "Add Device" to get started</p>
            </div>
          ) : (
            filteredDevices.map((device) => (
              <div key={device.id} className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden group">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl ${device.bg} border flex items-center justify-center ${device.color} shrink-0`}>
                    <device.icon className="w-7 h-7" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <h3 className="font-bold text-slate-900 text-[15px] truncate">{device.name}</h3>
                      <div className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${
                        device.status === "connected" ? "bg-emerald-100 text-emerald-700" :
                        device.status === "pairing" ? "bg-amber-100 text-amber-700" :
                        device.status === "offline" ? "bg-slate-100 text-slate-500" :
                        "bg-rose-100 text-rose-700"
                      }`}>
                        {device.status === "connected" && <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></div>}
                        {device.status}
                      </div>
                    </div>
                    <div className="flex items-center gap-3 text-[10px] text-slate-500 font-medium flex-wrap">
                      <span className="flex items-center gap-1"><BatteryFull className="w-3 h-3" /> {device.battery}%</span>
                      <span className="flex items-center gap-1"><Signal className="w-3 h-3" /> {device.signal}</span>
                      <span>{device.firmware}</span>
                      <span>{device.lastSeen}</span>
                    </div>
                    {device.status === "connected" && (
                      <div className="mt-2 h-1 bg-slate-100 rounded-full overflow-hidden max-w-[120px]">
                        <div className="h-full bg-emerald-400 rounded-full" style={{ width: `${device.battery}%` }}></div>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center gap-1">
                    <button className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
                      <Settings className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={() => removeDevice(device.id)} className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-all">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {showAvailable && (
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bluetooth className="w-5 h-5 text-white" />
                  <h3 className="font-bold text-white text-base">Available Devices</h3>
                </div>
                <button onClick={() => setShowAvailable(false)} className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-white/20">
                  <XCircle className="w-4 h-4" />
                </button>
              </div>
              <p className="text-blue-100 text-xs mt-1 font-medium">Make sure your device is in pairing mode</p>
            </div>
            <div className="p-5 flex flex-col gap-3">
              {availableDevices.map((dev, i) => (
                <div key={i} className="flex items-center gap-3 p-3 rounded-2xl border border-slate-100 hover:border-blue-200 hover:bg-blue-50/50 transition-all cursor-pointer group">
                  <div className={`w-12 h-12 rounded-2xl ${dev.bg} flex items-center justify-center ${dev.color}`}>
                    <dev.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 text-sm">{dev.name}</h4>
                    <p className="text-[10px] text-slate-400 font-medium capitalize">{dev.type}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-bold text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity">
                    Pair <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 pb-5">
              <Button className="w-full h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-600/25 text-sm font-bold">
                <RefreshCw className="w-4 h-4 mr-2" /> Scan for Devices
              </Button>
            </div>
          </div>
        )}

        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 opacity-10">
            <Radio className="w-full h-full text-white" />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <Bluetooth className="w-5 h-5 text-blue-200" />
              <h3 className="font-bold text-white text-base">Bluetooth Status</h3>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse"></div>
              <span className="text-white/90 text-sm font-medium">Enabled & Scanning</span>
            </div>
            <p className="text-blue-200 text-xs font-medium">4 devices in range</p>
          </div>
        </div>
      </div>
    </div>
  );
}
