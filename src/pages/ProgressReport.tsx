import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, TrendingUp, Brain, MessageCircle, Moon, Activity, Award, ChevronDown, Calendar, BarChart3, Download, Share2, Target, CheckCircle2, Star, Zap, ChevronRight, Lightbulb, Sparkles } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, BarChart, Bar, Tooltip } from "recharts";
import { Button } from "@/src/components/ui/Button";
import { BottomNav } from "@/src/components/layout/BottomNav";

const weeklyData = [
  { name: "Mon", focus: 25, speech: 45, activity: 25, sleep: 60 },
  { name: "Tue", focus: 35, speech: 60, activity: 38, sleep: 70 },
  { name: "Wed", focus: 65, speech: 82, activity: 42, sleep: 55 },
  { name: "Thu", focus: 40, speech: 62, activity: 22, sleep: 80 },
  { name: "Fri", focus: 52, speech: 75, activity: 30, sleep: 75 },
  { name: "Sat", focus: 60, speech: 80, activity: 32, sleep: 85 },
  { name: "Sun", focus: 70, speech: 92, activity: 48, sleep: 78 },
];

const monthlyData = [
  { name: "Week 1", focus: 45, speech: 60, activity: 32, sleep: 65 },
  { name: "Week 2", focus: 52, speech: 68, activity: 35, sleep: 70 },
  { name: "Week 3", focus: 58, speech: 74, activity: 38, sleep: 72 },
  { name: "Week 4", focus: 65, speech: 82, activity: 42, sleep: 78 },
];

