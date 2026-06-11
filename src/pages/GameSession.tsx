import { useState, useEffect, useCallback } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft, Clock, Star, Heart, Zap, Target, CheckCircle2, XCircle, RefreshCw, Pause, Play, Trophy, Home, RotateCcw, TrendingUp } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

const gameData: Record<string, { title: string; color: string; gradient: string; emoji: string }> = {
  "focus-flow": { title: "Focus Flow", color: "text-teal-600", gradient: "from-teal-500 to-emerald-400", emoji: "🎯" },
  "speech-match": { title: "Speech Match", color: "text-blue-600", gradient: "from-blue-600 to-blue-400", emoji: "🗣️" },
  "memory-cards": { title: "Memory Cards", color: "text-purple-600", gradient: "from-purple-500 to-violet-400", emoji: "🧠" },
  "eye-track": { title: "Eye Track", color: "text-indigo-600", gradient: "from-indigo-500 to-blue-400", emoji: "👁️" },
  "puzzle-time": { title: "Puzzle Time", color: "text-amber-600", gradient: "from-amber-500 to-orange-400", emoji: "🧩" },
  "color-splash": { title: "Color Splash", color: "text-rose-600", gradient: "from-rose-500 to-pink-400", emoji: "🎨" },
  "rhythm-beat": { title: "Rhythm Beat", color: "text-emerald-600", gradient: "from-emerald-500 to-teal-400", emoji: "🎵" },
  "shape-sorter": { title: "Shape Sorter", color: "text-cyan-600", gradient: "from-cyan-500 to-blue-400", emoji: "🔷" },
};

const sampleQuestions = [
  { id: 1, prompt: "Which shape comes next in the pattern?", options: ["Circle", "Square", "Triangle", "Star"], correct: 1, emoji: "🔵🟦🔵___" },
  { id: 2, prompt: "Find the matching pair:", options: ["A-A", "B-C", "D-D", "E-F"], correct: 0, emoji: "🔄" },
  { id: 3, prompt: "What color is the sky on a clear day?", options: ["Red", "Blue", "Green", "Yellow"], correct: 1, emoji: "☀️" },
  { id: 4, prompt: "Count the objects: ★ ★ ★ ★ ★", options: ["3", "4", "5", "6"], correct: 2, emoji: "⭐" },
  { id: 5, prompt: "Which word starts with the letter 'A'?", options: ["Ball", "Apple", "Cat", "Dog"], correct: 1, emoji: "🔤" },
  { id: 6, prompt: "Complete the pattern: 2, 4, 6, __", options: ["7", "8", "9", "10"], correct: 1, emoji: "🔢" },
  { id: 7, prompt: "Which animal says 'Moo'?", options: ["Dog", "Cat", "Cow", "Sheep"], correct: 2, emoji: "🐄" },
  { id: 8, prompt: "What shape has 4 equal sides?", options: ["Circle", "Triangle", "Rectangle", "Square"], correct: 3, emoji: "⬛" },
];

