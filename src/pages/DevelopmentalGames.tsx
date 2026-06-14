import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Gamepad2, Search, ChevronRight, Star, Clock, Sparkles, Heart, Brain, Sun, Wind, Target, BookOpen, Shield } from "lucide-react";

type Game = {
  id: string;
  title: string;
  description: string;
  icon: any;
  color: string;
  gradient: string;
  category: string;
  difficulty: "Easy" | "Medium" | "Hard";
  duration: string;
  levels: number[];
};

const games: Game[] = [
  { id: "emotion-match", title: "Emotion Match", description: "Match facial expressions to emotions and build empathy skills.", icon: Heart, color: "text-rose-600", gradient: "from-rose-500 to-pink-400", category: "Social", difficulty: "Easy", duration: "10 min", levels: [1, 2] },
  { id: "focus-bubble", title: "Focus Bubble", description: "Pop bubbles with focused attention to improve concentration.", icon: Target, color: "text-blue-600", gradient: "from-blue-600 to-blue-400", category: "Focus", difficulty: "Easy", duration: "8 min", levels: [1, 2, 3] },
  { id: "my-daily-routine", title: "My Daily Routine", description: "Sequence daily activities in the correct order to build independence.", icon: Sun, color: "text-amber-600", gradient: "from-amber-500 to-orange-400", category: "Daily Living", difficulty: "Medium", duration: "12 min", levels: [1, 2] },
  { id: "breath-and-calm", title: "Breath and Calm", description: "Follow gentle breathing exercises with visual feedback to self-regulate.", icon: Wind, color: "text-teal-600", gradient: "from-teal-500 to-emerald-400", category: "Calming", difficulty: "Easy", duration: "5 min", levels: [1, 2, 3] },
  { id: "path-tracer", title: "Path Tracer", description: "Trace visual paths to improve fine motor control and coordination.", icon: Brain, color: "text-indigo-600", gradient: "from-indigo-500 to-blue-400", category: "Motor", difficulty: "Medium", duration: "10 min", levels: [1, 2] },
  { id: "story-choices", title: "Story Choices", description: "Choose story outcomes to develop social understanding and decision-making.", icon: BookOpen, color: "text-purple-600", gradient: "from-purple-500 to-violet-400", category: "Social", difficulty: "Hard", duration: "15 min", levels: [1] },
  { id: "safe-or-unsafe", title: "Safe or Unsafe", description: "Identify safe vs unsafe situations to build safety awareness.", icon: Shield, color: "text-emerald-600", gradient: "from-emerald-500 to-teal-400", category: "Safety", difficulty: "Medium", duration: "8 min", levels: [1, 2] },
];

const levelLabels: Record<string, string> = {
  "1": "Level 1 — Minimal Support",
  "2": "Level 2 — Substantial Support",
  "3": "Level 3 — Very Substantial Support",
};

const levelTheme: Record<string, string> = {
  "1": "emerald",
  "2": "amber",
  "3": "rose",
};

