import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp, Brain, Activity, Moon, Heart, BarChart3, Calendar, ChevronDown, Target, Zap, Award, Star, Download, Share2, Flame } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, AreaChart, Area, BarChart, Bar, Tooltip } from "recharts";
import { Button } from "@/src/components/ui/Button";

const focusData = [
  { month: "Jan", focus: 65, speech: 70, mood: 60, sleep: 72 },
  { month: "Feb", focus: 68, speech: 72, mood: 65, sleep: 75 },
  { month: "Mar", focus: 72, speech: 75, mood: 68, sleep: 70 },
  { month: "Apr", focus: 70, speech: 78, mood: 72, sleep: 78 },
  { month: "May", focus: 78, speech: 80, mood: 75, sleep: 82 },
  { month: "Jun", focus: 85, speech: 82, mood: 78, sleep: 80 },
];

const weeklyFocus = [
  { day: "Mon", focus: 72, speech: 78, mood: 65, sleep: 70 },
  { day: "Tue", focus: 78, speech: 80, mood: 68, sleep: 72 },
  { day: "Wed", focus: 85, speech: 82, mood: 72, sleep: 68 },
  { day: "Thu", focus: 80, speech: 76, mood: 70, sleep: 75 },
  { day: "Fri", focus: 88, speech: 84, mood: 75, sleep: 78 },
  { day: "Sat", focus: 82, speech: 79, mood: 73, sleep: 80 },
  { day: "Sun", focus: 90, speech: 86, mood: 78, sleep: 82 },
];

const metrics = [
  { id: "focus", label: "Focus", value: 85, change: "+12%", icon: Brain, color: "text-teal-600", bg: "bg-teal-50", chartColor: "#14b8a6" },
  { id: "speech", label: "Speech", value: 82, change: "+8%", icon: Activity, color: "text-blue-600", bg: "bg-blue-50", chartColor: "#3b82f6" },
  { id: "mood", label: "Mood", value: 78, change: "+5%", icon: Heart, color: "text-rose-600", bg: "bg-rose-50", chartColor: "#f43f5e" },
  { id: "sleep", label: "Sleep", value: 80, change: "+10%", icon: Moon, color: "text-indigo-600", bg: "bg-indigo-50", chartColor: "#6366f1" },
];

export default function PersonalChartsPage() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<"weekly" | "monthly">("monthly");
  const [activeChart, setActiveChart] = useState("focus");

  const data = period === "weekly" ? weeklyFocus : focusData;
  const activeMetric = metrics.find(m => m.id === activeChart);

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-800 px-6 pt-12 pb-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-white/20 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-teal-300/30 rounded-full mix-blend-overlay blur-3xl"></div>

        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-md">My Progress</h1>
            <p className="text-sm text-teal-200 font-medium">Personal growth & wellness analytics</p>
          </div>
        </div>

        <div className="flex gap-2 relative z-10 mt-2">
          <button onClick={() => setPeriod("weekly")} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${period === "weekly" ? "bg-white text-teal-700 shadow-lg" : "bg-white/10 text-white/80 border border-white/20 hover:bg-white/20"}`}>
            Weekly
          </button>
          <button onClick={() => setPeriod("monthly")} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${period === "monthly" ? "bg-white text-teal-700 shadow-lg" : "bg-white/10 text-white/80 border border-white/20 hover:bg-white/20"}`}>
            Monthly
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5 hide-scrollbar pb-8">
        <div className="grid grid-cols-2 gap-3">
          {metrics.map((m) => (
            <div key={m.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
              <div className="flex items-center justify-between mb-2">
                <div className={`w-9 h-9 rounded-xl ${m.bg} flex items-center justify-center ${m.color}`}>
                  <m.icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-0.5">
                  <TrendingUp className="w-3 h-3" /> {m.change}
                </span>
              </div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">{m.label}</p>
              <p className="text-2xl font-bold text-slate-900">{m.value}<span className="text-sm text-slate-400 font-medium">%</span></p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-slate-800 text-sm">Trend Overview</h3>
            <div className="flex gap-1.5">
              {metrics.map((m) => (
                <button key={m.id} onClick={() => setActiveChart(m.id)} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${activeChart === m.id ? "bg-slate-900 text-white shadow-lg" : "bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100"}`}>
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[220px] w-full ml-[-20px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data as any}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor={activeMetric?.chartColor || "#14b8a6"} stopOpacity={0.3} />
                    <stop offset="95%" stopColor={activeMetric?.chartColor || "#14b8a6"} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey={period === "weekly" ? "day" : "month"} axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dx={-10} ticks={[0, 25, 50, 75, 100]} />
                <Tooltip />
                <Area type="monotone" dataKey={activeChart} stroke={activeMetric?.chartColor || "#14b8a6"} strokeWidth={3} fill="url(#colorValue)" dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {metrics.map((m) => (
              <div key={m.id} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <div className="w-2.5 h-2.5 rounded" style={{ backgroundColor: m.chartColor }}></div>
                {m.label}
              </div>
            ))}
          </div>
        </div>

        {period === "weekly" && (
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 text-sm mb-4">Daily Focus Duration</h3>
            <div className="h-[180px] w-full ml-[-20px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weeklyFocus as any}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dx={-10} />
                  <Tooltip />
                  <Bar dataKey="duration" fill="#14b8a6" radius={[6, 6, 0, 0]} barSize={32} />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="flex justify-center mt-3 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
              Duration in minutes
            </div>
          </div>
        )}

        <div className="bg-gradient-to-br from-teal-500 to-emerald-400 rounded-3xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 opacity-10">
            <Flame className="w-full h-full text-white" />
          </div>
          <div className="relative z-10 flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Flame className="w-5 h-5 text-yellow-200" />
                <h3 className="font-bold text-white text-base">Consistency Score</h3>
              </div>
              <p className="text-3xl font-bold text-white mb-1">87%</p>
              <p className="text-teal-100 text-xs font-medium">+15% improvement this month</p>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-200 fill-yellow-200" />
                <Star className="w-4 h-4 text-yellow-200 fill-yellow-200" />
                <Star className="w-4 h-4 text-yellow-200 fill-yellow-200" />
                <Star className="w-4 h-4 text-yellow-200 fill-yellow-200" />
                <Star className="w-4 h-4 text-white/40" />
              </div>
              <p className="text-[10px] text-teal-100 font-medium mt-1">4.0 / 5.0 rating</p>
            </div>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 h-12 rounded-2xl text-xs font-bold">
            <Download className="w-4 h-4 mr-1.5" /> Export Data
          </Button>
          <Button variant="outline" className="flex-1 h-12 rounded-2xl text-xs font-bold">
            <Share2 className="w-4 h-4 mr-1.5" /> Share Progress
          </Button>
        </div>
      </div>
    </div>
  );
}
