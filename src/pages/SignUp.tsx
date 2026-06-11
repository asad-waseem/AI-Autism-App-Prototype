import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, User, Mail, Phone, Lock, Eye, ShieldCheck, CheckCircle2 } from "lucide-react";
import { Input } from "@/src/components/ui/Input";
import { Button } from "@/src/components/ui/Button";

export default function SignUpPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const role = searchParams.get("role") || "parent";
  const isAdult = role === "adult";

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-y-auto overflow-x-hidden hide-scrollbar">
      {/* Header section with illustrations bg */}
      <div className="relative pt-12 pb-6 px-6 bg-white border-b border-slate-200 overflow-hidden shadow-sm">
         <div className={`absolute top-0 right-0 w-64 h-64 ${isAdult ? 'bg-teal-50' : 'bg-blue-50'} rounded-full blur-3xl opacity-60 translate-x-10 -translate-y-10`}></div>
         <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white rounded-2xl border border-slate-200 flex items-center justify-center shadow-sm mb-6 relative z-10 text-slate-700 hover:bg-slate-50 transition-colors">
           <ArrowLeft className="w-5 h-5" />
         </button>
         
         <div className="flex items-center gap-3 mb-4 relative z-10">
           <div className={`w-12 h-12 rounded-2xl ${isAdult ? 'bg-teal-500 shadow-teal-200' : 'bg-blue-600 shadow-blue-200'} flex items-center justify-center text-white shadow-lg`}>
             {/* Brain icon representation */}
             <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-7 h-7">
                <path d="M12 4c-4.4 0-8 3.6-8 8s3.6 8 8 8 8-3.6 8-8-3.6-8-8-8z" />
                <path d="M12 4v16" />
                <path d="M4 12h16" />
             </svg>
           </div>
           <div>
             <h2 className="text-2xl font-bold tracking-tight text-slate-900 leading-none mb-1">NeuroTrack <sup className={`text-[10px] ${isAdult ? 'text-teal-600' : 'text-blue-600'} bg-slate-100 px-1.5 py-0.5 rounded-full ml-0.5`}>AI</sup></h2>
             <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase">Smart Monitoring System</p>
           </div>
         </div>
         
         <h1 className="text-[28px] font-bold tracking-tight text-slate-900 mb-2 relative z-10">Create Your Account</h1>
         <p className="text-slate-500 text-sm relative z-10 max-w-[250px] font-medium leading-relaxed">
           Join NeuroTrack AI and start your journey towards better growth.
         </p>
         
         {/* Abstract Illustration side */}
         <div className="absolute right-0 bottom-4 w-32 h-32 opacity-10 pointer-events-none">
             {/* decorative */}
             <ShieldCheck className={`w-full h-full ${isAdult ? 'text-teal-600' : 'text-blue-600'}`} />
         </div>
      </div>

      <div className="flex-1 p-6 flex flex-col gap-5 bg-slate-50 pb-12">
         <div className="flex flex-col gap-4">
            <Input icon={<User className="w-5 h-5 text-slate-500" />} placeholder="Full Name" />
            <Input icon={<Mail className="w-5 h-5 text-slate-500" />} placeholder="Email Address" type="email" />
            
            <div className="flex gap-3">
              <div className="w-[100px] relative">
                <Input placeholder="+1" className="pl-4 font-medium" />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400">
                    <svg width="12" height="8" viewBox="0 0 12 8" fill="none"><path d="M1 1.5L6 6.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
              </div>
              <div className="flex-1">
                <Input icon={<Phone className="w-5 h-5 text-slate-500" />} placeholder="Phone Number" type="tel" />
              </div>
            </div>

            <div className="relative">
              <Input icon={<Lock className="w-5 h-5 text-slate-500" />} placeholder="Create Password" type="password" />
              <button className={`absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 focus:outline-none focus-visible:ring-2 ${isAdult ? 'focus-visible:ring-teal-500' : 'focus-visible:ring-blue-500'} rounded p-1`}>
                 <Eye className="w-5 h-5" />
              </button>
            </div>

            <div className="relative">
              <Input icon={<Lock className="w-5 h-5 text-slate-500" />} placeholder="Confirm Password" type="password" />
              <button className={`absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 focus:outline-none focus-visible:ring-2 ${isAdult ? 'focus-visible:ring-teal-500' : 'focus-visible:ring-blue-500'} rounded p-1`}>
                 <Eye className="w-5 h-5" />
              </button>
            </div>
         </div>

         <div className={`${isAdult ? 'bg-teal-50/50 border-teal-100' : 'bg-blue-50/50 border-blue-100'} rounded-[1.5rem] p-5 flex gap-4 border`}>
            <div className={`${isAdult ? 'text-teal-600' : 'text-blue-600'} mt-0.5 shrink-0`}>
               <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
               <p className={`font-bold ${isAdult ? 'text-teal-900' : 'text-blue-900'} text-sm mb-3`}>Password must contain:</p>
               <div className={`grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-2 text-[11px] font-semibold ${isAdult ? 'text-teal-700' : 'text-blue-700'}`}>
                  <div className="flex items-center gap-2"><CheckCircle2 className={`w-4 h-4 ${isAdult ? 'text-teal-500' : 'text-blue-500'}`} /> At least 8 characters</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className={`w-4 h-4 ${isAdult ? 'text-teal-500' : 'text-blue-500'}`} /> One number</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className={`w-4 h-4 ${isAdult ? 'text-teal-500' : 'text-blue-500'}`} /> One uppercase letter</div>
                  <div className="flex items-center gap-2"><CheckCircle2 className={`w-4 h-4 ${isAdult ? 'text-teal-500' : 'text-blue-500'}`} /> One special character</div>
               </div>
            </div>
         </div>

         <label className="flex items-start gap-3 mt-2 cursor-pointer group px-1">
            <input type="checkbox" className={`mt-1 flex-shrink-0 w-4 h-4 rounded ${isAdult ? 'text-teal-600 focus:ring-teal-500' : 'text-blue-600 focus:ring-blue-500'} border-slate-300 transition-colors`} />
            <span className="text-xs text-slate-500 font-medium leading-relaxed group-hover:text-slate-700 transition-colors">
              I agree to the <span className={`${isAdult ? 'text-teal-600' : 'text-blue-600'} font-bold hover:underline`}>Terms of Service</span> and <span className={`${isAdult ? 'text-teal-600' : 'text-blue-600'} font-bold hover:underline`}>Privacy Policy</span>
            </span>
         </label>

         <Button 
           size="lg" 
           className={`w-full mt-2 h-14 rounded-2xl shadow-lg text-base font-bold transition-all ${
             isAdult 
              ? 'bg-gradient-to-r from-teal-500 to-teal-400 shadow-teal-500/25 hover:shadow-teal-500/40' 
              : 'bg-gradient-to-r from-blue-600 to-blue-500 shadow-blue-600/25 hover:shadow-blue-600/40'
           }`} 
           onClick={() => navigate(`/assessment?role=${role}`)}
         >
            Next Step <ArrowLeft className="w-5 h-5 rotate-180 ml-2" />
         </Button>
         
         <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-slate-200"></div>
            <span className="text-xs text-slate-400 font-medium uppercase">OR</span>
            <div className="flex-1 h-px bg-slate-200"></div>
         </div>

         <div className="flex gap-4">
            <Button variant="outline" className="flex-1 h-12 rounded-[16px] text-xs font-semibold text-slate-700 gap-2">
               <svg className="w-4 h-4" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/><path d="M1 1h22v22H1z" fill="none"/></svg>
               Google
            </Button>
            <Button variant="outline" className="flex-1 h-12 rounded-[16px] text-xs font-semibold text-slate-700 gap-2">
               <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12c0-5.523-4.477-10-10-10z"/></svg>
               Apple
            </Button>
         </div>
         
         <p className="text-center text-xs text-slate-500 mt-4 pb-8">
            Already have an account? <span className="text-blue-600 font-bold">Log In</span>
         </p>
      </div>
    </div>
  );
}
