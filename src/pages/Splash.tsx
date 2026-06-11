import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { BrainCircuit, Activity, User, Heart } from "lucide-react";

export default function SplashPage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => navigate("/onboarding"), 200);
          return 100;
        }
        return prev + 5;
      });
    }, 50);

    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-between text-white bg-gradient-to-br from-blue-700 via-blue-600 to-[#0f172a] pb-12 pt-32 relative overflow-hidden">
      {/* Decorative background shapes */}
      <div className="absolute top-0 w-full h-full pointer-events-none">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-40 -left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-20 w-80 h-80 bg-blue-800 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <div className="flex flex-col items-center z-10 w-full px-8 backdrop-blur-sm mt-8">
        <div className="w-28 h-28 bg-white/10 backdrop-blur-md border border-white/20 rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl relative">
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-white/10 to-transparent rounded-b-[2rem]"></div>
          <BrainCircuit className="w-14 h-14 text-white drop-shadow-xl" strokeWidth={1.5} />
        </div>
        <h1 className="text-[40px] leading-tight font-bold tracking-tight mb-3 text-white drop-shadow-md">
           Neuro<span className="text-blue-300">Track</span>
        </h1>
        <p className="text-blue-100/90 font-medium tracking-wide text-sm uppercase letter-spacing-2">Smart Monitoring System</p>
      </div>

      <div className="w-full px-12 z-10 mt-auto flex flex-col items-center backdrop-blur-sm">
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden shadow-inner mb-4">
          <div 
            className="h-full bg-gradient-to-r from-blue-300 to-white transition-all duration-75 block rounded-full" 
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-blue-100/70 font-medium text-[11px] tracking-widest uppercase animate-pulse">Initializing AI Core</p>
      </div>
    </div>
  );
}
