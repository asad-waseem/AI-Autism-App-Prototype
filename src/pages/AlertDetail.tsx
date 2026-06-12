import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, AlertTriangle, BellRing, Clock, Watch, Activity, Heart, Thermometer, Camera, CheckCircle2, ChevronDown, Download, Share2, User, Shield, MapPin } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

const alertData = {
  id: "AL-2024-0842",
  type: "Motion Anomaly",
  severity: "high" as const,
  timestamp: "2024-12-15 • 10:24 AM",
  status: "acknowledged",
  child: "Ahmed Ali",
  device: "MPU6050 Wristband",
  location: "Living Room",
  description: "Sudden rapid motion detected from wristband sensor. Movement pattern exceeds normal threshold by 240%. Immediate attention recommended.",
  sensorReadings: [
    { label: "Acceleration X", value: "2.84", unit: "m/s²", normal: false },
    { label: "Acceleration Y", value: "1.92", unit: "m/s²", normal: false },
    { label: "Acceleration Z", value: "3.12", unit: "m/s²", normal: false },
    { label: "Heart Rate", value: "98", unit: "bpm", normal: false },
    { label: "Body Temp", value: "36.8", unit: "°C", normal: true },
    { label: "Battery", value: "82", unit: "%", normal: true },
  ],
  timeline: [
    { time: "10:24:12 AM", event: "Motion spike detected (X: 2.84 m/s²)", type: "alert" },
    { time: "10:24:10 AM", event: "Heart rate elevation detected (98 bpm)", type: "warning" },
    { time: "10:24:08 AM", event: "Baseline motion: 0.12 m/s²", type: "info" },
    { time: "10:23:55 AM", event: "System monitoring nominal", type: "normal" },
    { time: "10:23:30 AM", event: "Camera: Child seated in living room", type: "info" },
    { time: "10:20:00 AM", event: "Session started", type: "normal" },
  ],
};

export default function AlertDetailPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const alertId = searchParams.get("id") || alertData.id;
  const data = alertData;

  const isHigh = data.severity === "high";

  const headerGrad = isHigh ? "from-rose-700 via-rose-600 to-rose-800" : "from-blue-700 via-blue-600 to-blue-800";
  const severityBadgeBg = isHigh ? "bg-rose-500/30 border-rose-400/30" : "bg-blue-500/30 border-blue-400/30";
  const severityBadgeText = isHigh ? "text-rose-200" : "text-blue-200";
  const iconBoxBg = isHigh ? "bg-rose-500/30" : "bg-blue-500/30";
  const iconColor = isHigh ? "text-rose-200" : "text-blue-200";

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className={`bg-gradient-to-br ${headerGrad} px-6 pt-12 pb-6 shrink-0 relative overflow-hidden`}>
        <div className={`absolute top-[-60px] right-[-60px] w-48 h-48 ${isHigh ? "bg-rose-400/20" : "bg-blue-400/20"} rounded-full blur-3xl`}></div>
        <div className={`absolute bottom-[-80px] left-[-40px] w-56 h-56 ${isHigh ? "bg-rose-300/20" : "bg-blue-300/20"} rounded-full blur-3xl`}></div>

        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-md">Alert Details</h1>
            <p className="text-sm text-white/70 font-medium">ID: {alertId}</p>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-5 relative z-10 mt-2">
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${iconBoxBg} rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/20`}>
                <AlertTriangle className={`w-6 h-6 ${iconColor}`} />
              </div>
              <div>
                <h2 className="text-lg font-bold text-white">{data.type}</h2>
                <div className="flex items-center gap-2 text-xs text-white/70 font-medium mt-0.5">
                  <Clock className="w-3.5 h-3.5" />
                  {data.timestamp}
                </div>
              </div>
            </div>
            <div className={`px-3 py-1.5 ${severityBadgeBg} border rounded-full`}>
              <span className={`text-[10px] font-bold ${severityBadgeText} uppercase tracking-widest`}>{data.severity} Priority</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-xs text-white/80 font-medium">
            <div className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-white/60" /> {data.child}</div>
            <div className="flex items-center gap-1.5"><Watch className="w-3.5 h-3.5 text-white/60" /> {data.device}</div>
            <div className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-white/60" /> {data.location}</div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5 hide-scrollbar pb-8">
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 text-sm mb-3">Description</h3>
          <p className="text-sm text-slate-600 leading-relaxed font-medium">{data.description}</p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800 text-sm">Sensor Readings</h3>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">At time of event</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {data.sensorReadings.map((reading, i) => (
              <div key={i} className={`rounded-2xl p-3.5 border flex items-center gap-3 ${reading.normal ? "bg-emerald-50 border-emerald-100" : "bg-rose-50 border-rose-100"}`}>
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${reading.normal ? "bg-emerald-100 text-emerald-600" : "bg-rose-100 text-rose-600"}`}>
                  {!reading.normal ? <AlertTriangle className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{reading.label}</p>
                  <div className="flex items-baseline gap-1">
                    <span className={`text-lg font-bold ${reading.normal ? "text-emerald-700" : "text-rose-700"}`}>{reading.value}</span>
                    <span className="text-[10px] font-semibold text-slate-400">{reading.unit}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 text-sm mb-4">Event Timeline</h3>
          <div className="flex flex-col gap-0">
            {data.timeline.map((entry, i) => (
              <div key={i} className="flex gap-3 relative pb-4 last:pb-0">
                {i < data.timeline.length - 1 && (
                  <div className="absolute left-[15px] top-7 bottom-0 w-px bg-slate-200"></div>
                )}
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  entry.type === "alert" ? "bg-rose-100 text-rose-600" :
                  entry.type === "warning" ? "bg-amber-100 text-amber-600" :
                  entry.type === "info" ? "bg-blue-100 text-blue-600" :
                  "bg-emerald-100 text-emerald-600"
                }`}>
                  {entry.type === "alert" ? <AlertTriangle className="w-3.5 h-3.5" /> :
                   entry.type === "warning" ? <BellRing className="w-3.5 h-3.5" /> :
                   <Clock className="w-3.5 h-3.5" />}
                </div>
                <div className="flex-1 pt-1">
                  <p className="text-xs font-bold text-slate-800 leading-tight">{entry.event}</p>
                  <p className="text-[10px] text-slate-400 font-mono font-medium mt-0.5">{entry.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 text-sm mb-4">Actions</h3>
          <div className="flex flex-col gap-3">
            <Button className="w-full h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-600/25 text-sm font-bold">
              <CheckCircle2 className="w-4 h-4 mr-2" /> Acknowledge Alert
            </Button>
            <div className="flex gap-3">
              <Button variant="outline" className="flex-1 h-12 rounded-2xl text-xs font-bold">
                <Share2 className="w-4 h-4 mr-1.5" /> Share
              </Button>
              <Button variant="outline" className="flex-1 h-12 rounded-2xl text-xs font-bold">
                <Download className="w-4 h-4 mr-1.5" /> Export Log
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
