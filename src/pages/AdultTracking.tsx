import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Smile, Meh, Frown, CloudRain, Zap, Brain, Heart, Book, Pen, TrendingUp, BatteryFull, BatteryMedium, BatteryLow, Activity, Sun, Cloud, CloudLightning, RefreshCw } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

const moods = [
  { id: "happy", label: "Happy", icon: Smile, emoji: "😊", color: "text-emerald-500", bg: "bg-emerald-50", border: "border-emerald-200" },
  { id: "calm", label: "Calm", icon: Sun, emoji: "😌", color: "text-blue-500", bg: "bg-blue-50", border: "border-blue-200" },
  { id: "anxious", label: "Anxious", icon: Cloud, emoji: "😰", color: "text-amber-500", bg: "bg-amber-50", border: "border-amber-200" },
  { id: "overwhelmed", label: "Overwhelmed", icon: CloudLightning, emoji: "😫", color: "text-rose-500", bg: "bg-rose-50", border: "border-rose-200" },
  { id: "sad", label: "Sad", icon: Frown, emoji: "😢", color: "text-indigo-500", bg: "bg-indigo-50", border: "border-indigo-200" },
];

const energyLevels = [
  { id: "low", label: "Low", icon: BatteryLow, emoji: "🪫", color: "text-slate-500", bg: "bg-slate-50" },
  { id: "medium", label: "Medium", icon: BatteryMedium, emoji: "🔋", color: "text-amber-500", bg: "bg-amber-50" },
  { id: "high", label: "High", icon: BatteryFull, emoji: "⚡", color: "text-emerald-500", bg: "bg-emerald-50" },
];

const stressors = [
  "Social situations", "Loud noises", "Bright lights", "Crowds", "Changes in routine", "Work pressure", "Sensory overload", "Miscommunication", "Hunger/Thirst", "Fatigue"
];

const prompts = [
  "What went well today?",
  "What was challenging?",
  "How did you take care of yourself?",
  "What are you grateful for?",
  "What would make tomorrow better?",
];

export default function AdultTrackingPage() {
  const navigate = useNavigate();
  const [mood, setMood] = useState<string | null>(null);
  const [energy, setEnergy] = useState<string | null>(null);
  const [selectedStressors, setSelectedStressors] = useState<string[]>([]);
  const [reflection, setReflection] = useState("");
  const [promptIndex, setPromptIndex] = useState(0);
  const [showJournal, setShowJournal] = useState(false);

  const toggleStressor = (s: string) => {
    setSelectedStressors(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const saveEntry = () => {
    setReflection("");
    setSelectedStressors([]);
    setMood(null);
    setEnergy(null);
    setShowJournal(false);
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-800 px-6 pt-12 pb-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-white/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-teal-300/30 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-3 mb-3 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-white drop-shadow-md">Self Tracking</h1>
            <p className="text-xs text-teal-200 font-medium">Log your mood, energy & daily reflection</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5 hide-scrollbar pb-8">
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Heart className="w-5 h-5 text-rose-400" />
            <h3 className="font-bold text-slate-800 text-sm">How are you feeling?</h3>
          </div>
          <div className="flex gap-2">
            {moods.map((m) => (
              <button key={m.id} onClick={() => setMood(m.id === mood ? null : m.id)} className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-2xl border-2 transition-all ${mood === m.id ? `${m.bg} ${m.color} border-current` : "bg-slate-50 border-slate-100 text-slate-400 hover:bg-slate-100"}`}>
                <span className="text-2xl">{m.emoji}</span>
                <span className={`text-[9px] font-bold uppercase tracking-wider ${mood === m.id ? "" : "text-slate-500"}`}>{m.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-5 h-5 text-amber-500" />
            <h3 className="font-bold text-slate-800 text-sm">Energy Level</h3>
          </div>
          <div className="flex gap-3">
            {energyLevels.map((e) => (
              <button key={e.id} onClick={() => setEnergy(e.id === energy ? null : e.id)} className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-2xl border-2 transition-all ${energy === e.id ? `${e.bg} ${e.color} border-current` : "bg-slate-50 border-slate-100 text-slate-400 hover:bg-slate-100"}`}>
                <e.icon className={`w-6 h-6 ${energy === e.id ? "" : "text-slate-400"}`} />
                <span className={`text-[9px] font-bold uppercase tracking-wider ${energy === e.id ? "" : "text-slate-500"}`}>{e.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-purple-500" />
            <h3 className="font-bold text-slate-800 text-sm">Sensory / Stress Overload Log</h3>
          </div>
          <p className="text-xs text-slate-500 font-medium mb-3">What's contributing to your stress right now?</p>
          <div className="flex flex-wrap gap-2">
            {stressors.map((s) => (
              <button key={s} onClick={() => toggleStressor(s)} className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-all ${selectedStressors.includes(s) ? "bg-purple-50 border-purple-200 text-purple-700" : "bg-slate-50 border-slate-200 text-slate-500 hover:bg-slate-100"}`}>
                {s}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Pen className="w-5 h-5 text-indigo-500" />
              <h3 className="font-bold text-slate-800 text-sm">Daily Reflection</h3>
            </div>
            {!showJournal && (
              <button onClick={() => setShowJournal(true)} className="text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg hover:bg-indigo-100 transition-colors">
                Write
              </button>
            )}
          </div>
          {showJournal ? (
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-400 font-medium">Prompt:</span>
                <span className="text-xs font-bold text-slate-700">{prompts[promptIndex]}</span>
                <button onClick={() => setPromptIndex(i => (i + 1) % prompts.length)} className="text-indigo-500 hover:text-indigo-700"><RefreshCw className="w-3.5 h-3.5" /></button>
              </div>
              <textarea value={reflection} onChange={e => setReflection(e.target.value)} placeholder="Write your thoughts..." rows={4} className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 text-sm outline-none focus:ring-2 focus:ring-teal-500 resize-none" />
              <Button onClick={saveEntry} className="w-full h-11 rounded-2xl bg-gradient-to-r from-teal-500 to-teal-400 shadow-lg shadow-teal-500/25 text-sm font-bold">
                <Heart className="w-4 h-4 mr-1.5" /> Save Entry
              </Button>
            </div>
          ) : (
            <p className="text-xs text-slate-400 font-medium">Tap "Write" to reflect on your day.</p>
          )}
        </div>

        {mood && energy && (
          <div className="bg-gradient-to-br from-teal-500 to-emerald-400 rounded-3xl p-5 shadow-lg relative overflow-hidden">
            <div className="absolute right-0 top-0 w-32 h-32 opacity-10"><TrendingUp className="w-full h-full text-white" /></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 mb-2">
                <Activity className="w-5 h-5 text-yellow-200" />
                <h3 className="font-bold text-white text-base">Today's Entry Saved</h3>
              </div>
              <p className="text-teal-100 text-xs font-medium">Mood: {moods.find(m => m.id === mood)?.label} • Energy: {energyLevels.find(e => e.id === energy)?.label} • {selectedStressors.length} stressors logged</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
