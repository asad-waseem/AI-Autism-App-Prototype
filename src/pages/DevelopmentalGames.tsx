import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Gamepad2, Brain, MessageCircle, Eye, Puzzle, Palette, Music, Star, Zap, Clock, Search, ChevronRight, Star as StarIcon, TrendingUp, Sparkles, Target } from "lucide-react";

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
  completed: number;
  total: number;
  popular: boolean;
};

const games: Game[] = [
  { id: "focus-flow", title: "Focus Flow", description: "Train concentration through engaging visual tracking exercises.", icon: Target, color: "text-teal-600", gradient: "from-teal-500 to-emerald-400", category: "Focus", difficulty: "Medium", duration: "15 min", completed: 8, total: 12, popular: true },
  { id: "speech-match", title: "Speech Match", description: "Improve articulation with sound repetition and matching games.", icon: MessageCircle, color: "text-blue-600", gradient: "from-blue-600 to-blue-400", category: "Speech", difficulty: "Easy", duration: "10 min", completed: 5, total: 10, popular: true },
  { id: "memory-cards", title: "Memory Cards", description: "Boost working memory with fun card matching challenges.", icon: Brain, color: "text-purple-600", gradient: "from-purple-500 to-violet-400", category: "Cognitive", difficulty: "Medium", duration: "12 min", completed: 12, total: 15, popular: false },
  { id: "eye-track", title: "Eye Track", description: "Follow moving objects to enhance visual tracking skills.", icon: Eye, color: "text-indigo-600", gradient: "from-indigo-500 to-blue-400", category: "Visual", difficulty: "Easy", duration: "8 min", completed: 3, total: 8, popular: false },
  { id: "puzzle-time", title: "Puzzle Time", description: "Solve shape and pattern puzzles to develop problem-solving.", icon: Puzzle, color: "text-amber-600", gradient: "from-amber-500 to-orange-400", category: "Cognitive", difficulty: "Hard", duration: "20 min", completed: 2, total: 6, popular: false },
  { id: "color-splash", title: "Color Splash", description: "Identify and sort colors in a fun interactive environment.", icon: Palette, color: "text-rose-600", gradient: "from-rose-500 to-pink-400", category: "Sensory", difficulty: "Easy", duration: "10 min", completed: 9, total: 10, popular: true },
  { id: "rhythm-beat", title: "Rhythm Beat", description: "Follow musical patterns to improve auditory processing.", icon: Music, color: "text-emerald-600", gradient: "from-emerald-500 to-teal-400", category: "Sensory", difficulty: "Medium", duration: "15 min", completed: 4, total: 8, popular: false },
  { id: "shape-sorter", title: "Shape Sorter", description: "Sort geometric shapes by size, color, and pattern attributes.", icon: Puzzle, color: "text-cyan-600", gradient: "from-cyan-500 to-blue-400", category: "Cognitive", difficulty: "Easy", duration: "8 min", completed: 6, total: 8, popular: false },
];

const categories = ["All", "Focus", "Speech", "Cognitive", "Visual", "Sensory"];

export default function DevelopmentalGamesPage() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredGames = games.filter(g => {
    const matchesSearch = g.title.toLowerCase().includes(searchQuery.toLowerCase()) || g.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = category === "All" || g.category === category;
    return matchesSearch && matchesCategory;
  });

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

      <div className="flex-1 overflow-y-auto hide-scrollbar">
        <div className="sticky top-0 bg-slate-50 z-20 pt-4 pb-2 px-5">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar snap-x">
            {categories.map((cat) => (
              <button key={cat} onClick={() => setCategory(cat)} className={`snap-start shrink-0 px-4 py-2 rounded-xl text-[11px] font-bold transition-all uppercase tracking-wider ${category === cat ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-100"}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="px-5 pb-6 flex flex-col gap-4">
          {filteredGames.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-slate-400">
              <Gamepad2 className="w-16 h-16 mb-4 opacity-30" />
              <p className="text-sm font-medium">No games found</p>
              <p className="text-xs mt-1">Try a different category or search term</p>
            </div>
          ) : (
            filteredGames.map((game) => (
              <div key={game.id} onClick={() => navigate(`/game-session?id=${game.id}`)} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden cursor-pointer hover:shadow-md transition-all group active:scale-[0.98]">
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
                    {game.popular && (
                      <div className="flex items-center gap-1 bg-yellow-400/30 border border-yellow-400/40 px-2.5 py-1 rounded-full backdrop-blur-sm">
                        <Sparkles className="w-3 h-3 text-yellow-200" />
                        <span className="text-[9px] font-bold text-yellow-100 uppercase tracking-wider">Popular</span>
                      </div>
                    )}
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-slate-600 font-medium leading-relaxed mb-3">{game.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                        <Star className="w-3.5 h-3.5 text-amber-400" />
                        {game.difficulty}
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-bold text-slate-500">
                        <Clock className="w-3.5 h-3.5" />
                        {game.duration}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-slate-400">{game.completed}/{game.total}</span>
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full bg-blue-500 rounded-full" style={{ width: `${(game.completed / game.total) * 100}%` }}></div>
                      </div>
                      <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-500 transition-colors" />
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
