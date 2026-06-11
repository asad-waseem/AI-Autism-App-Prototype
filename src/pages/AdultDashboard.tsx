import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Activity, BrainCircuit, Target, ChevronRight, TrendingUp, Brain, Video, Gamepad2, CalendarDays, Smile, Book, Heart, Users, Volume2, MessageCircle, Shield, Zap, Sun, Moon, Sparkles, ArrowLeft } from "lucide-react";

export default function AdultDashboardPage() {
  const navigate = useNavigate();

  const categories = [
    { id: "tracking", label: "Self Tracking", desc: "Mood, energy, stress & journal", icon: Smile, color: "text-teal-600", bg: "bg-teal-50", border: "border-teal-100", gradient: "from-teal-500 to-emerald-400", route: "/adult-tracking" },
    { id: "routines", label: "Routine Planner", desc: "Schedule, reminders & task breakdown", icon: CalendarDays, color: "text-blue-600", bg: "bg-blue-50", border: "border-blue-100", gradient: "from-blue-600 to-blue-400", route: "/adult-routines" },
    { id: "social", label: "Social Support", desc: "Tips, pre-event prep & recovery", icon: Users, color: "text-indigo-600", bg: "bg-indigo-50", border: "border-indigo-100", gradient: "from-indigo-500 to-purple-400", route: "/adult-social" },
    { id: "sensory", label: "Sensory Management", desc: "Calming sounds & overload help", icon: Volume2, color: "text-purple-600", bg: "bg-purple-50", border: "border-purple-100", gradient: "from-purple-500 to-violet-400", route: "/adult-sensory" },
    { id: "communication", label: "Communication Helper", desc: "Message templates & emotion help", icon: MessageCircle, color: "text-amber-600", bg: "bg-amber-50", border: "border-amber-100", gradient: "from-amber-500 to-orange-400", route: "/adult-communication" },
    { id: "progress", label: "Progress & Insights", desc: "Mood trends, triggers & patterns", icon: TrendingUp, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-100", gradient: "from-emerald-500 to-teal-400", route: "/personal-charts" },
    { id: "crisis", label: "Crisis Support", desc: "Emergency contacts & grounding", icon: Shield, color: "text-rose-600", bg: "bg-rose-50", border: "border-rose-100", gradient: "from-rose-500 to-pink-400", route: "/adult-crisis" },
  ];

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden relative pb-16">
      <div className="absolute top-0 left-0 w-full h-[280px] bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-800 rounded-b-[4rem] z-0 overflow-hidden shadow-xl shadow-teal-900/10">
        <div className="absolute top-0 left-0 w-full h-full opacity-30">
          <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/40 rounded-full mix-blend-overlay blur-3xl"></div>
          <div className="absolute bottom-[-100px] left-[-50px] w-80 h-80 bg-teal-300/40 rounded-full mix-blend-overlay blur-3xl"></div>
        </div>
      </div>

      <div className="flex-1 w-full h-full overflow-y-auto z-10 pb-24 hide-scrollbar">
        <div className="px-6 pt-14 pb-6 flex items-start justify-between">
          <div className="text-white drop-shadow-md">
            <div className="flex items-center gap-3 mb-2">
              <button onClick={() => navigate(-1)} className="w-9 h-9 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div>
                <h2 className="text-sm font-medium text-teal-100">Good Morning,</h2>
                <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                  Alex <span className="text-yellow-400 text-2xl drop-shadow-lg">👋</span>
                </h1>
              </div>
            </div>
            <p className="text-sm text-teal-50 font-medium ml-12">Take things at your own pace today.</p>
          </div>
          <div className="flex gap-2">
            <div onClick={() => navigate("/notifications")} className="w-11 h-11 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center cursor-pointer hover:bg-white/20 transition-colors">
              <Bell className="w-5 h-5 text-white" />
            </div>
          </div>
        </div>

        <div className="px-5 flex flex-col gap-3">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-4 shadow-lg mb-1">
            <p className="text-teal-100 text-[11px] font-bold uppercase tracking-widest mb-3">How are you right now?</p>
            <div className="flex gap-2">
              {[{ emoji: "😊", label: "Good", color: "bg-emerald-400/20 border-emerald-400/30" }, { emoji: "😐", label: "Okay", color: "bg-blue-400/20 border-blue-400/30" }, { emoji: "😰", label: "Anxious", color: "bg-amber-400/20 border-amber-400/30" }, { emoji: "😫", label: "Overwhelmed", color: "bg-rose-400/20 border-rose-400/30" }].map((mood, i) => (
                <button key={i} onClick={() => navigate("/adult-tracking")} className={`flex-1 flex flex-col items-center gap-1 py-2.5 rounded-xl border ${mood.color} backdrop-blur-sm hover:brightness-110 transition-all`}>
                  <span className="text-xl">{mood.emoji}</span>
                  <span className="text-[9px] font-bold text-white uppercase tracking-wider">{mood.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-1">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-lg">
              <p className="text-teal-100 text-[10px] font-bold uppercase tracking-widest mb-1">Energy</p>
              <p className="text-2xl font-bold text-white">6<span className="text-sm text-teal-200 font-medium">/10</span></p>
              <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-amber-400 rounded-full" style={{ width: "60%" }}></div>
              </div>
            </div>
            <div onClick={() => navigate("/adult-crisis")} className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 shadow-lg cursor-pointer hover:bg-white/20 transition-all group">
              <div className="flex items-center justify-between mb-1">
                <p className="text-rose-200 text-[10px] font-bold uppercase tracking-widest">Need Help?</p>
                <Shield className="w-4 h-4 text-rose-300 group-hover:scale-110 transition-transform" />
              </div>
              <p className="text-sm font-bold text-white">Tap for support</p>
              <p className="text-[10px] text-rose-200 font-medium mt-0.5">Breathing & grounding exercises</p>
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2 mb-1">
            <Sparkles className="w-5 h-5 text-teal-500" />
            <h2 className="text-base font-bold text-slate-800">Your Tools</h2>
          </div>

          <div className="flex flex-col gap-2.5 pb-4">
            {categories.map((cat) => (
              <div key={cat.id} onClick={() => navigate(cat.route)} className={`bg-white rounded-2xl p-4 border ${cat.border} shadow-sm flex items-center gap-3 cursor-pointer hover:shadow-md transition-all group active:scale-[0.98]`}>
                <div className={`w-12 h-12 rounded-xl ${cat.bg} border ${cat.border} flex items-center justify-center ${cat.color} shrink-0`}>
                  <cat.icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-800 text-sm">{cat.label}</h3>
                  <p className="text-[11px] text-slate-500 font-medium">{cat.desc}</p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-teal-500 transition-colors shrink-0" />
              </div>
            ))}
          </div>

          <div onClick={() => navigate("/adult-exercises")} className="bg-gradient-to-r from-teal-500 to-emerald-400 rounded-3xl p-5 shadow-lg cursor-pointer hover:shadow-xl transition-all group mb-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center">
                  <Gamepad2 className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-base">Therapy Exercises</h3>
                  <p className="text-teal-100 text-xs font-medium">Focus, speech & wellness activities</p>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-white/70 group-hover:translate-x-0.5 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
