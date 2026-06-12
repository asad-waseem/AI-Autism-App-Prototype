import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Brain, MessageCircle, Activity, Gamepad2, Star, Trophy, TrendingUp, BarChart3, Sparkles, Target, CheckCircle2, ChevronRight, ArrowLeftRight } from "lucide-react";

const mockChildren = [
  { id: 1, name: "Ahmed Ali", age: 8, grade: "Grade 3", focus: 92, speech: 85, activity: 90, avatar: "AA", color: "bg-blue-500" },
  { id: 2, name: "Layla Hassan", age: 6, grade: "Grade 1", focus: 78, speech: 88, activity: 95, avatar: "LH", color: "bg-purple-500" },
  { id: 3, name: "Omar Khaled", age: 10, grade: "Grade 5", focus: 65, speech: 72, activity: 80, avatar: "OK", color: "bg-amber-500" },
];

const dailyActivities = [
  { emoji: "🎮", label: "Therapy Games", done: true, time: "30 min" },
  { emoji: "🗣️", label: "Speech Practice", done: true, time: "20 min" },
  { emoji: "🧩", label: "Puzzle Time", done: false, time: "15 min" },
  { emoji: "🏃", label: "Physical Activity", done: false, time: "45 min" },
];

export default function ChildDashboardPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const childId = parseInt(searchParams.get("id") || "1");
  const child = mockChildren.find(c => c.id === childId) || mockChildren[0];

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-50 overflow-hidden">
      <div className="bg-gradient-to-br from-blue-600 via-blue-500 to-indigo-700 px-6 pt-12 pb-8 shrink-0 relative overflow-hidden rounded-b-[2.5rem] shadow-xl shadow-blue-900/10">
        <div className="absolute top-[-40px] right-[-40px] w-40 h-40 bg-white/20 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute bottom-[-60px] left-[-30px] w-48 h-48 bg-blue-400/30 rounded-full mix-blend-overlay blur-3xl"></div>

        <div className="flex items-center justify-between relative z-10 mb-4">
          <button onClick={() => navigate("/dashboard")} className="w-9 h-9 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button onClick={() => navigate("/settings/children")} className="h-9 px-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center gap-1.5 text-white text-[10px] font-bold hover:bg-white/20 transition-colors">
            <ArrowLeftRight className="w-3.5 h-3.5" /> Switch Child
          </button>
        </div>

        <div className="flex items-center gap-4 relative z-10">
          <div className={`w-16 h-16 ${child.color} rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-black/10 border-2 border-white/30`}>
            {child.avatar}
          </div>
          <div className="text-white">
            <div className="flex items-center gap-2 mb-0.5">
              <h1 className="text-2xl font-bold drop-shadow-md">Hi, {child.name}!</h1>
              <span className="text-2xl">👋</span>
            </div>
            <p className="text-sm text-blue-200 font-medium">Age {child.age} • {child.grade}</p>
          </div>
        </div>

        <div className="flex gap-3 mt-6 relative z-10">
          <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 text-center">
            <p className="text-2xl font-bold text-white">{child.focus}%</p>
            <p className="text-[9px] text-blue-200 font-bold uppercase tracking-wider mt-0.5">Focus</p>
          </div>
          <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 text-center">
            <p className="text-2xl font-bold text-white">{child.speech}%</p>
            <p className="text-[9px] text-blue-200 font-bold uppercase tracking-wider mt-0.5">Speech</p>
          </div>
          <div className="flex-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-3 text-center">
            <p className="text-2xl font-bold text-white">{child.activity}%</p>
            <p className="text-[9px] text-blue-200 font-bold uppercase tracking-wider mt-0.5">Activity</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4 hide-scrollbar pb-8">
        <div className="grid grid-cols-2 gap-3">
          <div onClick={() => navigate("/games")} className="bg-white rounded-3xl p-5 border border-blue-100 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 p-3 opacity-5"><Gamepad2 className="w-16 h-16 text-blue-900" /></div>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-blue-400 flex items-center justify-center text-white shadow-lg shadow-blue-500/30 mb-3 relative z-10">
              <Gamepad2 className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm relative z-10">Play Games</h3>
            <p className="text-[10px] text-slate-500 font-medium relative z-10">8 fun therapy games</p>
          </div>
          <div onClick={() => navigate("/progress-report")} className="bg-white rounded-3xl p-5 border border-blue-100 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 p-3 opacity-5"><BarChart3 className="w-16 h-16 text-blue-900" /></div>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-400 flex items-center justify-center text-white shadow-lg shadow-amber-500/30 mb-3 relative z-10">
              <TrendingUp className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm relative z-10">My Progress</h3>
            <p className="text-[10px] text-slate-500 font-medium relative z-10">See how I'm improving</p>
          </div>
          <div onClick={() => navigate("/live-monitor")} className="bg-white rounded-3xl p-5 border border-blue-100 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 p-3 opacity-5"><Activity className="w-16 h-16 text-blue-900" /></div>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-teal-400 to-emerald-400 flex items-center justify-center text-white shadow-lg shadow-teal-500/30 mb-3 relative z-10">
              <Activity className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm relative z-10">My Activities</h3>
            <p className="text-[10px] text-slate-500 font-medium relative z-10">Daily routine tracker</p>
          </div>
          <div onClick={() => navigate("/child-profiles")} className="bg-white rounded-3xl p-5 border border-blue-100 shadow-sm relative overflow-hidden group cursor-pointer hover:shadow-md transition-all">
            <div className="absolute top-0 right-0 p-3 opacity-5"><Star className="w-16 h-16 text-blue-900" /></div>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-400 to-rose-400 flex items-center justify-center text-white shadow-lg shadow-pink-500/30 mb-3 relative z-10">
              <Trophy className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-sm relative z-10">Achievements</h3>
            <p className="text-[10px] text-slate-500 font-medium relative z-10">My badges & awards</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-blue-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600">
                <Target className="w-4 h-4" />
              </div>
              <h3 className="font-bold text-slate-800 text-sm">Today's Tasks</h3>
            </div>
            <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">{dailyActivities.filter(a => a.done).length}/{dailyActivities.length} done</span>
          </div>
          <div className="flex flex-col gap-2">
            {dailyActivities.map((task, i) => (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-xl ${task.done ? "bg-emerald-50 border border-emerald-100" : "bg-slate-50 border border-slate-100"}`}>
                <span className="text-xl">{task.emoji}</span>
                <div className="flex-1">
                  <p className={`text-xs font-bold ${task.done ? "text-emerald-800" : "text-slate-800"}`}>{task.label}</p>
                  <p className="text-[10px] text-slate-500 font-medium">{task.time}</p>
                </div>
                {task.done ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                ) : (
                  <div className="w-5 h-5 rounded-full border-2 border-slate-300"></div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-3xl p-5 relative overflow-hidden shadow-lg shadow-blue-500/20 cursor-pointer" onClick={() => navigate("/games")}>
          <div className="absolute top-[-20px] right-[-20px] w-28 h-28 bg-white/10 rounded-full blur-2xl"></div>
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center border border-white/30">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-base font-bold text-white">Daily Challenge</h3>
              <p className="text-xs text-blue-200 font-medium">Complete 2 more tasks to earn a star ⭐</p>
            </div>
            <ChevronRight className="w-5 h-5 text-white/60" />
          </div>
          <div className="mt-3 h-2 bg-white/20 rounded-full overflow-hidden">
            <div className="h-full bg-white rounded-full" style={{ width: `${(dailyActivities.filter(a => a.done).length / dailyActivities.length) * 100}%` }}></div>
          </div>
        </div>
      </div>
    </div>
  );
}
