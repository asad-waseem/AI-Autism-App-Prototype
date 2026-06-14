import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Clock, Star, Heart, Zap, Target, CheckCircle2, XCircle, RefreshCw, Pause, Play, Trophy, Home, RotateCcw, TrendingUp } from "lucide-react";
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
  "emotion-match": { title: "Emotion Match", color: "text-rose-600", gradient: "from-rose-500 to-pink-400", emoji: "😊" },
  "focus-bubble": { title: "Focus Bubble", color: "text-blue-600", gradient: "from-blue-600 to-blue-400", emoji: "🫧" },
  "my-daily-routine": { title: "My Daily Routine", color: "text-amber-600", gradient: "from-amber-500 to-orange-400", emoji: "☀️" },
  "breath-and-calm": { title: "Breath and Calm", color: "text-teal-600", gradient: "from-teal-500 to-emerald-400", emoji: "🌬️" },
  "path-tracer": { title: "Path Tracer", color: "text-indigo-600", gradient: "from-indigo-500 to-blue-400", emoji: "✏️" },
  "story-choices": { title: "Story Choices", color: "text-purple-600", gradient: "from-purple-500 to-violet-400", emoji: "📖" },
  "safe-or-unsafe": { title: "Safe or Unsafe", color: "text-emerald-600", gradient: "from-emerald-500 to-teal-400", emoji: "🛡️" },
};

