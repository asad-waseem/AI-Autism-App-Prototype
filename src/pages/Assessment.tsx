import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, User, Calendar, Target, MessageCircle, Clock, CheckCircle2, Brain, Moon, Activity, Heart, Star, ChevronRight } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

type Severity = "mild" | "moderate" | "severe" | null;
type Sleep = "good" | "average" | "poor" | null;

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "parent";
  const isAdult = role === "adult";

  const [step, setStep] = useState(1);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [focus, setFocus] = useState<Severity>(null);
  const [speech, setSpeech] = useState<Severity>(null);
  const [sleep, setSleep] = useState<Sleep>(null);
  const [sensory, setSensory] = useState<Severity>(null);
  const [social, setSocial] = useState<Severity>(null);

  const totalSteps = 5;

  const canProceed = (): boolean => {
    switch (step) {
      case 1: return name.trim().length > 0 && age.trim().length > 0;
      case 2: return focus !== null;
      case 3: return speech !== null;
      case 4: return sleep !== null;
      case 5: return true;
      default: return false;
    }
  };

  const handleNext = () => {
    if (step < totalSteps) setStep(step + 1);
    else {
      if (isAdult) navigate("/adult-dashboard");
      else navigate("/device-setup");
    }
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate(-1);
  };

  const stepLabels = ["Profile", "Focus", "Speech", "Sleep", "Review"];

  const SelectionRow = ({ label, desc, icon: Icon, options, value, onChange }: any) => (
    <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex flex-col gap-3">
      <div className="flex items-center gap-3">
        <div className={`w-10 h-10 ${isAdult ? 'bg-teal-50 text-teal-600' : 'bg-blue-50 text-blue-600'} rounded-xl flex items-center justify-center`}>
          <Icon className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">{label}</h3>
          <p className="text-[11px] text-slate-500">{desc}</p>
        </div>
      </div>
      <div className="flex gap-2 w-full pt-1">
        {options.map((opt: any) => {
          const isSelected = value === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onChange(opt.id)}
              className={`flex-1 h-10 rounded-xl border flex items-center justify-between px-3 text-xs font-semibold transition-all ${
                isSelected
                  ? (isAdult ? "border-teal-200 bg-teal-50 text-teal-700" : "border-blue-200 bg-blue-50 text-blue-700")
                  : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
              }`}
            >
              <div className="flex items-center gap-1.5">
                <opt.icon className={`w-3.5 h-3.5 ${isSelected ? (isAdult ? "text-teal-500" : "text-blue-500") : "text-slate-400"}`} />
                {opt.label}
              </div>
              <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? (isAdult ? "border-teal-500" : "border-blue-500") : "border-slate-300"}`}>
                {isSelected && <div className={`w-2 h-2 rounded-full ${isAdult ? "bg-teal-500" : "bg-blue-500"}`}></div>}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );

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
            <div
              key={s}
              className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-all ${
                s === step
                  ? (isAdult ? "bg-teal-500 text-white shadow-sm ring-2 ring-teal-100 ring-offset-2 scale-110" : "bg-blue-600 text-white shadow-sm ring-2 ring-blue-100 ring-offset-2 scale-110")
                  : s < step
                    ? "bg-emerald-500 text-white"
                    : "bg-white border border-slate-200 text-slate-400"
              }`}
            >
              {s < step ? <CheckCircle2 className="w-3 h-3" /> : s}
            </div>
          ))}
        </div>
        <p className="text-center text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">{stepLabels[step - 1]}</p>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4 pb-32 hide-scrollbar">
        {step === 1 && (
          <>
            <div className={`bg-gradient-to-br ${isAdult ? 'from-teal-50' : 'from-blue-50'} to-slate-50 rounded-3xl p-6 border border-slate-200 flex gap-4 overflow-hidden relative shadow-sm`}>
              <div className={`absolute right-0 top-0 bottom-0 w-32 ${isAdult ? 'bg-teal-100/50' : 'bg-blue-100/50'} blur-3xl rounded-full`}></div>
              <div className="w-16 h-16 bg-white rounded-2xl border border-slate-100 shadow-sm flex items-center justify-center shrink-0 z-10">
                <div className={`w-8 h-10 border-2 ${isAdult ? 'border-teal-200' : 'border-blue-200'} rounded-lg relative flex flex-col items-center pt-3 gap-1`}>
                  <div className={`absolute -top-1 w-4 h-2 border-2 ${isAdult ? 'border-teal-200' : 'border-blue-200'} rounded-sm bg-white`}></div>
                  <div className={`w-4 h-0.5 ${isAdult ? 'bg-teal-100' : 'bg-blue-100'} rounded-full`}></div>
                  <div className={`w-4 h-0.5 ${isAdult ? 'bg-teal-100' : 'bg-blue-100'} rounded-full`}></div>
                  <div className={`w-4 h-0.5 ${isAdult ? 'bg-teal-100' : 'bg-blue-100'} rounded-full`}></div>
                  <div className={`absolute -right-3 -bottom-3 w-8 h-8 ${isAdult ? 'bg-teal-500' : 'bg-blue-600'} rounded-full text-white flex items-center justify-center border-2 border-white shadow-sm`}>
                    <User className="w-4 h-4" />
                  </div>
                </div>
              </div>
              <div className="z-10">
                <h3 className="font-bold text-slate-900 text-sm leading-tight mb-2">Let's get to know {isAdult ? "you" : "the child"}.</h3>
                <p className="text-[11px] text-slate-600 leading-relaxed">Start with some basic information.</p>
              </div>
            </div>

            <div className="flex gap-3 mt-2">
              <div className={`w-14 h-14 bg-white border border-slate-200 rounded-xl flex items-center justify-center ${isAdult ? 'text-teal-600' : 'text-blue-600'} shadow-sm shrink-0`}>
                <User className="w-6 h-6" />
              </div>
              <div className={`flex-1 bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex flex-col justify-center focus-within:ring-2 ${isAdult ? 'focus-within:ring-teal-500' : 'focus-within:ring-blue-500'} focus-within:border-transparent transition-all`}>
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1 px-1">{isAdult ? "Your Name" : "Child Name"}</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={isAdult ? "Enter your full name" : "Enter child's full name"}
                  className="text-sm bg-transparent outline-none placeholder:text-slate-400 px-1 font-medium"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <div className={`w-14 h-14 bg-white border border-slate-200 rounded-xl flex items-center justify-center ${isAdult ? 'text-teal-600' : 'text-blue-600'} shadow-sm shrink-0`}>
                <Calendar className="w-6 h-6" />
              </div>
              <div className={`flex-1 bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex flex-col justify-center focus-within:ring-2 ${isAdult ? 'focus-within:ring-teal-500' : 'focus-within:ring-blue-500'} focus-within:border-transparent transition-all`}>
                <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1 px-1">{isAdult ? "Your Age" : "Child Age"}</label>
                <input
                  type="text"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="Enter age"
                  className="text-sm bg-transparent outline-none placeholder:text-slate-400 px-1 font-medium"
                />
              </div>
            </div>
          </>
        )}

        {step === 2 && (
          <>
            <div className={`bg-gradient-to-br ${isAdult ? 'from-teal-50' : 'from-blue-50'} to-slate-50 rounded-3xl p-6 border border-slate-200 relative overflow-hidden shadow-sm`}>
              <div className={`absolute right-0 top-0 bottom-0 w-32 ${isAdult ? 'bg-teal-100/50' : 'bg-blue-100/50'} blur-3xl rounded-full`}></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className={`w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center ${isAdult ? 'text-teal-600' : 'text-blue-600'}`}>
                  <Target className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Focus & Attention</h3>
                  <p className="text-[11px] text-slate-500">Understanding concentration patterns</p>
                </div>
              </div>
            </div>

            <SelectionRow
              label="Attention Span"
              desc={isAdult ? "How would you describe your focus level?" : "How would you describe the child's focus level?"}
              icon={Brain}
              value={focus}
              onChange={setFocus}
              options={[
                { id: "mild", label: "Mild", icon: CheckCircle2 },
                { id: "moderate", label: "Moderate", icon: CheckCircle2 },
                { id: "severe", label: "Severe", icon: CheckCircle2 },
              ]}
            />

            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Activity className="w-3 h-3" /> Common Signs
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Easily distracted", "Difficulty following instructions", "Poor task completion", "Frequent daydreaming", "Restlessness", "Forgetfulness"].map((sign) => (
                  <span key={sign} className="text-[10px] font-medium text-slate-600 bg-slate-50 border border-slate-200 px-2.5 py-1 rounded-full">
                    {sign}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            <div className={`bg-gradient-to-br ${isAdult ? 'from-teal-50' : 'from-blue-50'} to-slate-50 rounded-3xl p-6 border border-slate-200 relative overflow-hidden shadow-sm`}>
              <div className={`absolute right-0 top-0 bottom-0 w-32 ${isAdult ? 'bg-teal-100/50' : 'bg-blue-100/50'} blur-3xl rounded-full`}></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className={`w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center ${isAdult ? 'text-teal-600' : 'text-blue-600'}`}>
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Speech & Communication</h3>
                  <p className="text-[11px] text-slate-500">Evaluating language & expression</p>
                </div>
              </div>
            </div>

            <SelectionRow
              label="Speech Ability"
              desc={isAdult ? "How would you describe your speech ability?" : "How would you describe the child's speech ability?"}
              icon={MessageCircle}
              value={speech}
              onChange={setSpeech}
              options={[
                { id: "mild", label: "Mild", icon: CheckCircle2 },
                { id: "moderate", label: "Moderate", icon: CheckCircle2 },
                { id: "severe", label: "Severe", icon: CheckCircle2 },
              ]}
            />

            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 flex items-center gap-2">
                <Heart className="w-3 h-3" /> Support Strategies
              </h4>
              <div className="flex flex-wrap gap-2">
                {["Visual aids", "Simple language", "Praise attempts", "Speech therapy", "Social stories", "Peer modeling"].map((strategy) => (
                  <span key={strategy} className="text-[10px] font-medium text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
                    {strategy}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}

        {step === 4 && (
          <>
            <div className={`bg-gradient-to-br ${isAdult ? 'from-teal-50' : 'from-blue-50'} to-slate-50 rounded-3xl p-6 border border-slate-200 relative overflow-hidden shadow-sm`}>
              <div className={`absolute right-0 top-0 bottom-0 w-32 ${isAdult ? 'bg-teal-100/50' : 'bg-blue-100/50'} blur-3xl rounded-full`}></div>
              <div className="flex items-center gap-3 relative z-10">
                <div className={`w-12 h-12 rounded-2xl bg-white border border-slate-100 shadow-sm flex items-center justify-center ${isAdult ? 'text-teal-600' : 'text-blue-600'}`}>
                  <Moon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">Sleep & Routine</h3>
                  <p className="text-[11px] text-slate-500">Assessing daily patterns & rest</p>
                </div>
              </div>
            </div>

            <SelectionRow
              label="Sleep Quality"
              desc={isAdult ? "How is your sleep routine?" : "How is the child's sleep routine?"}
              icon={Clock}
              value={sleep}
              onChange={setSleep}
              options={[
                { id: "good", label: "Good", icon: Star },
                { id: "average", label: "Average", icon: Star },
                { id: "poor", label: "Poor", icon: Star },
              ]}
            />

            <SelectionRow
              label="Sensory Sensitivity"
              desc={isAdult ? "How sensitive are you to sensory input?" : "How sensitive is the child to sensory input?"}
              icon={Activity}
              value={sensory}
              onChange={setSensory}
              options={[
                { id: "mild", label: "Mild", icon: CheckCircle2 },
                { id: "moderate", label: "Moderate", icon: CheckCircle2 },
                { id: "severe", label: "Severe", icon: CheckCircle2 },
              ]}
            />

            <SelectionRow
              label="Social Interaction"
              desc={isAdult ? "How would you describe your social comfort?" : "How would you describe the child's social comfort?"}
              icon={Heart}
              value={social}
              onChange={setSocial}
              options={[
                { id: "mild", label: "Mild", icon: CheckCircle2 },
                { id: "moderate", label: "Moderate", icon: CheckCircle2 },
                { id: "severe", label: "Severe", icon: CheckCircle2 },
              ]}
            />
          </>
        )}

        {step === 5 && (
          <div className="flex flex-col gap-4">
            <div className={`bg-gradient-to-br ${isAdult ? 'from-teal-500 to-teal-400' : 'from-blue-600 to-blue-500'} rounded-3xl p-6 text-white relative overflow-hidden shadow-lg`}>
              <div className="absolute top-[-30px] right-[-30px] w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
              <div className="absolute bottom-[-50px] left-[-20px] w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
              <div className="relative z-10">
                <CheckCircle2 className="w-10 h-10 text-white/80 mb-3" />
                <h2 className="text-xl font-bold mb-1">Almost Done!</h2>
                <p className="text-sm text-white/80 font-medium">Review your assessment details below.</p>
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
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm mb-4">Assessment Summary</h3>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: "Focus", value: focus, icon: Target, color: "blue" },
                  { label: "Speech", value: speech, icon: MessageCircle, color: "teal" },
                  { label: "Sleep", value: sleep, icon: Moon, color: "indigo" },
                  { label: "Sensory", value: sensory, icon: Activity, color: "amber" },
                  { label: "Social", value: social, icon: Heart, color: "rose" },
                ].map((item) => (
                  <div key={item.label} className="p-3 bg-slate-50 rounded-xl flex items-center gap-2">
                    <div className={`w-8 h-8 rounded-lg bg-${item.color}-50 flex items-center justify-center text-${item.color}-600`}>
                      <item.icon className="w-4 h-4" />
                    </div>
                    <div>
                      <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">{item.label}</p>
                      <p className={`text-xs font-bold capitalize ${item.value ? "text-slate-800" : "text-slate-400"}`}>
                        {item.value || "Not set"}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <h3 className="font-bold text-slate-800 text-sm mb-3">What happens next?</h3>
              <ol className="flex flex-col gap-3">
                {[
                  "Personalized dashboard will be created",
                  "Activity recommendations based on assessment",
                  "Track progress over time with visual reports",
                  "Receive alerts and insights automatically",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className={`w-6 h-6 rounded-full ${isAdult ? 'bg-teal-100 text-teal-600' : 'bg-blue-100 text-blue-600'} flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5`}>
                      {i + 1}
                    </div>
                    <span className="text-xs text-slate-600 font-medium leading-relaxed">{item}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 w-full p-6 bg-white border-t border-slate-200 shadow-[0_-4px_24px_rgba(0,0,0,0.02)] z-20">
        <Button
          size="lg"
          disabled={!canProceed()}
          className={`w-full h-14 rounded-2xl shadow-lg text-base font-bold ${
            !canProceed()
              ? "bg-slate-300 cursor-not-allowed"
              : isAdult
                ? "bg-gradient-to-r from-teal-500 to-teal-400 shadow-teal-500/25 hover:shadow-teal-500/40"
                : "bg-gradient-to-r from-blue-600 to-blue-500 shadow-blue-600/25 hover:shadow-blue-600/40"
          }`}
          onClick={handleNext}
        >
          {step === totalSteps ? (
            <>Complete Setup <ArrowLeft className="w-5 h-5 rotate-180 ml-2" /></>
          ) : (
            <>Continue <ChevronRight className="w-5 h-5 ml-1" /></>
          )}
        </Button>
      </div>
    </div>
  );
}
