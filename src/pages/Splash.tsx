import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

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
      <div className="absolute top-0 w-full h-full pointer-events-none">
        <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
        <div className="absolute top-40 -left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-32 left-20 w-80 h-80 bg-blue-800 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-4000"></div>
      </div>

      <div className="flex flex-col items-center z-10 w-full px-8 backdrop-blur-sm mt-8">
        <img
          src="/logo/logo_presentation-removebg-preview.png"
          alt="AI Autism Monitoring"
          className="w-36 h-36 object-contain mb-6 drop-shadow-2xl"
        />
        <h1 className="text-[32px] leading-tight font-bold tracking-tight mb-3 text-white drop-shadow-md text-center px-4">
          AI Autism Monitoring & Therapy System
        </h1>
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