const questionsByGame: Record<string, { prompt: string; options: string[]; correct: number; emoji: string }[]> = {
  "focus-flow": [
    { prompt: "Look at this number carefully: 7 3 9. What was the second number?", options: ["7", "3", "9", "None"], correct: 1, emoji: "👀" },
    { prompt: "How many triangles are in a standard 4-point star?", options: ["4", "6", "8", "12"], correct: 2, emoji: "⭐" },
    { prompt: "Find the odd one out: Apple, Banana, Carrot, Grape", options: ["Apple", "Banana", "Carrot", "Grape"], correct: 2, emoji: "🍎" },
    { prompt: "Count backward from 10 to 7. What comes after 9?", options: ["6", "7", "8", "10"], correct: 2, emoji: "🔢" },
    { prompt: "Spot the difference: Which color is NOT in a rainbow?", options: ["Red", "Blue", "Black", "Green"], correct: 2, emoji: "🌈" },
    { prompt: "Remember: 🐶🐱🐰. Which animal was second?", options: ["Dog", "Cat", "Rabbit", "Fish"], correct: 1, emoji: "🧠" },
    { prompt: "Which direction does the sun rise?", options: ["East", "West", "North", "South"], correct: 0, emoji: "🌅" },
    { prompt: "How many legs does a dog have?", options: ["2", "4", "6", "8"], correct: 1, emoji: "🐕" },
  ],
  "speech-match": [
    { prompt: "Which word rhymes with 'cat'?", options: ["Dog", "Bat", "Fish", "Bird"], correct: 1, emoji: "🐱" },
    { prompt: "Say the sound: 'Buh'. Which letter makes this sound?", options: ["P", "B", "D", "T"], correct: 1, emoji: "🔤" },
    { prompt: "How many syllables in 'banana'?", options: ["1", "2", "3", "4"], correct: 2, emoji: "🍌" },
    { prompt: "Which word starts with the 'sh' sound?", options: ["Cat", "Ship", "Dog", "Ball"], correct: 1, emoji: "🚢" },
    { prompt: "Complete the sentence: 'The bird can ___'", options: ["Run", "Fly", "Swim", "Dig"], correct: 1, emoji: "🐦" },
    { prompt: "Which word has the 'th' sound?", options: ["Apple", "Think", "Candy", "House"], correct: 1, emoji: "💭" },
    { prompt: "What is the opposite of 'hot'?", options: ["Warm", "Cold", "Cool", "Mild"], correct: 1, emoji: "❄️" },
    { prompt: "Which sentence is correct?", options: ["Me hungry", "I am hungry", "Hungry me", "Am hungry I"], correct: 1, emoji: "🍽️" },
  ],
  "memory-cards": [
    { prompt: "Remember: 🟥🟦🟩. What was the second color?", options: ["Red", "Blue", "Green", "Yellow"], correct: 1, emoji: "🟦" },
    { prompt: "Memorize: 3-8-1. What number comes after 3?", options: ["3", "8", "1", "5"], correct: 1, emoji: "🔢" },
    { prompt: "Look: 🍎🍌🍇🍊. Which fruit was third?", options: ["Apple", "Banana", "Grape", "Orange"], correct: 2, emoji: "🍇" },
    { prompt: "Pattern: Circle, Square, Triangle. What comes next?", options: ["Circle", "Square", "Triangle", "Star"], correct: 0, emoji: "🔄" },
    { prompt: "Remember these words: Sun, Moon, Star. Which was first?", options: ["Sun", "Moon", "Star", "Sky"], correct: 0, emoji: "☀️" },
    { prompt: "Sequence: A-B-C. What letter follows B?", options: ["A", "B", "C", "D"], correct: 2, emoji: "🔤" },
    { prompt: "Memorize: 🐶🐱🐰🐹. Which animal was last?", options: ["Dog", "Cat", "Rabbit", "Hamster"], correct: 3, emoji: "🐹" },
    { prompt: "Number chain: 2-4-6-?. What number completes it?", options: ["8", "7", "10", "5"], correct: 0, emoji: "🔗" },
  ],
  "eye-track": [
    { prompt: "Which shape is larger? 🟦 or 🟢", options: ["🟦 Blue", "🟢 Green", "Same size", "Neither"], correct: 1, emoji: "👁️" },
    { prompt: "Count the stars: ★ ★ ★ ☆ ☆", options: ["2", "3", "4", "5"], correct: 1, emoji: "⭐" },
    { prompt: "Which arrow points RIGHT? → ↑ ← ↓", options: ["↑", "→", "←", "↓"], correct: 1, emoji: "➡️" },
    { prompt: "Find the circle: ◼️ ◻️ ⭕ ◇", options: ["◼️", "◻️", "⭕", "◇"], correct: 2, emoji: "⭕" },
    { prompt: "Which line is longest? ___, ____, __, _____", options: ["___", "____", "__", "_____"], correct: 3, emoji: "📏" },
    { prompt: "How many fingers am I holding up? ✋", options: ["3", "4", "5", "6"], correct: 2, emoji: "✋" },
    { prompt: "Look left → right. Which direction did your eyes move?", options: ["Up", "Down", "Left to Right", "Right to Left"], correct: 2, emoji: "👀" },
    { prompt: "Which object is furthest away?", options: ["Tree", "House", "Mountain", "Car"], correct: 2, emoji: "🏔️" },
  ],
  "puzzle-time": [
    { prompt: "What comes next? 🌞🌙🌞🌙___", options: ["🌞", "🌙", "⭐", "☁️"], correct: 1, emoji: "🧩" },
    { prompt: "If you have 3 apples and eat 1, how many left?", options: ["1", "2", "3", "4"], correct: 1, emoji: "🍎" },
    { prompt: "Which piece fits the puzzle? Circle needs ___", options: ["Square", "Circle", "Triangle", "Star"], correct: 1, emoji: "⭕" },
    { prompt: "Complete: Bird flies 🐦, Fish ___ 🐟", options: ["Flies", "Swims", "Walks", "Jumps"], correct: 1, emoji: "🐟" },
    { prompt: "Sort by size: Small, Medium, ___", options: ["Tiny", "Large", "Huge", "Giant"], correct: 1, emoji: "📐" },
    { prompt: "Which one doesn't belong? 🐱🐶🐟🐰", options: ["Cat", "Dog", "Fish", "Rabbit"], correct: 2, emoji: "🤔" },
    { prompt: "If today is Monday, what day follows?", options: ["Sunday", "Tuesday", "Wednesday", "Friday"], correct: 1, emoji: "📅" },
    { prompt: "Match the pair: Sock with ___", options: ["Hat", "Shoe", "Glove", "Scarf"], correct: 1, emoji: "🧦" },
  ],
  "color-splash": [
    { prompt: "What color is grass?", options: ["Blue", "Green", "Red", "Yellow"], correct: 1, emoji: "🌿" },
    { prompt: "Mix red and yellow. What color do you get?", options: ["Green", "Purple", "Orange", "Blue"], correct: 2, emoji: "🎨" },
    { prompt: "Which is a primary color?", options: ["Green", "Orange", "Red", "Purple"], correct: 2, emoji: "🔴" },
    { prompt: "What color is the sky at night?", options: ["Blue", "White", "Black", "Yellow"], correct: 2, emoji: "🌙" },
    { prompt: "Find the warm color: Blue, Green, Red, Purple", options: ["Blue", "Green", "Red", "Purple"], correct: 2, emoji: "🔥" },
    { prompt: "What color are bananas when ripe?", options: ["Green", "Red", "Yellow", "Blue"], correct: 2, emoji: "🍌" },
    { prompt: "Mix blue and red. What color?", options: ["Green", "Orange", "Purple", "Pink"], correct: 2, emoji: "🟣" },
    { prompt: "Which color is calming?", options: ["Red", "Orange", "Blue", "Yellow"], correct: 2, emoji: "💙" },
  ],
  "rhythm-beat": [
    { prompt: "Clap once. How many claps did you do?", options: ["1", "2", "3", "4"], correct: 0, emoji: "👏" },
    { prompt: "Pattern: Tap, Tap, Clap. What comes after Tap?", options: ["Tap", "Clap", "Stomp", "Snap"], correct: 0, emoji: "🥁" },
    { prompt: "How many beats in a 4-count rhythm?", options: ["2", "3", "4", "5"], correct: 2, emoji: "🎵" },
    { prompt: "Which instrument makes a high sound?", options: ["Drum", "Whistle", "Tuba", "Guitar"], correct: 1, emoji: "🎺" },
    { prompt: "Loud vs Soft. Which is louder?", options: ["Whisper", "Shout", "Mumble", "Hum"], correct: 1, emoji: "🔊" },
    { prompt: "Count the beats: 1-2-3-4. What number follows 3?", options: ["2", "4", "5", "1"], correct: 1, emoji: "🔢" },
    { prompt: "Which animal makes a 'meow' sound?", options: ["Dog", "Cow", "Cat", "Sheep"], correct: 2, emoji: "🐱" },
    { prompt: "Rest means silence. How long is a whole rest?", options: ["1 beat", "2 beats", "3 beats", "4 beats"], correct: 3, emoji: "🤫" },
  ],
  "shape-sorter": [
    { prompt: "Which shape has 3 sides?", options: ["Circle", "Square", "Triangle", "Star"], correct: 2, emoji: "🔺" },
    { prompt: "Sort: Which shape can roll?", options: ["Square", "Triangle", "Circle", "Rectangle"], correct: 2, emoji: "🔵" },
    { prompt: "How many corners does a square have?", options: ["2", "3", "4", "5"], correct: 2, emoji: "🟦" },
    { prompt: "Which shape is flat?", options: ["Sphere", "Cube", "Square", "Pyramid"], correct: 2, emoji: "⬛" },
    { prompt: "Match: Stop sign shape is an ___", options: ["Circle", "Octagon", "Triangle", "Square"], correct: 1, emoji: "🛑" },
    { prompt: "Which shape has no corners?", options: ["Triangle", "Square", "Circle", "Rectangle"], correct: 2, emoji: "⭕" },
    { prompt: "A dice has how many faces?", options: ["4", "6", "8", "12"], correct: 1, emoji: "🎲" },
    { prompt: "Which shape fits a square hole?", options: ["Circle", "Triangle", "Square", "Star"], correct: 2, emoji: "🔲" },
  ],
  "emotion-match": [
    { prompt: "Which face shows happy?", options: ["😊", "😢", "😠", "😨"], correct: 0, emoji: "😊" },
    { prompt: "How would you feel if you got a gift?", options: ["Sad", "Happy", "Angry", "Scared"], correct: 1, emoji: "🎁" },
    { prompt: "Which emotion is shown by 😢?", options: ["Happy", "Sad", "Angry", "Surprised"], correct: 1, emoji: "😢" },
    { prompt: "Your friend is crying. How do they feel?", options: ["Happy", "Sad", "Excited", "Brave"], correct: 1, emoji: "🤗" },
    { prompt: "Which feeling is calm?", options: ["😤", "😌", "😱", "😂"], correct: 1, emoji: "😌" },
    { prompt: "Match: 'Thank you' goes with which feeling?", options: ["Anger", "Gratitude", "Fear", "Sadness"], correct: 1, emoji: "🙏" },
    { prompt: "What face do you make when surprised?", options: ["😴", "😲", "😋", "😎"], correct: 1, emoji: "😲" },
    { prompt: "Which emotion is kind?", options: ["Jealousy", "Kindness", "Greed", "Rudeness"], correct: 1, emoji: "💛" },
  ],
  "focus-bubble": [
    { prompt: "Count the bubbles: 🫧🫧🫧. How many?", options: ["1", "2", "3", "4"], correct: 2, emoji: "🫧" },
    { prompt: "Focus on the red dot. What color was it?", options: ["Blue", "Red", "Green", "Yellow"], correct: 1, emoji: "🔴" },
    { prompt: "Tap when you see the number 5: 3, 7, 5, 2. Where was 5?", options: ["First", "Second", "Third", "Fourth"], correct: 2, emoji: "🔢" },
    { prompt: "Follow the light: Left → Right → Left. Where did it go last?", options: ["Up", "Down", "Left", "Right"], correct: 2, emoji: "💡" },
    { prompt: "How many seconds did you hold still?", options: ["1", "2", "3", "4"], correct: 1, emoji: "⏱️" },
    { prompt: "Find the odd one: ⭕⭕⭕🔴⭕", options: ["First", "Third", "Fourth", "Last"], correct: 2, emoji: "🔍" },
    { prompt: "Which bubble is biggest? 🫧 vs 🫧🫧", options: ["First", "Second", "Same", "None"], correct: 1, emoji: "🫧" },
    { prompt: "Count backward: 3, 2, 1, __. What comes next?", options: ["4", "0", "Go", "Stop"], correct: 1, emoji: "🚀" },
  ],
  "my-daily-routine": [
    { prompt: "What do you do first in the morning?", options: ["Eat lunch", "Brush teeth", "Go to bed", "Play outside"], correct: 1, emoji: "🌅" },
    { prompt: "After brushing teeth, what comes next?", options: ["Sleep", "Eat breakfast", "Dinner", "School"], correct: 1, emoji: "🍳" },
    { prompt: "What do you wear on your feet?", options: ["Hat", "Gloves", "Shoes", "Scarf"], correct: 2, emoji: "👟" },
    { prompt: "When do we eat dinner?", options: ["Morning", "Afternoon", "Evening", "Midnight"], correct: 2, emoji: "🍽️" },
    { prompt: "What comes after lunch?", options: ["Breakfast", "Snack time", "Dinner", "Bedtime"], correct: 1, emoji: "🍎" },
    { prompt: "Before sleeping, what do you do?", options: ["Run outside", "Brush teeth", "Eat lunch", "Wake up"], correct: 1, emoji: "🪥" },
    { prompt: "Which is a morning activity?", options: ["Sleeping", "Eating breakfast", "Watching stars", "Dreaming"], correct: 1, emoji: "☀️" },
    { prompt: "What do you take to school?", options: ["Pillow", "Backpack", "Blanket", "Toothbrush"], correct: 1, emoji: "🎒" },
  ],
  "breath-and-calm": [
    { prompt: "Breathe in slowly. What do we do next?", options: ["Hold", "Breathe out", "Jump", "Run"], correct: 1, emoji: "🌬️" },
    { prompt: "How many seconds should a calm breath take?", options: ["1", "2-3", "4-5", "10"], correct: 2, emoji: "⏱️" },
    { prompt: "When feeling upset, what helps?", options: ["Shout", "Deep breath", "Run away", "Hide"], correct: 1, emoji: "🧘" },
    { prompt: "Where do we feel our breath most?", options: ["Feet", "Tummy", "Knees", "Hands"], correct: 1, emoji: "🫁" },
    { prompt: "Breathing slowly makes us feel ___", options: ["Angry", "Calm", "Tired", "Hungry"], correct: 1, emoji: "😌" },
    { prompt: "What color is calming?", options: ["Red", "Blue", "Yellow", "Orange"], correct: 1, emoji: "💙" },
    { prompt: "Close your eyes. Count: 1, 2, 3. What number after 2?", options: ["1", "3", "4", "5"], correct: 1, emoji: "🔢" },
    { prompt: "Imagine a quiet place. What do you hear?", options: ["Loud noises", "Silence", "Shouting", "Traffic"], correct: 1, emoji: "🏞️" },
  ],
  "path-tracer": [
    { prompt: "Trace the line: Start → A → B → C. Where do you end?", options: ["Start", "A", "B", "C"], correct: 3, emoji: "✏️" },
    { prompt: "Which path is straight? ___ or ~~~", options: ["___", "~~~", "Both", "Neither"], correct: 0, emoji: "📏" },
    { prompt: "Follow the dots: • • • • How many dots?", options: ["2", "3", "4", "5"], correct: 2, emoji: "🔵" },
    { prompt: "Draw a circle. Which shape is round?", options: ["⬜", "⭕", "🔺", "⭐"], correct: 1, emoji: "⭕" },
    { prompt: "Connect A to B. What did you make?", options: ["A dot", "A line", "A square", "A star"], correct: 1, emoji: "📐" },
    { prompt: "Trace the zigzag: ^ ^ ^. How many peaks?", options: ["1", "2", "3", "4"], correct: 2, emoji: "〰️" },
    { prompt: "Which hand do you write with?", options: ["Left", "Right", "Both", "None"], correct: 1, emoji: "✍️" },
    { prompt: "Follow the arrow: ↑ Which direction?", options: ["Down", "Up", "Left", "Right"], correct: 1, emoji: "⬆️" },
  ],
  "story-choices": [
    { prompt: "A friend falls down. What do you do?", options: ["Laugh", "Help them up", "Walk away", "Ignore"], correct: 1, emoji: "🤝" },
    { prompt: "Someone shares their toy. How do you feel?", options: ["Angry", "Grateful", "Sad", "Scared"], correct: 1, emoji: "🎀" },
    { prompt: "You see a lost child. What should you do?", options: ["Keep walking", "Tell an adult", "Play with them", "Hide"], correct: 1, emoji: "👮" },
    { prompt: "Your turn in a game. What do you say?", options: ["Nothing", "My turn!", "I quit", "Go away"], correct: 1, emoji: "🎮" },
    { prompt: "Someone says hello. What do you do?", options: ["Ignore", "Say hello back", "Run", "Cry"], correct: 1, emoji: "👋" },
    { prompt: "You want a turn on the swing. What do you do?", options: ["Push the other child", "Wait patiently", "Leave", "Shout"], correct: 1, emoji: "🎠" },
    { prompt: "A classmate needs help. What do you do?", options: ["Help them", "Laugh", "Ignore", "Walk away"], correct: 0, emoji: "💪" },
    { prompt: "You made a mistake. What should you do?", options: ["Blame others", "Say sorry", "Hide it", "Cry"], correct: 1, emoji: "🙏" },
  ],
  "safe-or-unsafe": [
    { prompt: "A stranger offers candy. What do you do?", options: ["Take it", "Say no and walk away", "Eat it", "Follow them"], correct: 1, emoji: "🍬" },
    { prompt: "You see a hot stove. Is it safe to touch?", options: ["Yes", "No", "Maybe", "Try it"], correct: 1, emoji: "🔥" },
    { prompt: "Crossing the street, what do you do?", options: ["Run across", "Look both ways", "Close your eyes", "Hop"], correct: 1, emoji: "🚦" },
    { prompt: "Is it safe to play with matches?", options: ["Yes", "No", "Sometimes", "With a friend"], correct: 1, emoji: "🔥" },
    { prompt: "A friend wants you to climb a tall tree. Is it safe?", options: ["Yes", "No", "Maybe", "Ask a stranger"], correct: 1, emoji: "🌳" },
    { prompt: "What should you wear on your head on a bike?", options: ["Hat", "Helmet", "Crown", "Nothing"], correct: 1, emoji: "⛑️" },
    { prompt: "If you get lost, who do you ask for help?", options: ["Stranger", "Police officer", "Someone who looks nice", "Wait alone"], correct: 1, emoji: "👮" },
    { prompt: "Is it safe to run with scissors?", options: ["Yes", "No", "If careful", "With grown-up help"], correct: 1, emoji: "✂️" },
  ],
};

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

  const gameQuestions = questionsByGame[gameId] || questionsByGame["focus-flow"];
  const question = gameQuestions[questionIndex % gameQuestions.length];
  const totalQuestions = gameQuestions.length;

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
            <div className="grid grid-cols-3 gap-2 sm:gap-4 text-center">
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
