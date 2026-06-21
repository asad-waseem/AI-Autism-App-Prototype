import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, Gamepad2, Bell, ArrowLeft, Brain, Heart, Award, Zap, BellRing, FileText } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [page, setPage] = useState(0);

  const slides = [
    {
      title: "Understand Your Child Better",
      subtitle: "AI-powered insights into behavior patterns, helping you track what matters most.",
      gradient: "from-blue-600 to-indigo-700",
      accent: "bg-blue-500",
      icon: Eye,
      bg: "https://images.unsplash.com/photo-1584822246736-f7e4e4ad2ec6?w=400&q=80",
      features: [
        { icon: Brain, label: "Behavior Tracking", desc: "Monitor daily patterns and routines", color: "blue" },
        { icon: Heart, label: "Emotional Insights", desc: "Understand emotional triggers and responses", color: "rose" },
      ],
    },
    {
      title: "Therapeutic Games That Adapt",
      subtitle: "Smart games that adjust difficulty based on your child's unique needs and progress.",
      gradient: "from-indigo-600 to-purple-700",
      accent: "bg-purple-500",
      icon: Gamepad2,
      bg: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?w=400&q=80",
      features: [
        { icon: Award, label: "Progress Tracking", desc: "Show achievements and milestones", color: "amber" },
        { icon: Zap, label: "Adaptive Difficulty", desc: "Games adjust to your child's level", color: "purple" },
      ],
    },
    {
      title: "Real-Time Alerts & Reports",
      subtitle: "Get instant notifications and detailed progress reports to stay informed every step of the way.",
      gradient: "from-teal-600 to-emerald-700",
      accent: "bg-emerald-500",
      icon: Bell,
      bg: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&q=80",
      features: [
        { icon: BellRing, label: "Instant Notifications", desc: "Real-time alerts for key behaviors", color: "teal" },
        { icon: FileText, label: "Detailed Reports", desc: "Weekly summaries with visual charts", color: "emerald" },
      ],
    },
  ];

  const slide = slides[page];

  const featureColors: Record<string, { bg: string; border: string; text: string }> = {
    blue: { bg: "bg-blue-50", border: "border-blue-100", text: "text-blue-600" },
    rose: { bg: "bg-rose-50", border: "border-rose-100", text: "text-rose-600" },
    amber: { bg: "bg-amber-50", border: "border-amber-100", text: "text-amber-600" },
    purple: { bg: "bg-purple-50", border: "border-purple-100", text: "text-purple-600" },
    teal: { bg: "bg-teal-50", border: "border-teal-100", text: "text-teal-600" },
    emerald: { bg: "bg-emerald-50", border: "border-emerald-100", text: "text-emerald-600" },
  };

  const handleNext = () => {
    if (page < slides.length - 1) {
      setPage(page + 1);
    } else {
      navigate("/role-select");
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-white overflow-hidden relative">
      <div className="w-full flex justify-between items-center px-6 pt-12 pb-2 z-10">
        <button onClick={() => navigate(-1)} className="w-9 h-9 border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <button className="text-xs font-semibold text-slate-400 hover:text-slate-600 transition-colors uppercase tracking-wider" onClick={() => navigate("/role-select")}>
          Skip
        </button>
      </div>

      <div className="flex-1 flex flex-col px-6 pb-8 overflow-hidden">
        <div className="relative w-full aspect-[3/2] rounded-3xl overflow-hidden mb-6 flex-shrink-0 bg-slate-100">
          <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${slide.bg})` }} />
          <div key={page} className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} opacity-80 transition-all duration-500`} />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 rounded-3xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center shadow-2xl">
              <slide.icon className="w-16 h-16 text-white drop-shadow-lg" />
            </div>
          </div>
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/30 to-transparent h-20" />
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <div className="flex items-center gap-2 mb-4">
            <div className="flex gap-1.5">
              {slides.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === page ? `w-8 ${slide.accent}` : "w-1.5 bg-slate-200"
                  }`}
                />
              ))}
            </div>
            <span className="text-[11px] font-semibold text-slate-400 ml-auto">
              {page + 1}/{slides.length}
            </span>
          </div>

          <h1 className="text-2xl font-semibold leading-tight text-slate-900 mb-2 tracking-tight">
            {slide.title}
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed font-medium mb-8">
            {slide.subtitle}
          </p>

          <div key={page} className="flex flex-col gap-3">
            {slide.features.map((feature, i) => {
              const colors = featureColors[feature.color];
              return (
                <div
                  key={i}
                  className="flex gap-3 animate-fadeInUp"
                  style={{ animationDelay: `${i * 120}ms` }}
                >
                  <div className={`w-10 h-10 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center ${colors.text} shrink-0`}>
                    <feature.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{feature.label}</p>
                    <p className="text-[11px] text-slate-400 font-medium">{feature.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="pt-4 pb-2">
          <Button
            size="lg"
            className={`w-full h-14 text-base font-bold rounded-2xl shadow-xl bg-gradient-to-r ${slide.gradient}`}
            onClick={handleNext}
          >
            {page < slides.length - 1 ? "Next" : "Get Started"}
            <span className="ml-2 font-normal">→</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
