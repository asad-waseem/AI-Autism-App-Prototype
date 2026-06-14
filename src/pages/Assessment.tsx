import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, User, Calendar, Users, MessageCircle, AlertTriangle, Sun, Heart, CheckCircle2, ChevronRight, Brain } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

type LevelAnswer = 1 | 2 | 3;

interface Question {
  id: string;
  icon: any;
  question: string;
  options: { level: LevelAnswer; text: string; desc: string }[];
}

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "parent";

  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [answers, setAnswers] = useState<Record<string, LevelAnswer>>({});

  const totalSteps = 5;

  const questions: Question[] = [
    {
      id: "social", icon: Users,
      question: "How does the child interact with others?",
      options: [
        { level: 1, text: "Awkward but able", desc: "Can make friends with effort, often feels lonely" },
        { level: 2, text: "Very limited", desc: "Social life is very restricted, prefers being alone" },
        { level: 3, text: "Only basic needs", desc: "Only communicates to express needs or answer questions" },
      ],
    },
    {
      id: "routine", icon: AlertTriangle,
      question: "How does the child handle changes in routine?",
      options: [
        { level: 1, text: "Prefers routine", desc: "Can adapt to change but strongly prefers routine" },
        { level: 2, text: "Very challenging", desc: "Change causes significant distress and difficulty" },
        { level: 3, text: "Unbearable", desc: "Transitions cause meltdowns, extremely difficult" },
      ],
    },
    {
      id: "speech", icon: MessageCircle,
      question: "How would you describe the child's communication?",
      options: [
        { level: 1, text: "Fluent but awkward", desc: "Speaks well but may seem socially awkward" },
        { level: 2, text: "Limited phrases", desc: "Uses simple phrases, noticeable delays" },
        { level: 3, text: "Very limited", desc: "Only communicates basic wants and needs" },
      ],
    },
    {
      id: "behavior", icon: AlertTriangle,
      question: "What repetitive behaviors does the child show?",
      options: [
        { level: 1, text: "Mild fidgeting", desc: "Seen as quirky or annoying by others" },
        { level: 2, text: "Noticeably unusual", desc: "Repetitive behaviors are clearly noticeable" },
        { level: 3, text: "Intense & frequent", desc: "Behaviors are intense, calming, and important to child" },
      ],
    },
    {
      id: "daily", icon: Sun,
      question: "How does the child manage daily tasks?",
      options: [
        { level: 1, text: "Mostly independent", desc: "Needs minimal support for daily activities" },
        { level: 2, text: "Needs regular support", desc: "Requires substantial help with daily tasks" },
        { level: 3, text: "Needs full support", desc: "Requires very substantial support for everything" },
      ],
    },
    {
      id: "sensory", icon: Heart,
      question: "How does the child respond to sensory input?",
      options: [
        { level: 1, text: "Mild sensitivity", desc: "Slight reactions to certain sounds, lights, or textures" },
        { level: 2, text: "Moderate sensitivity", desc: "Sensitivities noticeably affect daily life" },
        { level: 3, text: "Severe sensitivity", desc: "Overwhelming reactions that cause distress" },
      ],
    },
  ];

  const stepQuestions: number[][] = [[], [0, 1], [2, 3], [4, 5], []];
  const stepLabels = ["Profile", "Social", "Communication", "Daily Living", "Review"];

  const canProceed = (): boolean => {
    switch (step) {
      case 1: return name.trim().length > 0 && age.trim().length > 0;
      case 2: return answers["social"] !== undefined && answers["routine"] !== undefined;
      case 3: return answers["speech"] !== undefined && answers["behavior"] !== undefined;
      case 4: return answers["daily"] !== undefined && answers["sensory"] !== undefined;
      case 5: return true;
      default: return false;
    }
  };

  const determineLevel = (): LevelAnswer => {
    const counts = { 1: 0, 2: 0, 3: 0 };
    (Object.values(answers) as LevelAnswer[]).forEach((a) => counts[a]++);
    if (counts[3] >= counts[2] && counts[3] >= counts[1]) return 3;
    if (counts[2] >= counts[1]) return 2;
    return 1;
  };

  const level = determineLevel();

  const levelInfo = {
    1: { label: "Level 1 — Minimal Support", desc: "Child may seem awkward but can manage daily life with some support. Social skills and routine flexibility are developing." },
    2: { label: "Level 2 — Substantial Support", desc: "Child needs regular support for social interaction, communication, and daily tasks. Repetitive behaviors are noticeable." },
    3: { label: "Level 3 — Very Substantial Support", desc: "Child requires very substantial support across all areas. Communication is limited and changes are extremely challenging." },
  };

  const levelGameRecs: Record<number, string[]> = {
    1: ["Emotion Match", "Focus Bubble", "My Daily Routine", "Breath and Calm", "Path Tracer", "Story Choices", "Safe or Unsafe"],
    2: ["Focus Bubble", "My Daily Routine", "Breath and Calm", "Path Tracer", "Safe or Unsafe"],
    3: ["Focus Bubble", "Breath and Calm"],
  };

  const optionColors = [
    { bg: "bg-emerald-50", border: "border-emerald-200", ring: "ring-emerald-200", text: "text-emerald-700", badge: "bg-emerald-500" },
    { bg: "bg-amber-50", border: "border-amber-200", ring: "ring-amber-200", text: "text-amber-700", badge: "bg-amber-500" },
    { bg: "bg-rose-50", border: "border-rose-200", ring: "ring-rose-200", text: "text-rose-700", badge: "bg-rose-500" },
  ];

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else {
      navigate(`/device-setup?level=${level}&name=${encodeURIComponent(name)}&age=${encodeURIComponent(age)}`);
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate(-1);
  };

  const setAnswer = (qId: string, val: LevelAnswer) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 relative overflow-hidden">
      <div className="w-full pt-12 pb-4 px-6 bg-white shrink-0 relative z-10 sticky top-0 border-b border-slate-200">
        <div className="flex items-center justify-between mb-6">
          <button onClick={handleBack} className="w-10 h-10 border border-slate-200 rounded-xl flex items-center justify-center text-slate-700 bg-white shadow-sm z-10 hover:bg-slate-50 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="text-center absolute left-0 right-0 pointer-events-none">
            <h2 className="text-xl font-bold tracking-tight text-slate-900">Assessment</h2>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Step {step} of {totalSteps}</p>
          </div>
          <div className="w-10" />
        </div>

        <div className="w-full flex items-center justify-between px-4 relative max-w-sm mx-auto">
          <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-px bg-slate-200 -z-10"></div>
          {[1, 2, 3, 4, 5].map((s) => (
            <div key={s} className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${s === step ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-100 ring-offset-2 scale-110" : s < step ? "bg-emerald-500 text-white" : "bg-white border border-slate-200 text-slate-400"}`}>
              {s < step ? <CheckCircle2 className="w-3 h-3" /> : s}
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">{stepLabels[step - 1]}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4 pb-32 hide-scrollbar">
        {step === 1 && (
          <>
            <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-3xl p-6 border border-slate-200 flex gap-4 overflow-hidden relative shadow-sm">
              <div className="absolute right-0 top-0 bottom-0 w-32 bg-blue-100/50 blur-3xl rounded-full"></div>
              <div className="w-16 h-16 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center shrink-0 z-10">
                <div className="w-8 h-10 border-2 border-blue-200 rounded-lg relative flex flex-col items-center pt-3 gap-1">
                  <div className="absolute -top-1 w-4 h-2 border-2 border-blue-200 rounded-sm bg-white"></div>
                  <div className="w-4 h-0.5 bg-blue-100 rounded-full"></div>
                  <div className="w-4 h-0.5 bg-blue-100 rounded-full"></div>
                  <div className="w-4 h-0.5 bg-blue-100 rounded-full"></div>
                  <div className="absolute -right-3 -bottom-3 w-8 h-8 bg-blue-600 rounded-full text-white flex items-center justify-center border-2 border-white shadow-sm">
                    <User className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="z-10">
                <h3 className="font-bold text-slate-900 text-sm leading-tight mb-2">Let's get to know the child.</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">Start with some basic information to create their profile.</p>
              </div>
            </div>

            <div className="flex gap-3 mt-2">
              <div className="w-14 h-14 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                <User className="w-6 h-6" />
              </div>
              <div className="flex-1 bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex flex-col justify-center focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1 px-1">Child Name</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter child's full name" className="text-sm bg-transparent outline-none placeholder:text-slate-400 px-1 font-medium" />
              </div>
            </div>

            <div className="flex gap-3">
              <div className="w-14 h-14 bg-white border border-slate-200 rounded-xl flex items-center justify-center text-blue-600 shadow-sm shrink-0">
                <Calendar className="w-6 h-6" />
              </div>
              <div className="flex-1 bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex flex-col justify-center focus-within:ring-2 focus-within:ring-blue-500 focus-within:border-transparent transition-all">
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1 px-1">Child Age</label>
                <input type="text" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Enter age" className="text-sm bg-transparent outline-none placeholder:text-slate-400 px-1 font-medium" />
              </div>
            </div>
          </>
        )}

        {[2, 3, 4].includes(step) && stepQuestions[step - 1].map((qi) => {
          const q = questions[qi];
          return (
            <div key={q.id} className="flex flex-col gap-4">
              <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-3xl p-5 border border-slate-200 relative overflow-hidden shadow-sm">
                <div className="absolute right-0 top-0 bottom-0 w-32 bg-blue-100/50 blur-3xl rounded-full"></div>
                <div className="flex items-center gap-3 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center text-blue-600">
                    <q.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-slate-900 text-sm leading-tight">{q.question}</h3>
                    <p className="text-[10px] text-slate-400 font-medium mt-0.5">Select the option that best describes the child</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2.5">
                {q.options.map((opt, idx) => {
                  const isSelected = answers[q.id] === opt.level;
                  const c = optionColors[opt.level - 1];
                  return (
                    <button key={idx} onClick={() => setAnswer(q.id, opt.level)} className={`w-full text-left rounded-2xl p-4 border-2 transition-all ${isSelected ? `${c.bg} ${c.border} ring-2 ${c.ring}` : "bg-white border-slate-100 hover:border-slate-200"}`}>
                      <div className="flex items-start gap-3">
                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-[10px] font-bold text-white ${c.badge}`}>{opt.level}</div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className={`text-sm font-bold ${isSelected ? c.text : "text-slate-800"}`}>{opt.text}</span>
                            {isSelected && <CheckCircle2 className={`w-4 h-4 ${c.text} shrink-0`} />}
                          </div>
                          <p className="text-[11px] text-slate-500 font-medium mt-0.5">{opt.desc}</p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}

        {step === 5 && (
          <div className="flex flex-col gap-4">
            <div className={`rounded-3xl p-6 text-white relative overflow-hidden shadow-lg ${level === 1 ? "bg-gradient-to-br from-emerald-600 to-emerald-500" : level === 2 ? "bg-gradient-to-br from-amber-600 to-amber-500" : "bg-gradient-to-br from-rose-600 to-rose-500"}`}>
              <div className="absolute top-[-30px] right-[-30px] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-[-50px] left-[-20px] w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <CheckCircle2 className="w-10 h-10 text-white/80 mb-3" />
                <h2 className="text-xl font-bold mb-1">Assessment Complete!</h2>
                <p className="text-sm text-white/80 font-medium">Based on your responses, here is the child's support level.</p>
              </div>
            </div>

            <div className={`rounded-3xl p-6 relative overflow-hidden border ${level === 1 ? "bg-emerald-50 border-emerald-200" : level === 2 ? "bg-amber-50 border-amber-200" : "bg-rose-50 border-rose-200"}`}>
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-16 h-16 rounded-2xl border flex items-center justify-center ${level === 1 ? "bg-emerald-100 border-emerald-200" : level === 2 ? "bg-amber-100 border-amber-200" : "bg-rose-100 border-rose-200"}`}>
                  <Brain className={`w-8 h-8 ${level === 1 ? "text-emerald-600" : level === 2 ? "text-amber-600" : "text-rose-600"}`} />
                </div>
                <div>
                  <h3 className={`text-lg font-bold ${level === 1 ? "text-emerald-800" : level === 2 ? "text-amber-800" : "text-rose-800"}`}>{levelInfo[level].label}</h3>
                  <p className={`text-sm font-medium mt-0.5 ${level === 1 ? "text-emerald-600" : level === 2 ? "text-amber-600" : "text-rose-600"}`}>{levelInfo[level].desc}</p>
                </div>
              </div>
              <div className="flex gap-2">
                {[1, 2, 3].map((l) => (
                  <div key={l} className={`flex-1 h-2 rounded-full ${l <= level ? (l === 1 ? "bg-emerald-400" : l === 2 ? "bg-amber-400" : "bg-rose-400") : "bg-slate-200"}`} />
                ))}
              </div>
              <div className="flex justify-between text-[9px] font-bold mt-1">
                <span className="text-emerald-600">Minimal</span>
                <span className="text-amber-600">Substantial</span>
                <span className="text-rose-600">Very Substantial</span>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm mb-4">Profile Summary</h3>
              <div className="flex flex-col gap-3">
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <User className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Name</p>
                    <p className="text-sm font-bold text-slate-800">{name}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <Calendar className="w-5 h-5 text-slate-400" />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Age</p>
                    <p className="text-sm font-bold text-slate-800">{age} years</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <Brain className={`w-5 h-5 ${level === 1 ? "text-emerald-500" : level === 2 ? "text-amber-500" : "text-rose-500"}`} />
                  <div>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Support Level</p>
                    <p className={`text-sm font-bold ${level === 1 ? "text-emerald-600" : level === 2 ? "text-amber-600" : "text-rose-600"}`}>{levelInfo[level].label}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm mb-3 flex items-center gap-2">
                Recommended Games
              </h3>
              <p className="text-xs text-slate-500 font-medium mb-3">Based on the child's level, these games are most suitable:</p>
              <div className="flex flex-wrap gap-2">
                {levelGameRecs[level].map((g) => (
                  <span key={g} className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-full">{g}</span>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm mb-3">Response Summary</h3>
              <div className="flex flex-col gap-2.5">
                {Object.keys(answers).map((qId) => {
                  const q = questions.find((q) => q.id === qId);
                  if (!q) return null;
                  const ans = answers[qId];
                  const opt = q.options.find((o) => o.level === ans);
                  return (
                    <div key={qId} className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl">
                      <q.icon className="w-4 h-4 text-slate-400 mt-0.5 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{q.question}</p>
                        <p className="text-xs font-bold text-slate-700 mt-0.5">{opt?.text || "Not answered"}</p>
                      </div>
                      <div className={`w-6 h-6 rounded-lg flex items-center justify-center text-[9px] font-bold text-white shrink-0 ${ans === 1 ? "bg-emerald-500" : ans === 2 ? "bg-amber-500" : "bg-rose-500"}`}>L{ans}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 w-full p-6 bg-white border-t border-slate-200 z-20">
        <Button size="lg" disabled={!canProceed()} className={`w-full h-14 rounded-2xl shadow-lg text-base font-bold ${!canProceed() ? "bg-slate-300 cursor-not-allowed" : "bg-gradient-to-r from-blue-600 to-blue-500 shadow-blue-600/25 hover:shadow-blue-600/40"}`} onClick={handleNext}>
          {step === totalSteps ? (
            <>Continue to Setup <ArrowLeft className="w-5 h-5 rotate-180 ml-2" /></>
          ) : (
            <>Continue <ChevronRight className="w-5 h-5 ml-1" /></>
          )}
        </Button>
      </div>
    </div>
  );
}