const milestones = [
  { label: "Focus Streak", value: "12 days", icon: Target, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Speech Milestone", value: "45 words", icon: MessageCircle, color: "text-teal-600", bg: "bg-teal-50" },
  { label: "Activities Done", value: "28 tasks", icon: Activity, color: "text-amber-600", bg: "bg-amber-50" },
  { label: "Sleep Goal", value: "85%", icon: Moon, color: "text-indigo-600", bg: "bg-indigo-50" },
];

const achievements = [
  { title: "7-Day Streak", desc: "Completed all activities for 7 days", icon: Zap, unlocked: true },
  { title: "Focus Master", desc: "Achieve 80% focus score for 5 days", icon: Brain, unlocked: false, progress: 60 },
  { title: "Speech Star", desc: "Complete 50 speech exercises", icon: Star, unlocked: true },
  { title: "Early Bird", desc: "Complete morning routine 10 times", icon: Award, unlocked: false, progress: 40 },
];

const insights = [
  { label: "Focus", trend: "+12%", text: "Focus scores improved significantly this week with best performance on Sunday.", color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Speech", trend: "+8%", text: "Speech milestones progressing well. 45 new words added this month.", color: "text-teal-600", bg: "bg-teal-50" },
  { label: "Activity", trend: "+5%", text: "Physical activity consistency is improving. Morning sessions work best.", color: "text-amber-600", bg: "bg-amber-50" },
];

export default function ProgressReportPage() {
  const navigate = useNavigate();
  const [period, setPeriod] = useState<"weekly" | "monthly">("weekly");
  const [activeMetric, setActiveMetric] = useState("focus");
  const [showInsight, setShowInsight] = useState(true);

  const chartData = period === "weekly" ? weeklyData : monthlyData;

  const metrics = [
    { id: "focus", label: "Focus", icon: Brain, color: "#2dd4bf" },
    { id: "speech", label: "Speech", icon: MessageCircle, color: "#2563eb" },
    { id: "activity", label: "Activity", icon: Activity, color: "#fbbf24" },
    { id: "sleep", label: "Sleep", icon: Moon, color: "#818cf8" },
  ];

  const getAvg = (key: string) => {
    const sum = chartData.reduce((acc, d) => acc + (d as any)[key], 0);
    return Math.round(sum / chartData.length);
  };

  const prevWeekAvg = [45, 52, 30, 62]; // previous period baselines for [focus, speech, activity, sleep]
  const currentAvgs = [getAvg("focus"), getAvg("speech"), getAvg("activity"), getAvg("sleep")];

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 px-6 pt-12 pb-8 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-white/20 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-blue-400/30 rounded-full mix-blend-overlay blur-3xl"></div>

        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-md">Progress Report</h1>
            <p className="text-sm text-blue-200 font-medium">Ahmed Ali • Age 8</p>
          </div>
        </div>

        <div className="flex gap-2 relative z-10 mt-2">
          <button onClick={() => setPeriod("weekly")} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${period === "weekly" ? "bg-white text-blue-700 shadow-lg" : "bg-white/10 text-white/80 border border-white/20 hover:bg-white/20"}`}>
            Weekly
          </button>
          <button onClick={() => setPeriod("monthly")} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${period === "monthly" ? "bg-white text-blue-700 shadow-lg" : "bg-white/10 text-white/80 border border-white/20 hover:bg-white/20"}`}>
            Monthly
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5 hide-scrollbar pb-28">
        {showInsight && (
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl p-5 border border-blue-100 relative overflow-hidden">
            <div className="absolute right-0 top-0 bottom-0 w-32 bg-blue-100/50 blur-3xl rounded-full"></div>
            <div className="flex items-start gap-3 relative z-10">
              <div className="w-9 h-9 rounded-xl bg-blue-100 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
                <Lightbulb className="w-4 h-4" />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="text-xs font-bold text-blue-800 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-blue-500" /> AI Insights
                  </h3>
                  <button onClick={() => setShowInsight(false)} className="text-blue-400 hover:text-blue-600 text-[10px] font-bold">Dismiss</button>
                </div>
                <div className="flex flex-col gap-1.5 mt-2">
                  {insights.map((insight) => (
                    <div key={insight.label} className={`${insight.bg} rounded-xl px-3 py-2 flex items-center gap-2`}>
                      <span className={`text-[10px] font-bold ${insight.color}`}>{insight.trend}</span>
                      <span className="text-[11px] text-slate-700 font-medium">{insight.text}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-3">
          {milestones.map((m, i) => (
            <div key={i} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
              <div className={`w-9 h-9 rounded-xl ${m.bg} flex items-center justify-center ${m.color} mb-2`}>
                <m.icon className="w-4 h-4" />
              </div>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-0.5">{m.label}</p>
              <p className="text-lg font-bold text-slate-900">{m.value}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h3 className="font-bold text-slate-800 text-sm">Score Trend</h3>
            <div className="flex gap-1.5">
              {metrics.map((m) => (
                <button key={m.id} onClick={() => setActiveMetric(m.id)} className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all ${activeMetric === m.id ? "bg-slate-900 text-white shadow-lg" : "bg-slate-50 text-slate-500 border border-slate-200 hover:bg-slate-100"}`}>
                  {m.label}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[200px] w-full ml-[-20px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dx={-10} ticks={[0, 25, 50, 75, 100]} />
                <Tooltip />
                {metrics.map((m) => (
                  <Line key={m.id} type="monotone" dataKey={m.id} stroke={m.color} strokeWidth={activeMetric === m.id ? 3 : 1.5} dot={activeMetric === m.id ? { r: 4, strokeWidth: 2, fill: '#fff' } : false} activeDot={{ r: 6 }} opacity={activeMetric === m.id ? 1 : 0.2} />
                ))}
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-4 mt-4">
            {metrics.map((m) => (
              <div key={m.id} className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                <div className="w-2.5 h-2.5 rounded" style={{ backgroundColor: m.color }}></div>
                {m.label}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 text-sm mb-4">Period vs Previous</h3>
          <div className="flex flex-col gap-2">
            {metrics.map((m, idx) => {
              const current = currentAvgs[idx];
              const prev = prevWeekAvg[idx];
              const diff = current - prev;
              const isUp = diff >= 0;
              return (
                <div key={m.id} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ backgroundColor: m.color + "20" }}>
                    <m.icon className="w-4 h-4" style={{ color: m.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">{m.label}</span>
                      <span className={`text-[10px] font-bold ${isUp ? "text-emerald-600" : "text-rose-600"}`}>
                        {isUp ? "↑" : "↓"} {Math.abs(diff)}%
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full rounded-full transition-all" style={{ width: `${current}%`, backgroundColor: m.color }}></div>
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-400 font-medium mt-0.5">
                      <span>Prev: {prev}%</span>
                      <span>Now: {current}%</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <h3 className="font-bold text-slate-800 text-sm mb-4">Achievements</h3>
          <div className="grid grid-cols-2 gap-3">
            {achievements.map((a, i) => (
              <div key={i} className={`rounded-2xl p-4 border ${a.unlocked ? "bg-blue-50 border-blue-100" : "bg-slate-50 border-slate-200"} relative overflow-hidden`}>
                {a.unlocked && (
                  <div className="absolute top-2 right-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-500" />
                  </div>
                )}
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-2 ${a.unlocked ? "bg-blue-100 text-blue-600" : "bg-slate-200 text-slate-400"}`}>
                  <a.icon className="w-4 h-4" />
                </div>
                <h4 className={`text-xs font-bold mb-0.5 ${a.unlocked ? "text-blue-900" : "text-slate-500"}`}>{a.title}</h4>
                <p className="text-[10px] text-slate-500 font-medium leading-tight">{a.desc}</p>
                {!a.unlocked && a.progress && (
                  <div className="mt-2 h-1 bg-slate-200 rounded-full overflow-hidden">
                    <div className="h-full bg-slate-400 rounded-full" style={{ width: `${a.progress}%` }}></div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-bold text-slate-800 text-sm">Comparison Overview</h3>
          </div>
          <div className="h-[180px] w-full ml-[-20px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={period === "weekly" ? weeklyData.filter((_, i) => i === 0 || i === 6) : monthlyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dx={-10} />
                <Tooltip />
                <Bar dataKey="focus" fill="#2dd4bf" radius={[6, 6, 0, 0]} barSize={20} />
                <Bar dataKey="speech" fill="#2563eb" radius={[6, 6, 0, 0]} barSize={20} />
                <Bar dataKey="activity" fill="#fbbf24" radius={[6, 6, 0, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="flex gap-3">
          <Button variant="outline" className="flex-1 h-12 rounded-2xl text-xs font-bold">
            <Download className="w-4 h-4 mr-1.5" /> Export PDF
          </Button>
          <Button variant="outline" className="flex-1 h-12 rounded-2xl text-xs font-bold">
            <Share2 className="w-4 h-4 mr-1.5" /> Share Report
          </Button>
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
