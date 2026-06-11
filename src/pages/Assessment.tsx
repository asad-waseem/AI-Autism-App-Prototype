import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, User, Calendar, Target, MessageCircle, Clock, CheckCircle2 } from "lucide-react";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

type Severity = "mild" | "moderate" | "severe" | null;
type Sleep = "good" | "average" | "poor" | null;

export default function AssessmentPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "parent";
  const isAdult = role === "adult";
  
  const [focus, setFocus] = useState<Severity>(null);
  const [speech, setSpeech] = useState<Severity>(null);
  const [sleep, setSleep] = useState<Sleep>(null);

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
                     ? (isAdult ? `border-teal-200 bg-teal-50 text-teal-700` : `border-blue-200 bg-blue-50 text-blue-700`)
                     : "border-slate-200 bg-white text-slate-600 hover:border-slate-300"
                 }`}
               >
                 <div className="flex items-center gap-1.5">
                    <opt.icon className={`w-3.5 h-3.5 ${isSelected ? (isAdult ? `text-teal-500` : `text-blue-500`) : "text-slate-400"}`} />
                    {opt.label}
                 </div>
                 <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${isSelected ? (isAdult ? `border-teal-500` : `border-blue-500`) : "border-slate-300"}`}>
                    {isSelected && <div className={`w-2 h-2 rounded-full ${isAdult ? `bg-teal-500` : `bg-blue-500`}`}></div>}
                 </div>
               </button>
             )
          })}
       </div>
    </div>
  );

  const handleNext = () => {
    if (isAdult) {
      navigate("/adult-dashboard");
    } else {
      navigate("/dashboard");
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 relative overflow-hidden">
      {/* Header section */}
      <div className="w-full pt-12 pb-4 px-6 bg-white shrink-0 relative z-10 sticky top-0 border-b border-slate-200">
         <div className="flex items-center justify-between mb-6">
           <button onClick={() => navigate(-1)} className="w-10 h-10 border border-slate-200 rounded-xl flex items-center justify-center text-slate-700 bg-white shadow-sm z-10 hover:bg-slate-50 transition-colors">
             <ArrowLeft className="w-5 h-5" />
           </button>
           <div className="text-center absolute left-0 right-0 pointer-events-none">
              <h2 className="text-xl font-bold tracking-tight text-slate-900">Assessment</h2>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Profile Setup</p>
           </div>
           <div className="w-10" />
         </div>

         {/* Stepper */}
         <div className="w-full flex items-center justify-between px-4 relative max-w-sm mx-auto">
            <div className="absolute left-8 right-8 top-1/2 -translate-y-1/2 h-px bg-slate-200 -z-10"></div>
            {[1, 2, 3, 4, 5].map((step) => (
              <div 
                key={step} 
                className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold transition-colors ${
                  step === 1 ? (isAdult ? "bg-teal-500 text-white shadow-sm ring-2 ring-teal-100 ring-offset-2" : "bg-blue-600 text-white shadow-sm ring-2 ring-blue-100 ring-offset-2") : "bg-white border border-slate-200 text-slate-400"
                }`}
              >
                {step}
              </div>
            ))}
         </div>
      </div>

      <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-4 pb-32 hide-scrollbar">
         {/* Info Card */}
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
               <h3 className="font-bold text-slate-900 text-sm leading-tight mb-2">Help us personalize the experience for you.</h3>
               <p className="text-[11px] text-slate-600 leading-relaxed">Provide a few details to get started.</p>
            </div>
         </div>

         {/* Form Fields */}
         <div className="flex gap-3 mt-2">
            <div className={`w-14 h-14 bg-white border border-slate-200 rounded-xl flex items-center justify-center ${isAdult ? 'text-teal-600' : 'text-blue-600'} shadow-sm shrink-0`}>
               <User className="w-6 h-6" />
            </div>
            <div className={`flex-1 bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex flex-col justify-center focus-within:ring-2 ${isAdult ? 'focus-within:ring-teal-500' : 'focus-within:ring-blue-500'} focus-within:border-transparent transition-all`}>
               <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1 px-1">{isAdult ? "Your Name" : "Child Name"}</label>
               <input type="text" placeholder={isAdult ? "Enter your full name" : "Enter child's full name"} className="text-sm bg-transparent outline-none placeholder:text-slate-400 px-1 font-medium" />
            </div>
         </div>

         <div className="flex gap-3">
            <div className={`w-14 h-14 bg-white border border-slate-200 rounded-xl flex items-center justify-center ${isAdult ? 'text-teal-600' : 'text-blue-600'} shadow-sm shrink-0`}>
               <Calendar className="w-6 h-6" />
            </div>
            <div className={`flex-1 bg-white border border-slate-200 rounded-xl p-3 shadow-sm flex flex-col justify-center focus-within:ring-2 ${isAdult ? 'focus-within:ring-teal-500' : 'focus-within:ring-blue-500'} focus-within:border-transparent transition-all`}>
               <label className="text-[10px] font-bold text-slate-700 uppercase tracking-widest mb-1 px-1">Age</label>
               <input type="text" placeholder="Enter age" className="text-sm bg-transparent outline-none placeholder:text-slate-400 px-1 font-medium" />
            </div>
         </div>

         {/* Selection Rows */}
         <SelectionRow 
           label="Focus Issues" 
           desc={isAdult ? "How would you describe your focus level?" : "How would you describe the focus level?"} 
           icon={Target}
           value={focus}
           onChange={setFocus}
           options={[
             { id: "mild", label: "Mild", icon: CheckCircle2 },
             { id: "moderate", label: "Moderate", icon: CheckCircle2 },
             { id: "severe", label: "Severe", icon: CheckCircle2 },
           ]} 
         />

         <SelectionRow 
           label="Speech Challenges" 
           desc={isAdult ? "How would you describe your speech ability?" : "How would you describe the speech ability?"} 
           icon={MessageCircle}
           value={speech}
           onChange={setSpeech}
           options={[
             { id: "mild", label: "Mild", icon: CheckCircle2 },
             { id: "moderate", label: "Moderate", icon: CheckCircle2 },
             { id: "severe", label: "Severe", icon: CheckCircle2 },
           ]} 
         />

         <SelectionRow 
           label="Sleep Pattern" 
           desc={isAdult ? "How is your sleep routine?" : "How is the child's sleep routine?"} 
           icon={Clock}
           value={sleep}
           onChange={setSleep}
           options={[
             { id: "good", label: "Good", icon: CheckCircle2 },
             { id: "average", label: "Average", icon: CheckCircle2 },
             { id: "poor", label: "Poor", icon: CheckCircle2 },
           ]} 
         />
      </div>

      <div className="absolute bottom-0 w-full p-6 bg-white border-t border-slate-200 shadow-[0_-4px_24px_rgba(0,0,0,0.02)] z-20">
         <Button 
           size="lg" 
           className={`w-full h-14 rounded-2xl shadow-lg text-base font-bold ${
             isAdult 
               ? "bg-gradient-to-r from-teal-500 to-teal-400 shadow-teal-500/25 hover:shadow-teal-500/40" 
               : "bg-gradient-to-r from-blue-600 to-blue-500 shadow-blue-600/25 hover:shadow-blue-600/40"
           }`}
           onClick={handleNext}
         >
            Complete Setup <ArrowLeft className="w-5 h-5 rotate-180 ml-2" />
         </Button>
      </div>
    </div>
  );
}
