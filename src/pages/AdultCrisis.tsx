import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, Phone, Heart, Wind, Cloud, Moon, Volume2, Droplets, Users, MessageCircle, Sparkles, AlertTriangle, ChevronRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

const copingSteps = [
  { icon: Wind, label: "5-4-3-2-1 Grounding", text: "Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you like about yourself.", color: "text-teal-400", bg: "bg-teal-500/20" },
  { icon: Cloud, label: "Square Breathing", text: "Breathe in 4s → hold 4s → out 4s → hold 4s. Repeat 5 times.", color: "text-blue-400", bg: "bg-blue-500/20" },
  { icon: Moon, label: "Safe Place Visualization", text: "Close your eyes. Imagine a place where you feel completely safe. Notice the colors, sounds, and feelings.", color: "text-indigo-400", bg: "bg-indigo-500/20" },
  { icon: Droplets, label: "Drink Water Slowly", text: "Get a glass of cold water. Take small sips. Focus on the sensation of the water.", color: "text-cyan-400", bg: "bg-cyan-500/20" },
  { icon: Volume2, label: "Calming Sounds", text: "Put on headphones with soft music or nature sounds. Close your eyes and focus on the sound.", color: "text-purple-400", bg: "bg-purple-500/20" },
  { icon: Heart, label: "Self-Compassion", text: "Place a hand on your heart. Say to yourself: 'This is hard. I am doing my best. I will get through this.'", color: "text-rose-400", bg: "bg-rose-500/20" },
];

export default function AdultCrisisPage() {
  const navigate = useNavigate();
  const [showCoping, setShowCoping] = useState(false);

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-rose-700 via-rose-600 to-pink-800 px-6 pt-12 pb-5 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-40px] right-[-40px] w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-3 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20"><ArrowLeft className="w-5 h-5" /></button>
          <div><h1 className="text-xl font-bold text-white drop-shadow-md">Crisis Support</h1><p className="text-xs text-rose-200 font-medium">You are not alone. Help is here.</p></div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-5 hide-scrollbar pb-8">
        <div className="bg-gradient-to-br from-rose-500 to-pink-500 rounded-3xl p-6 shadow-lg text-center relative overflow-hidden">
          <Heart className="w-12 h-12 text-white/20 absolute right-4 top-4" />
          <p className="text-white text-lg font-bold mb-1">You are not alone 💜</p>
          <p className="text-rose-100 text-sm font-medium mb-4">This feeling will pass. Take it one moment at a time.</p>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
              <Phone className="w-6 h-6 text-white mx-auto mb-1" />
              <p className="text-white font-bold text-sm">Trusted Contact</p>
              <p className="text-rose-100 text-[10px] font-medium">Mom • Call now</p>
            </div>
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 cursor-pointer hover:bg-white/20 transition-all" onClick={() => navigate("/adult-sensory")}>
              <Volume2 className="w-6 h-6 text-white mx-auto mb-1" />
              <p className="text-white font-bold text-sm">Calming Sounds</p>
              <p className="text-rose-100 text-[10px] font-medium">Open sensory tools</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2"><Shield className="w-5 h-5 text-rose-500" /><h3 className="font-bold text-slate-800 text-sm">Coping Techniques</h3></div>
            <button onClick={() => setShowCoping(!showCoping)} className="text-xs font-bold text-rose-600 bg-rose-50 px-3 py-1.5 rounded-lg hover:bg-rose-100">
              {showCoping ? "Hide" : "Show All"}
            </button>
          </div>
          {showCoping && (
            <div className="flex flex-col gap-3">
              {copingSteps.map((step, i) => (
                <div key={i} className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                  <div className={`w-10 h-10 rounded-xl ${step.bg} flex items-center justify-center ${step.color} shrink-0`}>
                    <step.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800 text-sm">{step.label}</h4>
                    <p className="text-xs text-slate-600 font-medium mt-0.5 leading-relaxed">{step.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          {!showCoping && (
            <p className="text-xs text-slate-400 font-medium">Tap "Show All" for breathing, grounding & self-compassion exercises.</p>
          )}
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4"><Users className="w-5 h-5 text-indigo-500" /><h3 className="font-bold text-slate-800 text-sm">Trusted Contacts</h3></div>
          <div className="flex flex-col gap-3">
            {[
              { name: "Sarah (Mom)", relation: "Family", phone: "+1 (555) 123-4567", color: "text-emerald-600", bg: "bg-emerald-50" },
              { name: "Dr. Patel", relation: "Therapist", phone: "+1 (555) 987-6543", color: "text-blue-600", bg: "bg-blue-50" },
              { name: "Mike", relation: "Close Friend", phone: "+1 (555) 456-7890", color: "text-purple-600", bg: "bg-purple-50" },
            ].map((contact, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-100">
                <div className={`w-10 h-10 rounded-xl ${contact.bg} flex items-center justify-center ${contact.color}`}><Phone className="w-5 h-5" /></div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-slate-800">{contact.name}</p>
                  <p className="text-[10px] text-slate-400 font-medium">{contact.relation} • {contact.phone}</p>
                </div>
                <Button variant="outline" className="h-9 px-4 rounded-xl text-[10px] font-bold">Call</Button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-rose-500 to-pink-500 rounded-3xl p-5 shadow-lg cursor-pointer hover:shadow-xl transition-all" onClick={() => navigate("/adult-overload")}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center"><Moon className="w-6 h-6 text-white" /></div>
              <div><h3 className="font-bold text-white text-base">Instant Calming Mode</h3><p className="text-rose-100 text-xs font-medium">Guided grounding exercise</p></div>
            </div>
            <ChevronRight className="w-5 h-5 text-white/70" />
          </div>
        </div>

        <div className="text-center text-xs text-slate-400 font-medium pb-4">
          <AlertTriangle className="w-4 h-4 inline mr-1" />If you're in immediate danger, call emergency services.
        </div>
      </div>
    </div>
  );
}
