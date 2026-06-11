import { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Clock, Brain, Mic, Wind, Eye, Ear, Pen, Heart, CheckCircle2, Pause, Play, Trophy, Home, RotateCcw, Volume2, Sparkles, Star, Activity } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

const exerciseData: Record<string, { title: string; gradient: string; icon: any; steps: string[]; tips: string[] }> = {
  "deep-focus": {
    title: "Deep Focus Training",
    gradient: "from-teal-500 to-emerald-400",
    icon: Brain,
    steps: [
      "Find a quiet space and sit comfortably.",
      "Close your eyes and take 3 deep breaths.",
      "Focus your attention on your breath for 60 seconds.",
      "When your mind wanders, gently bring it back.",
      "Now focus on a single point or object for 2 minutes.",
      "Slowly widen your awareness to the room around you.",
      "Notice 3 sounds, 3 sensations, and 3 thoughts.",
      "Gently open your eyes. Session complete."
    ],
    tips: ["Try not to judge wandering thoughts", "Consistency matters more than duration", "Use the same spot each session"],
  },
  "articulation": {
    title: "Articulation Practice",
    gradient: "from-blue-600 to-blue-400",
    icon: Mic,
    steps: [
      "Take a sip of water to warm up your voice.",
      "Hum gently for 30 seconds to warm vocal cords.",
      "Repeat vowel sounds: A-E-I-O-U (slowly, clearly).",
      "Practice tongue twisters at a slow pace.",
      "Record yourself reading a short paragraph.",
      "Listen back and note clarity improvements.",
      "Practice 5 challenging words 10 times each.",
      "Cool down with gentle humming. Done!"
    ],
    tips: ["Speak slowly and clearly", "Record and compare weekly", "Practice in front of a mirror"],
  },
  "mindfulness": {
    title: "Mindfulness Meditation",
    gradient: "from-purple-500 to-violet-400",
    icon: Wind,
    steps: [
      "Sit or lie down in a comfortable position.",
      "Close your eyes and bring attention to your breath.",
      "Breathe in for 4 counts, hold for 4, exhale for 4.",
      "Scan your body from head to toe, noticing tension.",
      "Imagine tension melting away with each exhale.",
      "Bring to mind 3 things you're grateful for today.",
      "Extend kindness to yourself and others.",
      "Slowly return to normal breathing. Open your eyes."
    ],
    tips: ["Don't worry about 'clearing your mind'", "Try the same time each day", "Even 5 minutes is beneficial"],
  },
};

const defaultExercise: typeof exerciseData[string] = {
  title: "Guided Session",
  gradient: "from-teal-500 to-emerald-400",
  icon: Heart,
  steps: ["Prepare for your session.", "Follow the guided instructions.", "Take your time with each step.", "Stay focused and breathe.", "Great work completing your session!"],
  tips: ["Take breaks when needed", "Listen to your body", "Consistency is key"],
};

