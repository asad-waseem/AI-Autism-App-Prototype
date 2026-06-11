import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Volume2, VolumeX, Headphones, Moon, Wind, Cloud, Heart, Music, Waves, Bird, Droplets, ShieldAlert, ChevronRight } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

const sounds = [
  { id: "rain", label: "Rain", icon: Droplets, color: "text-blue-500", bg: "bg-blue-50" },
  { id: "ocean", label: "Ocean Waves", icon: Waves, color: "text-cyan-500", bg: "bg-cyan-50" },
  { id: "birds", label: "Birds", icon: Bird, color: "text-emerald-500", bg: "bg-emerald-50" },
  { id: "wind", label: "Gentle Wind", icon: Wind, color: "text-teal-500", bg: "bg-teal-50" },
  { id: "music", label: "Soft Music", icon: Music, color: "text-purple-500", bg: "bg-purple-50" },
  { id: "white", label: "White Noise", icon: Volume2, color: "text-slate-500", bg: "bg-slate-50" },
];

const breathingPhases = [
  { instruction: "Breathe In", duration: 4, color: "bg-teal-400" },
  { instruction: "Hold", duration: 4, color: "bg-amber-400" },
  { instruction: "Breathe Out", duration: 6, color: "bg-blue-400" },
];

export default function AdultSensoryPage() {
  const navigate = useNavigate();
  const [activeSound, setActiveSound] = useState<string | null>(null);
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathPhase, setBreathPhase] = useState(0);

  const startBreathing = () => {
    setBreathingActive(true);
    let phase = 0;
    const runPhase = () => {
      setBreathPhase(phase);
      setTimeout(() => {
        phase = (phase + 1) % breathingPhases.length;
        runPhase();
      }, breathingPhases[phase].duration * 1000);
    };
    runPhase();
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-purple-700 via-purple-600 to-violet-800 px-6 pt-12 pb-5 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-40px] right-[-40px] w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-3 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20"><ArrowLeft className="w-5 h-5" /></button>
          <div><h1 className="text-xl font-bold text-white drop-shadow-md">Sensory Management</h1><p className="text-xs text-purple-200 font-medium">Calming sounds & breathing exercises</p></div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5 hide-scrollbar pb-8">
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2"><Headphones className="w-5 h-5 text-purple-500" /><h3 className="font-bold text-slate-800 text-sm">Calming Sounds</h3></div>
            {activeSound && <button onClick={() => setActiveSound(null)} className="text-xs font-bold text-rose-500 flex items-center gap-1"><VolumeX className="w-3.5 h-3.5" /> Stop</button>}
          </div>
          <div className="grid grid-cols-2 gap-3">
            {sounds.map((s) => (
              <button key={s.id} onClick={() => setActiveSound(s.id === activeSound ? null : s.id)} className={`flex items-center gap-3 p-3.5 rounded-2xl border-2 transition-all ${activeSound === s.id ? `${s.bg} ${s.color} border-current shadow-md` : "bg-slate-50 border-slate-100 text-slate-500 hover:bg-slate-100"}`}>
                <div className={`w-10 h-10 rounded-xl ${s.bg} flex items-center justify-center ${s.color}`}><s.icon className="w-5 h-5" /></div>
                <div className="text-left">
                  <p className={`text-sm font-bold ${activeSound === s.id ? "" : "text-slate-700"}`}>{s.label}</p>
                  {activeSound === s.id && <p className="text-[10px] font-medium text-emerald-600 flex items-center gap-1"><Volume2 className="w-3 h-3" /> Playing...</p>}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4"><Wind className="w-5 h-5 text-teal-500" /><h3 className="font-bold text-slate-800 text-sm">Breathing Exercise</h3></div>
          {breathingActive ? (
            <div className="flex flex-col items-center py-8">
              <div className="w-40 h-40 rounded-full border-4 border-slate-100 flex items-center justify-center relative mb-6">
                <div className={`absolute inset-0 rounded-full ${breathingPhases[breathPhase].color} opacity-20 transition-all duration-700 scale-${breathPhase === 0 ? "110" : breathPhase === 1 ? "100" : "90"}`}></div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-slate-900">{breathingPhases[breathPhase].instruction}</p>
                  <p className="text-lg font-bold text-slate-400">{breathingPhases[breathPhase].duration}s</p>
                </div>
              </div>
              <Button onClick={() => setBreathingActive(false)} variant="outline" className="rounded-2xl text-sm font-bold">Stop</Button>
            </div>
          ) : (
            <div className="flex flex-col items-center py-4">
              <p className="text-sm text-slate-500 font-medium text-center mb-4">Follow the 4-4-6 breathing pattern to calm your nervous system.</p>
              <Button onClick={startBreathing} className="w-full h-12 rounded-2xl bg-gradient-to-r from-teal-500 to-teal-400 text-sm font-bold shadow-lg shadow-teal-500/25">Start Breathing Exercise</Button>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-br from-rose-500 to-pink-500 rounded-3xl p-5 shadow-lg cursor-pointer hover:shadow-xl transition-all" onClick={() => navigate("/adult-overload")}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center"><ShieldAlert className="w-6 h-6 text-white" /></div>
              <div>
                <h3 className="font-bold text-white text-base">Feeling Overloaded?</h3>
                <p className="text-rose-100 text-xs font-medium">Tap for instant calming mode</p>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-white/70" />
          </div>
        </div>
      </div>
    </div>
  );
}
