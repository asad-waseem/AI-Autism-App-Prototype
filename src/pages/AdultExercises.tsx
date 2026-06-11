import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Brain, MessageCircle, Target, Eye, Ear, Wind, Sparkles, Heart, Book, Pen, Mic, Volume2, Search, ChevronRight, Star, Clock, Zap, Users, Quote } from "lucide-react";

type Exercise = {
  id: string;
  title: string;
  description: string;
  icon: any;
  gradient: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  sessions: number;
  totalSessions: number;
};

const exercises: Exercise[] = [
  { id: "deep-focus", title: "Deep Focus Training", description: "Build sustained attention with timed focus exercises.", icon: Brain, gradient: "from-teal-500 to-emerald-400", category: "Focus", difficulty: "Intermediate", duration: "25 min", sessions: 8, totalSessions: 12 },
  { id: "articulation", title: "Articulation Practice", description: "Improve speech clarity with targeted sound exercises.", icon: Mic, gradient: "from-blue-600 to-blue-400", category: "Speech", difficulty: "Beginner", duration: "15 min", sessions: 5, totalSessions: 10 },
  { id: "mindfulness", title: "Mindfulness Meditation", description: "Guided breathing and awareness exercises for calm.", icon: Wind, gradient: "from-purple-500 to-violet-400", category: "Wellness", difficulty: "Beginner", duration: "10 min", sessions: 12, totalSessions: 15 },
  { id: "visual-tracking", title: "Visual Tracking", description: "Eye exercises to improve visual focus and coordination.", icon: Eye, gradient: "from-indigo-500 to-blue-400", category: "Visual", difficulty: "Intermediate", duration: "12 min", sessions: 3, totalSessions: 8 },
  { id: "active-listening", title: "Active Listening", description: "Sharpen auditory processing through focused listening.", icon: Ear, gradient: "from-amber-500 to-orange-400", category: "Speech", difficulty: "Intermediate", duration: "20 min", sessions: 6, totalSessions: 10 },
  { id: "cognitive-flex", title: "Cognitive Flexibility", description: "Brain training to improve mental agility and adaptation.", icon: Brain, gradient: "from-rose-500 to-pink-400", category: "Focus", difficulty: "Advanced", duration: "20 min", sessions: 2, totalSessions: 8 },
  { id: "journaling", title: "Guided Journaling", description: "Express thoughts and feelings with structured prompts.", icon: Pen, gradient: "from-teal-500 to-cyan-400", category: "Wellness", difficulty: "Beginner", duration: "15 min", sessions: 9, totalSessions: 10 },
  { id: "social-scenarios", title: "Social Scenarios", description: "Practice social interactions through role-play exercises.", icon: Users, gradient: "from-green-500 to-emerald-400", category: "Social", difficulty: "Advanced", duration: "25 min", sessions: 4, totalSessions: 10 },
];

const categories = ["All", "Focus", "Speech", "Wellness", "Visual", "Social"];

export default function AdultExercisesPage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = exercises.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) || e.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === "All" || e.category === category;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-teal-700 via-teal-600 to-emerald-800 px-6 pt-12 pb-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-white/20 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-teal-300/30 rounded-full mix-blend-overlay blur-3xl"></div>

        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-md">Exercises</h1>
            <p className="text-sm text-teal-200 font-medium">Therapeutic activities for skill building</p>
          </div>
        </div>

        <div className="relative z-10 mt-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-teal-300" />
          <input type="text" placeholder="Search exercises..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full h-11 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl pl-10 pr-4 text-sm text-white placeholder-teal-300 outline-none focus:ring-2 focus:ring-white/30 transition-all" />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="sticky top-0 bg-slate-50 z-20 pt-4 pb-2 px-5">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar snap-x">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className={`snap-start shrink-0 px-4 py-2 rounded-xl text-[11px] font-bold transition-all uppercase tracking-wider ${category === cat ? "bg-teal-600 text-white shadow-lg shadow-teal-600/25" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-100"}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 pb-6 flex flex-col gap-4">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <Sparkles className="w-16 h-16 mb-4 opacity-30" />
              <p className="text-sm font-medium">No exercises found</p>
              <p className="text-xs mt-1">Try a different category or search term</p>
            </div>
          ) : (
            filtered.map((ex) => (
              <div key={ex.id} onClick={() => navigate(`/adult-exercise-session?id=${ex.id}`)} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-all group active:scale-[0.98]">
                <div className={`bg-gradient-to-r ${ex.gradient} px-5 py-4 relative overflow-hidden`}>
                  <div className="absolute right-0 top-0 bottom-0 w-32 opacity-20">
                    <ex.icon className="w-24 h-24 text-white -mr-6 -mt-4" />
                  </div>
                  <div className="flex items-center justify-between relative z-10">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center">
                        <ex.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white">{ex.title}</h3>
                        <div className="flex items-center gap-2 text-[10px] text-white/80 font-bold uppercase tracking-wider mt-0.5">
                          <span>{ex.category}</span>
                          <span>•</span>
                          <span>{ex.duration}</span>
                          <span>•</span>
                          <span>{ex.difficulty}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-slate-600 font-medium leading-relaxed mb-3">{ex.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                        <Star className="w-3.5 h-3.5 text-amber-400" />
                        {ex.difficulty}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                        <Clock className="w-3.5 h-3.5" />
                        {ex.duration}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-400">{ex.sessions}/{ex.totalSessions}</span>
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-teal-500 rounded-full" style={{ width: `${(ex.sessions / ex.totalSessions) * 100}%` }}></div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-teal-500 transition-colors" />
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