export default function GameSessionPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const gameId = searchParams.get("id") || "focus-flow";
  const game = gameData[gameId] || gameData["focus-flow"];

  const [phase, setPhase] = useState<"intro" | "playing" | "complete">("intro");
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [combo, setCombo] = useState(0);

  const question = sampleQuestions[questionIndex % sampleQuestions.length];
  const totalQuestions = 8;

  const handleAnswer = (index: number) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    const correct = index === question.correct;
    setIsCorrect(correct);
    if (correct) {
      const comboBonus = Math.floor(combo / 3) * 5;
      setScore(s => s + 10 + comboBonus);
      setCombo(c => c + 1);
    } else {
      setLives(l => l - 1);
      setCombo(0);
    }
    setTimeout(() => {
      if (questionIndex + 1 >= totalQuestions || lives - (correct ? 0 : 1) <= 0) {
        setPhase("complete");
      } else {
        setQuestionIndex(i => i + 1);
        setSelectedAnswer(null);
        setIsCorrect(null);
        setTimeLeft(30);
      }
    }, 1200);
  };

  useEffect(() => {
    if (phase !== "playing" || isPaused) return;
    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          setLives(l => l - 1);
          setCombo(0);
          if (questionIndex + 1 >= totalQuestions || lives - 1 <= 0) {
            setPhase("complete");
            return 0;
          }
          setQuestionIndex(i => i + 1);
          setSelectedAnswer(null);
          setIsCorrect(null);
          return 30;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [phase, isPaused, questionIndex, lives]);

  const startGame = () => {
    setPhase("playing");
    setQuestionIndex(0);
    setScore(0);
    setLives(3);
    setTimeLeft(30);
    setCombo(0);
    setSelectedAnswer(null);
    setIsCorrect(null);
  };

  if (phase === "intro") {
    return (
      <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className={`bg-gradient-to-br ${game.gradient} w-28 h-28 rounded-[2rem] flex items-center justify-center shadow-2xl mb-8`}>
            <span className="text-5xl">{game.emoji}</span>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2 text-center">{game.title}</h1>
          <p className="text-slate-500 text-sm text-center font-medium mb-8 max-w-xs">Complete challenges to earn stars and build your skills!</p>
          <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm w-full max-w-sm mb-8">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-sm font-bold text-slate-600"><Star className="w-4 h-4 text-amber-400" /> {totalQuestions} Questions</div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-600"><Heart className="w-4 h-4 text-rose-400" /> 3 Lives</div>
              <div className="flex items-center gap-2 text-sm font-bold text-slate-600"><Clock className="w-4 h-4 text-blue-400" /> 30s Each</div>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-blue-500 to-teal-400 rounded-full" style={{ width: `${(score / (totalQuestions * 10)) * 100}%` }}></div>
            </div>
          </div>
          <Button size="lg" className={`w-full max-w-sm h-14 rounded-2xl shadow-xl text-base font-bold bg-gradient-to-r ${game.gradient}`} onClick={startGame}>
            <Play className="w-5 h-5 mr-2" /> Start Game
          </Button>
          <button onClick={() => navigate(-1)} className="mt-4 text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors">
            Cancel
          </button>
        </div>
      </div>
    );
  }

  if (phase === "complete") {
    const maxScore = totalQuestions * 10;
    const stars = score >= maxScore * 0.8 ? 3 : score >= maxScore * 0.5 ? 2 : 1;
    return (
      <div className="w-full h-full flex flex-col bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 overflow-hidden">
        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className="w-28 h-28 bg-yellow-400/20 border-2 border-yellow-400/30 rounded-full flex items-center justify-center mb-6">
            <Trophy className="w-14 h-14 text-yellow-400" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-1">Session Complete!</h1>
          <p className="text-blue-200 text-sm font-medium mb-8">Great effort!</p>
          <div className="flex gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <Star key={s} className={`w-10 h-10 ${s <= stars ? "text-yellow-400 fill-yellow-400" : "text-white/20"}`} />
            ))}
          </div>
          <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-6 w-full max-w-sm mb-8">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <p className="text-2xl font-bold text-white">{score}</p>
                <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest mt-1">Score</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{Math.round((score / maxScore) * 100)}%</p>
                <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest mt-1">Accuracy</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-white">{combo}x</p>
                <p className="text-[10px] text-blue-200 font-bold uppercase tracking-widest mt-1">Best Combo</p>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-3 w-full max-w-sm">
            <Button size="lg" className="w-full h-14 rounded-2xl bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-900 font-bold text-base shadow-xl shadow-yellow-500/30" onClick={startGame}>
              <RotateCcw className="w-5 h-5 mr-2" /> Play Again
            </Button>
            <Button variant="outline" className="w-full h-12 rounded-2xl border-white/20 text-white/80 hover:bg-white/10 text-sm font-bold" onClick={() => navigate(-1)}>
              <Home className="w-4 h-4 mr-2" /> Back to Games
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((questionIndex) / totalQuestions) * 100;

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-white border-b border-slate-200 px-6 pt-12 pb-4">
        <div className="flex items-center justify-between mb-4">
          <button onClick={() => setIsPaused(!isPaused)} className="w-10 h-10 border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors">
            {isPaused ? <Play className="w-5 h-5" /> : <Pause className="w-5 h-5" />}
          </button>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-slate-800">{game.title}</span>
          </div>
          <button onClick={() => navigate(-1)} className="w-10 h-10 border border-slate-200 rounded-xl flex items-center justify-center text-slate-600 hover:bg-slate-50 transition-colors">
            <XCircle className="w-5 h-5" />
          </button>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5 text-sm font-bold text-amber-500">
            <Star className="w-4 h-4 fill-amber-400" /> {score}
          </div>
          <div className="flex items-center gap-1.5 text-sm font-bold text-rose-500">
            <Heart className="w-4 h-4 fill-rose-400" /> {lives}
          </div>
          <div className={`flex items-center gap-1.5 text-sm font-bold ${timeLeft <= 10 ? "text-rose-500 animate-pulse" : "text-blue-500"}`}>
            <Clock className="w-4 h-4" /> {timeLeft}s
          </div>
        </div>

        <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-blue-500 to-teal-400 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
        <div className="flex justify-between mt-1 text-[10px] font-bold text-slate-400">
          <span>Question {questionIndex + 1}/{totalQuestions}</span>
          {combo > 1 && <span className="text-amber-500">🔥 {combo}x combo!</span>}
        </div>
      </div>

      {isPaused ? (
        <div className="flex-1 flex flex-col items-center justify-center bg-slate-900/95 px-8">
          <div className="bg-white rounded-3xl p-8 shadow-2xl max-w-sm w-full text-center">
            <Pause className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Game Paused</h2>
            <p className="text-slate-500 text-sm font-medium mb-6">Take a break, you're doing great!</p>
            <div className="flex flex-col gap-3">
              <Button size="lg" className="w-full h-14 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 text-base font-bold shadow-xl" onClick={() => setIsPaused(false)}>
                <Play className="w-5 h-5 mr-2" /> Resume
              </Button>
              <Button variant="outline" className="w-full h-12 rounded-2xl text-sm font-bold" onClick={startGame}>
                <RefreshCw className="w-4 h-4 mr-2" /> Restart
              </Button>
              <button onClick={() => navigate(-1)} className="text-sm font-bold text-slate-400 hover:text-slate-600 transition-colors mt-2">
                Quit Game
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center px-6 py-8">
          <div className={`bg-gradient-to-br ${game.gradient} w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg mb-6`}>
            <span className="text-2xl">{question.emoji}</span>
          </div>
          <h2 className="text-xl font-bold text-slate-900 text-center mb-2 leading-tight">{question.prompt}</h2>
          <div className="grid grid-cols-2 gap-3 w-full mt-8">
            {question.options.map((option, index) => {
              let stateClass = "border-slate-200 bg-white hover:border-blue-300 hover:shadow-md";
              if (selectedAnswer !== null) {
                if (index === question.correct) stateClass = "border-emerald-400 bg-emerald-50 shadow-md";
                else if (index === selectedAnswer) stateClass = "border-rose-400 bg-rose-50 shadow-md";
                else stateClass = "border-slate-100 bg-slate-50 opacity-50";
              }
              return (
                <button key={index} disabled={selectedAnswer !== null} onClick={() => handleAnswer(index)} className={`h-20 rounded-2xl border-2 flex items-center justify-center text-sm font-bold text-slate-800 transition-all ${stateClass} active:scale-95`}>
                  <div className="text-center">
                    {selectedAnswer !== null && index === question.correct && <CheckCircle2 className="w-5 h-5 text-emerald-500 mx-auto mb-0.5" />}
                    {selectedAnswer !== null && index === selectedAnswer && index !== question.correct && <XCircle className="w-5 h-5 text-rose-500 mx-auto mb-0.5" />}
                    {option}
                  </div>
                </button>
              );
            })}
          </div>
          {selectedAnswer !== null && (
            <div className={`mt-6 px-5 py-3 rounded-2xl font-bold text-sm ${isCorrect ? "bg-emerald-50 text-emerald-700 border border-emerald-200" : "bg-rose-50 text-rose-700 border border-rose-200"}`}>
              {isCorrect ? `✓ Correct! ${combo > 1 ? `+${10 + Math.floor(combo / 3) * 5} pts` : "+10 pts"}` : "✗ Not quite! Keep trying!"}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
