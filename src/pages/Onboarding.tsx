import { useNavigate } from "react-router-dom";
import { Gamepad2, TrendingUp, Bell, BrainCircuit, Scan, ArrowLeft } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

export default function OnboardingPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-y-auto overflow-x-hidden relative hide-scrollbar">
      {/* Decorative Background Elements */}
      <div className="absolute top-[-10%] right-[-10%] w-[120%] h-[50vh] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 rounded-b-[6rem] -z-10 shadow-2xl overflow-hidden">
         <div className="absolute top-0 right-0 w-64 h-64 bg-white/30 rounded-full mix-blend-overlay blur-3xl animate-blob"></div>
         <div className="absolute bottom-0 left-[-50px] w-80 h-80 bg-blue-300/40 rounded-full mix-blend-overlay blur-3xl animate-blob animation-delay-2000"></div>
         <div className="absolute inset-0 bg-gradient-to-t from-blue-900/50 to-transparent"></div>
      </div>

      <div className="w-full flex justify-between items-center p-6 z-10">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <button className="px-4 py-1.5 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white font-bold text-xs uppercase tracking-widest transition-all shadow-sm" onClick={() => navigate("/role-select")}>
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-between pb-12 z-10 pt-4">
        <div className="relative w-full aspect-square max-h-[350px] flex items-center justify-center p-8 mt-4">
           {/* Abstract hero showcase */}
           <div className="relative w-full h-full flex items-center justify-center">
              <div className="absolute w-48 h-48 bg-white/10 backdrop-blur-xl border border-white/20 rounded-full flex items-center justify-center shadow-2xl shadow-blue-900/20">
                 <div className="absolute inset-0 rounded-full bg-gradient-to-b from-white/20 to-transparent pointer-events-none"></div>
              </div>
              
              <div className="flex gap-4 relative z-10 w-full justify-center">
                 <div className="w-[140px] h-[150px] bg-white rounded-3xl shadow-xl shadow-blue-900/10 border border-slate-100 flex flex-col items-center justify-center p-4 transform -rotate-12 translate-x-4 animate-blob">
                     <div className="w-10 h-10 rounded-2xl bg-teal-50 flex items-center justify-center text-teal-600 mb-3 shadow-inner">
                         <Scan className="w-5 h-5" />
                     </div>
                     <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1 text-center leading-tight">Focus Engine</span>
                     <div className="font-bold text-slate-800 text-2xl flex items-center gap-1">Active</div>
                 </div>
                 <div className="w-[140px] h-[150px] bg-white rounded-3xl shadow-xl shadow-blue-900/10 border border-slate-100 flex flex-col items-center justify-center p-4 transform rotate-6 -translate-y-4 animate-blob animation-delay-2000">
                     <div className="w-10 h-10 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-3 shadow-inner">
                         <BrainCircuit className="w-5 h-5" />
                     </div>
                     <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-1 text-center leading-tight">Speech Model</span>
                     <svg className="w-full h-10 text-blue-500" viewBox="0 0 100 50">
                        <path d="M0,25 Q10,5 20,25 T40,25 T60,25 T80,25 T100,25" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                     </svg>
                 </div>
              </div>
           </div>
        </div>

        <div className="px-8 mt-auto text-center w-full">
          <h2 className="text-[32px] leading-[1.1] font-bold text-slate-900 mb-4 px-2 tracking-tight">
             Smart Monitoring <br/>
             <span className="text-blue-600">for Better Growth</span>
          </h2>
          <p className="text-slate-500 text-[13px] leading-relaxed mb-8 font-medium">
             AI-powered insights, therapeutic games and real-time behavioral tracking designed for both parents and adults.
          </p>
        </div>

        <div className="flex justify-center gap-4 px-6 w-full mb-10 overflow-x-auto hide-scrollbar snap-x snap-mandatory">
           <div className="min-w-[120px] flex-1 bg-white rounded-[24px] p-5 shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center snap-center">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4 shadow-inner">
                 <Gamepad2 className="w-6 h-6" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 mb-1.5 leading-tight">Therapeutic Games</h3>
              <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Improve focus and cognitive abilities.</p>
           </div>
           
           <div className="min-w-[120px] flex-1 bg-white rounded-[24px] p-5 shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col items-center text-center snap-center">
              <div className="w-12 h-12 bg-teal-50 rounded-2xl flex items-center justify-center text-teal-600 mb-4 shadow-inner">
                 <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-xs font-bold text-slate-900 mb-1.5 leading-tight">Progress Tracking</h3>
              <p className="text-[10px] text-slate-400 font-medium leading-relaxed">Track daily routines and behavioral changes.</p>
           </div>
        </div>

        <div className="px-6 w-full flex flex-col items-center">
            <Button size="lg" className="w-full h-14 text-base font-bold rounded-2xl shadow-xl shadow-blue-600/20 bg-gradient-to-r from-blue-600 to-blue-500" onClick={() => navigate("/role-select")}>
              Get Started <span className="ml-2 font-normal">→</span>
            </Button>
            
            <div className="flex gap-2 justify-center mt-6">
              <div className="w-6 h-1.5 rounded-full bg-blue-600 shadow-sm shadow-blue-600/50 transition-all"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300 transition-all"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-slate-300 transition-all"></div>
            </div>
        </div>
      </div>
    </div>
  );
}
