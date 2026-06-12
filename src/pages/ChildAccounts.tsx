import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, UserPlus, Users, User, Calendar, Heart, Brain, MessageCircle, Activity, Edit3, Trash2, X, CheckCircle2, ArrowLeftRight } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

interface ChildProfile {
  id: number;
  name: string;
  age: number;
  grade: string;
  focus: number;
  speech: number;
  activity: number;
  avatar: string;
  color: string;
}

const initialChildren: ChildProfile[] = [
  { id: 1, name: "Ahmed Ali", age: 8, grade: "Grade 3", focus: 92, speech: 85, activity: 90, avatar: "AA", color: "bg-blue-500" },
  { id: 2, name: "Layla Hassan", age: 6, grade: "Grade 1", focus: 78, speech: 88, activity: 95, avatar: "LH", color: "bg-purple-500" },
  { id: 3, name: "Omar Khaled", age: 10, grade: "Grade 5", focus: 65, speech: 72, activity: 80, avatar: "OK", color: "bg-amber-500" },
];

const colors = ["bg-blue-500", "bg-purple-500", "bg-amber-500", "bg-teal-500", "bg-rose-500", "bg-indigo-500", "bg-emerald-500", "bg-pink-500"];

export default function ChildAccountsPage() {
  const navigate = useNavigate();
  const [children, setChildren] = useState<ChildProfile[]>(initialChildren);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState({ name: "", age: "", grade: "" });

  const handleSave = () => {
    if (!form.name || !form.age) return;
    if (editingId) {
      setChildren(children.map(c => c.id === editingId ? { ...c, name: form.name, age: parseInt(form.age), grade: form.grade } : c));
    } else {
      const initials = form.name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2);
      setChildren([...children, {
        id: Date.now(),
        name: form.name,
        age: parseInt(form.age),
        grade: form.grade,
        focus: 0, speech: 0, activity: 0,
        avatar: initials,
        color: colors[children.length % colors.length],
      }]);
    }
    setForm({ name: "", age: "", grade: "" });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (child: ChildProfile) => {
    setForm({ name: child.name, age: String(child.age), grade: child.grade });
    setEditingId(child.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    setChildren(children.filter(c => c.id !== id));
    if (editingId === id) { setShowForm(false); setEditingId(null); }
  };

  const handleSwitch = (id: number) => {
    navigate(`/child-dashboard?id=${id}`);
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 px-6 pt-12 pb-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-white/20 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-blue-400/30 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-md">Children Accounts</h1>
              <p className="text-sm text-blue-200 font-medium">{children.length} registered</p>
            </div>
          </div>
          <button onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: "", age: "", grade: "" }); }} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <UserPlus className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4 hide-scrollbar pb-8">
        {children.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-400 py-16">
            <Users className="w-20 h-20 mb-4 opacity-20" />
            <p className="text-base font-bold text-slate-500">No children added yet</p>
            <p className="text-xs text-slate-400 mt-1">Tap the + button to add your first child</p>
          </div>
        ) : (
          children.map((child) => (
            <div key={child.id} className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 p-3 opacity-[0.03]">
                <Users className="w-20 h-20 text-blue-900" />
              </div>
              <div className="flex items-center gap-4 relative z-10">
                <div className={`w-14 h-14 ${child.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0`}>
                  {child.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-slate-900 text-[15px] truncate">{child.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mt-0.5">
                    <span>Age {child.age}</span>
                    <span>•</span>
                    <span>{child.grade}</span>
                  </div>
                  {child.focus > 0 && (
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-blue-600">
                        <Brain className="w-3 h-3" /> {child.focus}%
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-teal-600">
                        <MessageCircle className="w-3 h-3" /> {child.speech}%
                      </div>
                      <div className="flex items-center gap-1 text-[10px] font-semibold text-amber-600">
                        <Activity className="w-3 h-3" /> {child.activity}%
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <button onClick={() => handleEdit(child)} className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-200 transition-all">
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => handleDelete(child.id)} className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-all">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <button onClick={() => handleSwitch(child.id)} className="w-full mt-4 h-11 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 transition-all">
                <ArrowLeftRight className="w-4 h-4" /> Switch to {child.name}'s Account
              </button>
            </div>
          ))
        )}
      </div>

      {showForm && (
        <div className="absolute inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end justify-center">
          <div className="bg-white rounded-t-3xl w-full max-w-[430px] p-6 pb-10 animate-slide-up">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-slate-900">{editingId ? "Edit Child" : "Add New Child"}</h3>
              <button onClick={() => { setShowForm(false); setEditingId(null); setForm({ name: "", age: "", grade: "" }); }} className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1 block">Full Name</label>
                  <input type="text" placeholder="e.g. Ahmed Ali" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                  <Calendar className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1 block">Age</label>
                  <input type="number" placeholder="e.g. 8" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                  <Heart className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1 block">Grade / Class</label>
                  <input type="text" placeholder="e.g. Grade 3" value={form.grade} onChange={(e) => setForm({ ...form, grade: e.target.value })} className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                </div>
              </div>
              <Button className="w-full h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-600/25 text-base font-bold mt-2" onClick={handleSave}>
                <CheckCircle2 className="w-5 h-5 mr-2" /> {editingId ? "Update" : "Save"} Child
              </Button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
      `}</style>
    </div>
  );
}
