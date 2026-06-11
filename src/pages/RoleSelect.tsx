import { useNavigate } from "react-router-dom";
import { Users, User, ShieldCheck, ChevronRight, Activity, Brain, Sparkles, ArrowLeft } from "lucide-react";

export default function RoleSelectPage() {
  const navigate = useNavigate();

  return (
    <div className="w-full h-full flex flex-col items-center bg-slate-50 relative overflow-y-auto overflow-x-hidden hide-scrollbar">
      {/* Decorative Background */}
      <div className="absolute top-0 w-full h-[40vh] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 rounded-b-[4rem] z-0 overflow-hidden shadow-xl shadow-blue-900/10">
        <div className="absolute top-0 left-0 w-full h-full opacity-30">
            <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/40 rounded-full mix-blend-overlay blur-3xl animate-blob"></div>
            <div className="absolute bottom-[-100px] left-[-50px] w-80 h-80 bg-blue-300/40 rounded-full mix-blend-overlay blur-3xl animate-blob animation-delay-2000"></div>
        </div>
      </div>
      
      <div className="w-full px-6 pt-6 z-10">
        <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </button>
      </div>
      <div className="z-10 w-full px-6 flex flex-col items-center -mt-4">
        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center shadow-2xl border border-white/20 text-white mb-8 relative">
           <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/10 to-transparent rounded-b-3xl"></div>
           <Users className="w-10 h-10 drop-shadow-lg" />
        </div>
        
        <h1 className="text-3xl font-bold tracking-tight text-white mb-3 text-center drop-shadow-md">Select Your Role</h1>
        <p className="text-blue-100 text-center text-sm px-4 mb-10 font-medium">
          Choose the option that best describes you. We'll personalize your experience.
        </p>
      </div>

      <div className="w-full px-6 flex-col flex gap-5 z-10">
        {/* Parent Role Card */}
        <button 
          onClick={() => navigate("/signup?role=parent")}
          className="w-full bg-white rounded-[2rem] p-5 border border-slate-100 shadow-lg shadow-slate-200/50 flex flex-col gap-4 text-left transition-all hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] group relative overflow-hidden"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-blue-50 rounded-full transition-transform group-hover:scale-150 duration-500 ease-out z-0"></div>
          
          <div className="flex items-center justify-between w-full relative z-10 border-b border-slate-100 pb-4">
             <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-md shadow-blue-200">
                    <Users className="w-6 h-6" />
                </div>
                <div>
                   <h3 className="text-lg font-bold text-slate-900 leading-tight">I am a Parent</h3>
                   <span className="text-[10px] font-bold text-blue-600 tracking-wider uppercase">Child Monitoring</span>
                </div>
             </div>
             <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex justify-center items-center group-hover:bg-blue-600 group-hover:text-white transition-colors shadow-inner">
               <ChevronRight className="w-5 h-5" />
             </div>
          </div>
          
          <p className="text-sm text-slate-500 leading-relaxed font-medium relative z-10 px-1">
             Monitor your child's behavior, track progress, get alerts, and access therapeutic games.
          </p>
        </button>

        {/* Child Role Card */}
        <button 
          onClick={() => navigate("/games")}
          className="w-full bg-white rounded-[2rem] p-5 border border-slate-100 shadow-lg shadow-slate-200/50 flex flex-col gap-4 text-left transition-all hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] group relative overflow-hidden"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-purple-50 rounded-full transition-transform group-hover:scale-150 duration-500 ease-out z-0"></div>
          
          <div className="flex items-center justify-between w-full relative z-10 border-b border-slate-100 pb-4">
             <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-500 rounded-2xl flex items-center justify-center text-white shadow-md shadow-purple-200">
                    <Sparkles className="w-6 h-6" />
                </div>
                <div>
                   <h3 className="text-lg font-bold text-slate-900 leading-tight">I am a Child</h3>
                   <span className="text-[10px] font-bold text-purple-600 tracking-wider uppercase">Play & Learn</span>
                </div>
             </div>
             <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex justify-center items-center group-hover:bg-purple-500 group-hover:text-white transition-colors shadow-inner">
               <ChevronRight className="w-5 h-5" />
             </div>
          </div>
          
          <p className="text-sm text-slate-500 leading-relaxed font-medium relative z-10 px-1">
             Play therapeutic games, solve puzzles, and learn new skills in a fun way!
          </p>
        </button>

        {/* Adult Role Card */}
        <button 
          onClick={() => navigate("/signup?role=adult")}
          className="w-full bg-white rounded-[2rem] p-5 border border-slate-100 shadow-lg shadow-slate-200/50 flex flex-col gap-4 text-left transition-all hover:shadow-xl hover:-translate-y-1 active:scale-[0.98] group relative overflow-hidden"
        >
          <div className="absolute -right-4 -top-4 w-24 h-24 bg-teal-50 rounded-full transition-transform group-hover:scale-150 duration-500 ease-out z-0"></div>
          
          <div className="flex items-center justify-between w-full relative z-10 border-b border-slate-100 pb-4">
             <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-teal-500 rounded-2xl flex items-center justify-center text-white shadow-md shadow-teal-200">
                    <User className="w-6 h-6" />
                </div>
                <div>
                   <h3 className="text-lg font-bold text-slate-900 leading-tight">I am an Adult</h3>
                   <span className="text-[10px] font-bold text-teal-600 tracking-wider uppercase">Self Management</span>
                </div>
             </div>
             <div className="w-10 h-10 rounded-full bg-slate-50 text-slate-400 flex justify-center items-center group-hover:bg-teal-500 group-hover:text-white transition-colors shadow-inner">
               <ChevronRight className="w-5 h-5" />
             </div>
          </div>
          
          <p className="text-sm text-slate-500 leading-relaxed font-medium relative z-10 px-1">
             Track your own routines, habits and progress with focus and speech games independently.
          </p>
        </button>
      </div>

      <div className="mt-auto pt-10 flex flex-col items-center z-10 w-full mb-8">
        <div className="flex items-center gap-2 text-slate-400 mb-2">
           <ShieldCheck className="w-4 h-4" />
           <span className="text-[11px] font-bold tracking-widest uppercase">Privacy First Approach</span>
        </div>
        <p className="text-slate-500 text-xs font-medium text-center opacity-80">All tracking data is securely synced<br/>to cloud models</p>
      </div>
    </div>
  );
}
