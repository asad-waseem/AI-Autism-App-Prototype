import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Heart, Wind, Cloud, Moon, Volume2, Droplets, ArrowDown, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

const groundingSteps = [
  { label: "Breathe", text: "Take 5 slow deep breaths. In for 4, hold for 4, out for 6.", icon: Wind },
  { label: "Look Around", text: "Name 5 things you can see around you right now.", icon: Cloud },
  { label: "Feel", text: "Name 4 things you can physically feel (your clothes, the chair, the air).", icon: Heart },
  { label: "Listen", text: "Name 3 sounds you can hear in this moment.", icon: Volume2 },
  { label: "Smell", text: "Name 2 scents you can smell (or 2 you like).", icon: Droplets },
  { label: "Ground", text: "Name 1 thing you like about yourself.", icon: Sparkles },
];

export default function AdultOverloadPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [timer, setTimer] = useState(0);
  const StepIcon = groundingSteps[currentStep].icon;

  useEffect(() => {
    const interval = setInterval(() => setTimer(t => t + 1), 1000);
    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(timer / 60);
  const seconds = timer % 60;

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden">
      <div className="px-6 pt-14 pb-4 flex items-center justify-between shrink-0">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-white/50 hover:bg-white/10">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2 text-white/40 text-xs font-mono font-bold">
          {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8 py-4">
        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center border border-white/10 mb-6">
          <Moon className="w-10 h-10 text-purple-300" />
        </div>
        <h1 className="text-3xl font-bold text-white mb-1 text-center">You are safe</h1>
        <p className="text-purple-200/60 text-sm font-medium mb-10 text-center">Let's ground ourselves together. One step at a time.</p>

        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-6 w-full max-w-sm mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 border border-purple-500/30 flex items-center justify-center">
               <StepIcon className="w-5 h-5 text-purple-300" />
            </div>
            <div>
              <p className="text-purple-200 text-[10px] font-bold uppercase tracking-widest">Step {currentStep + 1} of 6</p>
              <p className="text-white font-bold text-base">{groundingSteps[currentStep].label}</p>
            </div>
          </div>
          <p className="text-white/70 text-sm leading-relaxed font-medium">{groundingSteps[currentStep].text}</p>
        </div>

        <div className="w-full max-w-sm flex flex-col gap-3">
          {currentStep < groundingSteps.length - 1 ? (
            <Button onClick={() => setCurrentStep(s => s + 1)} className="w-full h-14 rounded-2xl bg-gradient-to-r from-purple-500 to-violet-500 shadow-xl shadow-purple-500/25 text-base font-bold">
              <ArrowDown className="w-5 h-5 mr-2" /> Next Step
            </Button>
          ) : (
            <Button onClick={() => navigate(-1)} className="w-full h-14 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 shadow-xl shadow-emerald-500/25 text-base font-bold">
              <CheckCircle2 className="w-5 h-5 mr-2" /> I feel better now
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
