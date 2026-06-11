import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Users, MessageCircle, Heart, BookOpen, ChevronRight, Lightbulb, RefreshCw, Clock, CheckCircle2, Smile } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

const tips = [
  { id: 1, title: "Starting a conversation", text: "Try saying: 'Hi, how are you?' or 'I like your [something].' Simple openers work best. It's okay to pause and think before responding." },
  { id: 2, title: "When you don't understand", text: "It's okay to say: 'Could you explain that differently?' or 'I'm not sure what you mean.' People appreciate honesty over pretending." },
  { id: 3, title: "Taking turns in conversation", text: "A good rule: listen for 2-3 sentences before responding. Nod to show you're listening. It's okay to have short responses." },
  { id: 4, title: "Ending a conversation", text: "Try: 'It was nice talking to you' or 'I need to go now, but let's talk again.' Simple closers are polite and clear." },
  { id: 5, title: "What if you feel overwhelmed", text: "It's okay to excuse yourself. Say: 'I need a short break' or step away for a moment. Your wellbeing comes first." },
];

const preEventSteps = [
  "Take 5 slow deep breaths",
  "Review the conversation tips below",
  "Set a small goal (e.g., 'I'll say hello and ask one question')",
  "Plan an exit phrase if you need to leave early",
  "Bring something grounding (water bottle, fidget item)",
];

const postEventRecovery = [
  "Find a quiet, dim space",
  "Take 10 deep breaths (4 in, 4 hold, 4 out)",
  "Drink a glass of water slowly",
  "Do one calming activity you enjoy",
  "Write down 3 things you handled well",
];

export default function AdultSocialPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"tips" | "prep" | "recovery">("tips");

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-indigo-700 via-indigo-600 to-purple-800 px-6 pt-12 pb-5 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-40px] right-[-40px] w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-3 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20"><ArrowLeft className="w-5 h-5" /></button>
          <div><h1 className="text-xl font-bold text-white drop-shadow-md">Social Support</h1><p className="text-xs text-indigo-200 font-medium">Tips, prep & recovery tools</p></div>
        </div>
      </div>

      <div className="flex gap-2 px-5 pt-4 pb-2 overflow-x-auto hide-scrollbar bg-slate-50 sticky top-0 z-20">
        {(["tips", "prep", "recovery"] as const).map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`shrink-0 px-4 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${activeTab === tab ? "bg-indigo-600 text-white shadow-lg" : "bg-white text-slate-500 border border-slate-200"}`}>
            {tab === "tips" ? "💡 Tips" : tab === "prep" ? "📋 Pre-Event" : "🧘 Recovery"}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4 hide-scrollbar pb-8">
        {activeTab === "tips" && (
          <>
            <div className="flex items-center gap-2 mb-1"><Lightbulb className="w-5 h-5 text-amber-500" /><h3 className="font-bold text-slate-800 text-sm">Conversation Tips</h3></div>
            {tips.map((tip) => (
              <div key={tip.id} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
                <h4 className="font-bold text-slate-800 text-sm mb-2">{tip.id}. {tip.title}</h4>
                <p className="text-sm text-slate-600 font-medium leading-relaxed">{tip.text}</p>
              </div>
            ))}
            <div className="bg-gradient-to-br from-indigo-500 to-purple-400 rounded-3xl p-5 shadow-lg relative overflow-hidden">
              <Smile className="w-8 h-8 text-white/30 absolute right-4 top-4" />
              <p className="text-white text-sm font-bold relative z-10">Remember: You are doing your best. Every interaction is practice. Progress, not perfection. 💜</p>
            </div>
          </>
        )}

        {activeTab === "prep" && (
          <>
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-2 mb-4"><Clock className="w-5 h-5 text-blue-500" /><h3 className="font-bold text-slate-800 text-sm">Before a Social Event</h3></div>
              <div className="flex flex-col gap-3">
                {preEventSteps.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-indigo-50 border border-indigo-100 flex items-center justify-center text-[11px] font-bold text-indigo-600 shrink-0">{i + 1}</div>
                    <p className="text-sm text-slate-600 font-medium pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>
            <Button className="w-full h-12 rounded-2xl bg-gradient-to-r from-indigo-600 to-indigo-500 shadow-lg text-sm font-bold">I'm ready <Smile className="w-4 h-4 ml-1.5" /></Button>
          </>
        )}

        {activeTab === "recovery" && (
          <>
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
              <div className="flex items-center gap-2 mb-4"><Heart className="w-5 h-5 text-rose-500" /><h3 className="font-bold text-slate-800 text-sm">Post-Event Recovery</h3></div>
              <div className="flex flex-col gap-3">
                {postEventRecovery.map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-full bg-rose-50 border border-rose-100 flex items-center justify-center text-[11px] font-bold text-rose-500 shrink-0">{i + 1}</div>
                    <p className="text-sm text-slate-600 font-medium pt-0.5">{step}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-rose-400 to-pink-400 rounded-3xl p-5 shadow-lg text-center">
              <p className="text-white font-bold text-base">You made it through 💪</p>
              <p className="text-rose-100 text-xs mt-1 font-medium">Give yourself credit. Rest is productive.</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