export default function AdultExerciseSessionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const exId = searchParams.get("id") || "deep-focus";
  const exercise = exerciseData[exId] || defaultExercise;

  const [phase, setPhase] = useState<"intro" | "active" | "complete">("intro");
  const [stepIndex, setStepIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const [isActive, setIsActive] = useState(false);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const currentStep = exercise.steps[stepIndex] || "";

  useEffect(() => {
    if (!isActive || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft(t => t - 1), 1000);
    return () => clearInterval(timer);
  }, [isActive, timeLeft]);

  const startSession = () => {
    setPhase("active");
    setStepIndex(0);
    setTimeLeft(90);
    setIsActive(true);
    setCompletedSteps([]);
  };

  const completeStep = () => {
    setCompletedSteps(prev => [...prev, stepIndex]);
    if (stepIndex + 1 >= exercise.steps.length) {
      setPhase("complete");
      setIsActive(false);
    } else {
      setStepIndex(i => i + 1);
      setTimeLeft(90);
    }
  };

  const progress = exercise.steps.length > 0 ? (completedSteps.length / exercise.steps.length) * 100 : 0;

  if (phase === "intro") {
    const Icon = exercise.icon;
    return (
      <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className={`bg-gradient-to-br ${exercise.gradient} w-28 h-28 rounded-[2rem] flex items-center justify-center shadow-2xl mb-8`}>
            <Icon className="w-14 h-14 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2 text-center">{exercise.title}</h1>
          <p className="text-slate-500 text-sm text-center font-medium mb-8 max-w-xs">Follow the guided steps to build your skills progressively.</p>
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm w-full max-w-sm mb-8">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-600"><Activity className="w-4 h-4 text-teal-400" /> {exercise.steps.length} Steps</div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-600"><Clock className="w-4 h-4 text-blue-400" /> ~10 min</div>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {exercise.tips.map((tip, i) => (
                <span key={i} className="text-[10px] bg-teal-50 text-teal-700 font-bold px-2.5 py-1 rounded-full border border-teal-100">💡 {tip}</span>
              ))}
            </div>
          </div>
          <Button size="lg" className={`w-full max-w-sm h-14 rounded-2xl shadow-xl text-base font-bold bg-gradient-to-r ${exercise.gradient}`} onClick={startSession}>
            <Play className="w-5 h-5 mr-2" /> Begin Session
          </Button>
          <button onClick={() => navigate(-1)} className="mt-4 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">Cancel</button>
        </div>
      </div>
    );
  }

  if (phase === "complete") {
    const Icon = exercise.icon;
    return (
      <div className="w-full h-full flex flex-col bg-gradient-to-br from-slate-900 via-teal-900 to-emerald-900 overflow-hidden">
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className={`bg-gradient-to-br ${exercise.gradient} w-28 h-28 rounded-full flex items-center justify-center shadow-2xl mb-6`}>
            <Trophy className="w-14 h-14 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">Session Complete!</h1>
          <p className="text-teal-200 text-sm font-medium mb-2">Well done on completing all steps.</p>
          <p className="text-teal-300/60 text-xs font-medium mb-8">{exercise.title}</p>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 w-full max-w-sm mb-8">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-white">{exercise.steps.length}</p>
                <p className="text-[10px] text-teal-200 font-bold uppercase tracking-widest mt-1">Steps Done</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">100%</p>
                <p className="text-[10px] text-teal-200 font-bold uppercase tracking-widest mt-1">Completion</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">
                  <Star className="w-5 h-5 inline text-yellow-400 fill-yellow-400" />
                  <Star className="w-5 h-5 inline text-yellow-400 fill-yellow-400" />
                </p>
                <p className="text-[10px] text-teal-200 font-bold uppercase tracking-widest mt-1">Rating</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <Button size="lg" className="w-full h-14 rounded-2xl bg-gradient-to-r from-teal-500 to-teal-400 text-white font-bold text-base shadow-xl shadow-teal-500/30" onClick={startSession}>
              <RotateCcw className="w-5 h-5 mr-2" /> Do Again
            </Button>
            <Button variant="outline" className="w-full h-12 rounded-2xl border-white/20 text-white/80 hover:bg-white/10 text-sm font-bold" onClick={() => navigate("/adult-exercises")}>
              <Home className="w-4 h-4 mr-2" /> Back to Exercises
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-br from-slate-50 to-teal-50 overflow-hidden">
      <div className="bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 pt-12 pb-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setIsActive(!isActive)} className="w-10 h-10 border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors">
            {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-slate-800">{exercise.title}</span>
          </div>
          <button onClick={() => navigate(-1)} className="w-10 h-10 border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
        </div>
        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className={`h-full bg-gradient-to-r ${exercise.gradient} rounded-full transition-all duration-500`} style={{ width: `${progress}%` }}></div>
        </div>
        <div className="flex justify-between mt-1 text-[10px] font-bold text-slate-400">
          <span>Step {completedSteps.length + 1}/{exercise.steps.length}</span>
          {timeLeft > 0 && <span className="text-teal-600"><Clock className="w-3 h-3 inline mr-0.5" />{timeLeft}s</span>}
        </div>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center px-8">
        <div className={`bg-gradient-to-br ${exercise.gradient} w-20 h-20 rounded-[1.5rem] flex items-center justify-center shadow-xl mb-8`}>
          <exercise.icon className="w-10 h-10 text-white" />
        </div>
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-lg max-w-sm w-full">
          <p className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mb-3 text-center">Current Step</p>
          <p className="text-lg font-bold text-slate-900 text-center leading-relaxed">{currentStep}</p>
        </div>

        <div className="mt-8 w-full max-w-sm">
          <Button
            size="lg"
            className={`w-full h-14 rounded-2xl shadow-xl text-base font-bold bg-gradient-to-r ${exercise.gradient}`}
            onClick={completeStep}
          >
            <CheckCircle2 className="w-5 h-5 mr-2" /> {stepIndex + 1 >= exercise.steps.length ? "Complete Session" : "Next Step"}
          </Button>
        </div>
      </div>
    </div>
  );
}
