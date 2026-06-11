import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, MessageCircle, Send, Copy, CheckCheck, Heart, HelpCircle, Smile, Frown, Meh, Angry, AlertCircle, ChevronRight, Sparkles, BookOpen } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

const templates = [
  { id: 1, title: "Polite decline", messages: ["Thank you, but I can't make it this time.", "I appreciate the offer, but I'll pass for now.", "I need some time to think about it. I'll get back to you."] },
  { id: 2, title: "Asking for clarification", messages: ["Could you explain that in a different way?", "I'm not sure I understand. Can you help me?", "Just to clarify, did you mean...?"] },
  { id: 3, title: "Expressing needs", messages: ["I need a moment to process that.", "Could we take a short break?", "I do better with written instructions. Could you send me that?", "I'm feeling a bit overwhelmed. I need some quiet time."] },
  { id: 4, title: "Apologizing", messages: ["I'm sorry, I didn't mean it that way.", "Thank you for your patience with me.", "I understand now. I'll do better next time."] },
  { id: 5, title: "Social replies", messages: ["That sounds great! I'd love to join.", "Thanks for sharing that with me.", "I'm having a good day, thanks for asking. How about you?"] },
];

const emotions = [
  { emoji: "😊", label: "Happy", meaning: "They're feeling positive and open. Good time to engage.", response: "Respond warmly. Match their energy." },
  { emoji: "😐", label: "Neutral", meaning: "They're calm but not particularly engaged. Keep it simple.", response: "Short, clear responses work best." },
  { emoji: "😟", label: "Worried", meaning: "They might be anxious or concerned. Offer reassurance.", response: "Be gentle. Ask if they're okay." },
  { emoji: "😠", label: "Frustrated", meaning: "They're upset about something. Don't take it personally.", response: "Give space. Listen without fixing." },
  { emoji: "😢", label: "Sad", meaning: "They might be going through something hard.", response: "A little kindness goes a long way." },
];

export default function AdultCommunicationPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"templates" | "emotions">("templates");
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const copyText = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-amber-700 via-amber-600 to-orange-700 px-6 pt-12 pb-5 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-40px] right-[-40px] w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-3 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20"><ArrowLeft className="w-5 h-5" /></button>
          <div><h1 className="text-xl font-bold text-white drop-shadow-md">Communication Helper</h1><p className="text-xs text-amber-200 font-medium">Templates & emotion understanding</p></div>
        </div>
      </div>

      <div className="flex gap-2 px-5 pt-4 pb-2 overflow-x-auto hide-scrollbar bg-slate-50 sticky top-0 z-20">
        {(["templates", "emotions"] as const).map((tab) => (
          <button key={tab} onClick={() => setActiveTab(tab)} className={`shrink-0 px-4 py-2 rounded-xl text-[11px] font-bold uppercase tracking-wider transition-all ${activeTab === tab ? "bg-amber-600 text-white shadow-lg" : "bg-white text-slate-500 border border-slate-200"}`}>
            {tab === "templates" ? "💬 Message Templates" : "😊 Emotion Help"}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-4 hide-scrollbar pb-8">
        {activeTab === "templates" ? (
          <>
            <div className="flex items-center gap-2 mb-1"><MessageCircle className="w-5 h-5 text-amber-500" /><h3 className="font-bold text-slate-800 text-sm">Quick Message Templates</h3></div>
            <p className="text-xs text-slate-400 font-medium -mt-2">Tap a message to copy it, then paste into your chat.</p>
            {templates.map((group) => (
              <div key={group.id} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="bg-amber-50 px-5 py-3 border-b border-amber-100">
                  <h4 className="font-bold text-slate-800 text-sm flex items-center gap-2"><BookOpen className="w-4 h-4 text-amber-500" />{group.title}</h4>
                </div>
                <div className="p-3 flex flex-col gap-1.5">
                  {group.messages.map((msg, i) => (
                    <button key={i} onClick={() => copyText(msg, group.id * 100 + i)} className="flex items-center gap-2 p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all text-left group">
                      <span className="flex-1 text-sm text-slate-700 font-medium">{msg}</span>
                      {copiedId === group.id * 100 + i ? <CheckCheck className="w-4 h-4 text-emerald-500 shrink-0" /> : <Copy className="w-4 h-4 text-slate-300 group-hover:text-amber-500 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </>
        ) : (
          <>
            <div className="flex items-center gap-2 mb-1"><HelpCircle className="w-5 h-5 text-amber-500" /><h3 className="font-bold text-slate-800 text-sm">Understanding Emotions</h3></div>
            <p className="text-xs text-slate-400 font-medium -mt-2">What someone's expression might mean and how to respond.</p>
            {emotions.map((em, i) => (
              <div key={i} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
                <div className="flex items-start gap-3">
                  <span className="text-3xl">{em.emoji}</span>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-800 text-base mb-1">{em.label}</h4>
                    <p className="text-sm text-slate-600 font-medium mb-2"><span className="font-bold text-slate-700">What it might mean:</span> {em.meaning}</p>
                    <div className="bg-amber-50 rounded-xl p-3 border border-amber-100">
                      <p className="text-xs font-bold text-amber-800"><Sparkles className="w-3.5 h-3.5 inline mr-1" />Try: {em.response}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </>
        )}
      </div>
    </div>
  );
}
