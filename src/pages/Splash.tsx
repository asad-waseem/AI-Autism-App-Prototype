import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function SplashPage() {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(0);
  const [fadeIn, setFadeIn] = useState(false);

  useEffect(() => {
    setFadeIn(true);
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => navigate("/onboarding"), 300);
          return 100;
        }
        return prev + 4;
      });
    }, 60);
    return () => clearInterval(timer);
  }, [navigate]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-between text-white bg-slate-950 pb-14 pt-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-600/20 via-slate-950 to-slate-950" />
      <div className="absolute top-[-120px] right-[-120px] w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-100px] left-[-100px] w-[350px] h-[350px] bg-indigo-500/10 rounded-full blur-[120px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[200px] bg-blue-400/5 rounded-full blur-[80px]" />

      <div className={`flex flex-col items-center z-10 px-8 mt-8 transition-all duration-1000 ${fadeIn ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}>
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-blue-500/20 rounded-full blur-3xl scale-150 animate-pulse" />
          <div className="relative w-32 h-32 rounded-full bg-gradient-to-b from-slate-800 to-slate-900 p-[3px] shadow-2xl shadow-blue-500/20">
            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center overflow-hidden">
              <img
                src="/logo/logo_presentation-removebg-preview.png"
                alt="AI Autism Monitoring"
                className="w-28 h-28 object-contain drop-shadow-xl"
              />
            </div>
          </div>
        </div>

        <h1 className="text-[30px] leading-tight font-bold tracking-tight mb-2 text-center px-2">
          <span className="bg-gradient-to-r from-white via-blue-200 to-white bg-clip-text text-transparent">
            AI Autism Monitoring
          </span>
        </h1>
        <p className="text-blue-300/60 text-sm font-medium tracking-wide text-center">
          Therapy & Support System
        </p>

        <div className="flex items-center gap-1.5 mt-5">
          <div className={`w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce`} style={{ animationDelay: "0ms" }} />
          <div className={`w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce`} style={{ animationDelay: "150ms" }} />
          <div className={`w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce`} style={{ animationDelay: "300ms" }} />
        </div>
      </div>

      <div className="w-full px-12 z-10 flex flex-col items-center">
        <div className="w-full max-w-[200px] h-[3px] bg-slate-800 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-gradient-to-r from-blue-500 to-indigo-400 transition-all duration-100 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-slate-600 font-mono text-[10px] tracking-[0.2em] uppercase">
          {progress < 30 ? "Loading" : progress < 60 ? "Initializing" : progress < 90 ? "Preparing" : "Almost ready"}...
        </p>
      </div>
    </div>
  );
}