export default function DevelopmentalGamesPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const level = searchParams.get("level") || "1";

  const [searchQuery, setSearchQuery] = useState("");

  const levelNum = parseInt(level) || 1;
  const recommendedGames = games.filter((g) => g.levels.includes(levelNum));
  const otherGames = games.filter((g) => !g.levels.includes(levelNum));

  const filteredAll = [...recommendedGames, ...otherGames].filter((g) =>
    g.title.toLowerCase().includes(searchQuery.toLowerCase()) || g.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const lt = levelTheme[level] || "emerald";

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 px-6 pt-12 pb-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-white/20 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-blue-400/30 rounded-full mix-blend-overlay blur-3xl"></div>

        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-md">Developmental Games</h1>
            <p className="text-sm text-blue-200 font-medium">Therapeutic games for skill building</p>
          </div>
        </div>

        <div className="relative z-10 mt-2">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-blue-300" />
          <input
            type="text"
            placeholder="Search games..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-11 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl pl-10 pr-4 text-sm text-white placeholder-blue-300 outline-none focus:ring-2 focus:ring-white/30 transition-all"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto hide-scrollbar pb-6">
        {!searchQuery && (
          <div className={`px-5 pt-5 pb-3`}>
            <div className={`rounded-3xl p-4 border ${
              lt === "emerald" ? "bg-emerald-50 border-emerald-200" :
              lt === "amber" ? "bg-amber-50 border-amber-200" :
              "bg-rose-50 border-rose-200"
            }`}>
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center ${
                  lt === "emerald" ? "bg-emerald-100 border-emerald-200 text-emerald-600" :
                  lt === "amber" ? "bg-amber-100 border-amber-200 text-amber-600" :
                  "bg-rose-100 border-rose-200 text-rose-600"
                }`}>
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`text-sm font-bold ${
                    lt === "emerald" ? "text-emerald-800" : lt === "amber" ? "text-amber-800" : "text-rose-800"
                  }`}>Recommended for {levelLabels[level]}</h3>
                  <p className={`text-xs font-medium ${
                    lt === "emerald" ? "text-emerald-600" : lt === "amber" ? "text-amber-600" : "text-rose-600"
                  }`}>{recommendedGames.length} of {games.length} games match</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {recommendedGames.map((g) => (
                  <span key={g.id} className={`text-[10px] font-bold px-2.5 py-1 rounded-full border ${
                    lt === "emerald" ? "bg-emerald-100 text-emerald-700 border-emerald-200" :
                    lt === "amber" ? "bg-amber-100 text-amber-700 border-amber-200" :
                    "bg-rose-100 text-rose-700 border-rose-200"
                  }`}>{g.title}</span>
                ))}
              </div>
            </div>
          </div>
        )}

        {!searchQuery && recommendedGames.length > 0 && (
          <div className="px-5 pt-4 pb-2">
            <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <Sparkles className={`w-4 h-4 ${
                lt === "emerald" ? "text-emerald-500" : lt === "amber" ? "text-amber-500" : "text-rose-500"
              }`} /> Recommended for You
            </h2>
          </div>
        )}

        <div className="px-5 flex flex-col gap-4">
          {(searchQuery ? filteredAll : recommendedGames).length === 0 && searchQuery && (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <Gamepad2 className="w-16 h-16 mb-4 opacity-30" />
              <p className="text-sm font-medium">No games found</p>
              <p className="text-xs mt-1">Try a different search term</p>
            </div>
          )}

          {(searchQuery ? filteredAll : recommendedGames).map((game) => (
            <div key={game.id} onClick={() => navigate(`/game-session?id=${game.id}&level=${level}`)} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-all group active:scale-[0.98]">
              <div className={`bg-gradient-to-r ${game.gradient} px-5 py-4 relative overflow-hidden`}>
                <div className="absolute right-0 top-0 bottom-0 w-32 opacity-20">
                  <game.icon className="w-24 h-24 text-white -mr-6 -mt-4" />
                </div>
                <div className="flex items-center justify-between relative z-10">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center">
                      <game.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">{game.title}</h3>
                      <div className="flex items-center gap-2 text-[10px] text-white/80 font-bold uppercase tracking-wider mt-0.5">
                        <span>{game.category}</span>
                        <span>•</span>
                        <span>{game.duration}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`flex items-center gap-1 px-2.5 py-1 rounded-full backdrop-blur-sm border ${
                    lt === "emerald" ? "bg-emerald-400/30 border-emerald-400/40" :
                    lt === "amber" ? "bg-amber-400/30 border-amber-400/40" :
                    "bg-rose-400/30 border-rose-400/40"
                  }`}>
                    <Sparkles className={`w-3 h-3 ${
                      lt === "emerald" ? "text-emerald-200" : lt === "amber" ? "text-amber-200" : "text-rose-200"
                    }`} />
                    <span className={`text-[9px] font-bold uppercase tracking-wider ${
                      lt === "emerald" ? "text-emerald-100" : lt === "amber" ? "text-amber-100" : "text-rose-100"
                    }`}>L{game.levels.join("/L")}</span>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <p className="text-sm text-slate-600 font-medium leading-relaxed mb-3">{game.description}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                      <Star className="w-3.5 h-3.5 text-amber-400" /> {game.difficulty}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                      <Clock className="w-3.5 h-3.5" /> {game.duration}
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {!searchQuery && otherGames.length > 0 && (
          <>
            <div className="px-5 pt-6 pb-2">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <Gamepad2 className="w-4 h-4 text-slate-400" /> All Games
              </h2>
            </div>
            <div className="px-5 flex flex-col gap-4">
              {otherGames.map((game) => (
                <div key={game.id} onClick={() => navigate(`/game-session?id=${game.id}&level=${level}`)} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-all group active:scale-[0.98] opacity-70 hover:opacity-100">
                  <div className={`bg-gradient-to-r ${game.gradient} px-5 py-4 relative overflow-hidden`}>
                    <div className="absolute right-0 top-0 bottom-0 w-32 opacity-20">
                      <game.icon className="w-24 h-24 text-white -mr-6 -mt-4" />
                    </div>
                    <div className="flex items-center justify-between relative z-10">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl border border-white/30 flex items-center justify-center">
                          <game.icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-white">{game.title}</h3>
                          <div className="flex items-center gap-2 text-[10px] text-white/80 font-bold uppercase tracking-wider mt-0.5">
                            <span>{game.category}</span>
                            <span>•</span>
                            <span>{game.duration}</span>
                          </div>
                        </div>
                      </div>
                      <span className="text-[9px] font-bold text-white/60 uppercase tracking-wider bg-white/10 px-2 py-1 rounded-full border border-white/20">
                        L{game.levels.join("/L")}
                      </span>
                    </div>
                  </div>
                  <div className="p-4">
                    <p className="text-sm text-slate-600 font-medium leading-relaxed mb-3">{game.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                          <Star className="w-3.5 h-3.5 text-amber-400" /> {game.difficulty}
                        </div>
                        <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                          <Clock className="w-3.5 h-3.5" /> {game.duration}
                        </div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
