import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, UserPlus, Users, ChevronRight, Search, User, Calendar, Heart, Brain, MessageCircle, Activity, MoreVertical, Edit3, Trash2, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Input } from "@/src/components/ui/Input";

const initialProfiles = [
  { id: 1, name: "Ahmed Ali", age: 8, grade: 3, focus: 92, speech: 85, activity: 90, avatar: "AA", color: "bg-blue-500" },
  { id: 2, name: "Layla Hassan", age: 6, grade: 1, focus: 78, speech: 88, activity: 95, avatar: "LH", color: "bg-purple-500" },
  { id: 3, name: "Omar Khaled", age: 10, grade: 5, focus: 65, speech: 72, activity: 80, avatar: "OK", color: "bg-amber-500" },
];

export default function ChildProfilesPage() {
  const navigate = useNavigate();
  const [profiles, setProfiles] = useState(initialProfiles);
  const [showForm, setShowForm] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [form, setForm] = useState({ name: "", age: "", grade: "", notes: "" });
  const [editingId, setEditingId] = useState<number | null>(null);

  const filteredProfiles = profiles.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSave = () => {
    if (!form.name || !form.age) return;
    if (editingId) {
      setProfiles(profiles.map(p => p.id === editingId ? { ...p, name: form.name, age: parseInt(form.age), grade: parseInt(form.grade) || 0 } : p));
    } else {
      const initials = form.name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2);
      const colors = ["bg-blue-500", "bg-purple-500", "bg-amber-500", "bg-teal-500", "bg-rose-500"];
      setProfiles([...profiles, {
        id: Date.now(),
        name: form.name,
        age: parseInt(form.age),
        grade: parseInt(form.grade) || 0,
        focus: 0, speech: 0, activity: 0,
        avatar: initials,
        color: colors[profiles.length % colors.length],
      }]);
    }
    setForm({ name: "", age: "", grade: "", notes: "" });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (profile: typeof profiles[0]) => {
    setForm({ name: profile.name, age: String(profile.age), grade: String(profile.grade), notes: "" });
    setEditingId(profile.id);
    setShowForm(true);
  };

  const handleDelete = (id: number) => {
    setProfiles(profiles.filter(p => p.id !== id));
    if (editingId === id) { setShowForm(false); setEditingId(null); }
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-[280px] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 rounded-b-[3rem] z-0 overflow-hidden shadow-xl">
        <div className="absolute top-0 left-0 w-full h-full opacity-30">
          <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/40 rounded-full mix-blend-overlay blur-3xl"></div>
          <div className="absolute bottom-[-100px] left-[-50px] w-80 h-80 bg-blue-400/40 rounded-full mix-blend-overlay blur-3xl"></div>
        </div>
      </div>

      <div className="relative z-10 pt-12 px-6 pb-4">
        <div className="flex items-center gap-3 mb-6">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-md">Child Profiles</h1>
            <p className="text-sm text-blue-200 font-medium">Manage children under monitoring</p>
          </div>
        </div>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-300" />
          <input
            type="text"
            placeholder="Search profiles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl pl-12 pr-4 text-sm text-white placeholder-blue-300 outline-none focus:ring-2 focus:ring-white/30 transition-all"
          />
        </div>
      </div>

        <div className="flex-1 overflow-y-auto px-5 pb-6 hide-scrollbar">
        <div className="flex flex-col sm:flex-row gap-4 h-full">
          <div className="flex-1 flex flex-col gap-3 min-w-0">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">
                Saved Profiles ({filteredProfiles.length})
              </h2>
              <button
                onClick={() => { setShowForm(true); setEditingId(null); setForm({ name: "", age: "", grade: "", notes: "" }); }}
                className="text-xs font-bold text-blue-600 bg-blue-50 border border-blue-100 px-3 py-1.5 rounded-lg flex items-center gap-1 hover:bg-blue-100 transition-colors"
              >
                <UserPlus className="w-3.5 h-3.5" /> Add New
              </button>
            </div>

            {filteredProfiles.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-slate-400 py-12">
                <Users className="w-16 h-16 mb-4 opacity-30" />
                <p className="text-sm font-medium">No profiles found</p>
                <p className="text-xs mt-1">Add a new child profile to get started</p>
              </div>
            ) : (
              <div className="flex flex-col gap-3 overflow-y-auto hide-scrollbar pr-1">
                {filteredProfiles.map((profile) => (
                  <div key={profile.id} className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all group relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-3 opacity-[0.03]">
                      <Users className="w-20 h-20 text-blue-900" />
                    </div>
                    <div className="flex items-center gap-4 relative z-10">
                      <div className={`w-14 h-14 ${profile.color} rounded-2xl flex items-center justify-center text-white font-bold text-lg shadow-md shrink-0`}>
                        {profile.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h3 className="font-bold text-slate-900 text-[15px] truncate">{profile.name}</h3>
                          {profile.focus > 0 && (
                            <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-1.5 py-0.5 rounded-full uppercase tracking-wider">Active</span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 text-xs text-slate-500 font-medium">
                          <span>Age {profile.age}</span>
                          {profile.grade > 0 && <><span>•</span><span>Grade {profile.grade}</span></>}
                        </div>
                        {profile.focus > 0 && (
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center gap-1 text-[10px] font-semibold text-blue-600">
                              <Brain className="w-3 h-3" /> {profile.focus}%
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-semibold text-teal-600">
                              <MessageCircle className="w-3 h-3" /> {profile.speech}%
                            </div>
                            <div className="flex items-center gap-1 text-[10px] font-semibold text-amber-600">
                              <Activity className="w-3 h-3" /> {profile.activity}%
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center gap-1">
                        <button onClick={() => handleEdit(profile)} className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-200 transition-all">
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button onClick={() => handleDelete(profile.id)} className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 hover:border-rose-200 transition-all">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                        <button className="w-8 h-8 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 hover:border-blue-200 transition-all">
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {showForm && (
            <div className="w-full sm:w-[340px] shrink-0 flex flex-col gap-4">
              <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                <div className="bg-gradient-to-r from-blue-600 to-blue-500 px-5 py-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-bold text-white text-base">
                      {editingId ? "Edit Profile" : "New Profile"}
                    </h3>
                    <button onClick={() => { setShowForm(false); setEditingId(null); setForm({ name: "", age: "", grade: "", notes: "" }); }} className="w-8 h-8 bg-white/10 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-blue-100 text-xs mt-1 font-medium">Enter child's details below</p>
                </div>
                <div className="p-5 flex flex-col gap-4">
                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                      <User className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1 block">Full Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Ahmed Ali"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1 block">Age</label>
                      <input
                        type="number"
                        placeholder="e.g. 8"
                        value={form.age}
                        onChange={(e) => setForm({ ...form, age: e.target.value })}
                        className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                      <Heart className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1 block">Grade / Class</label>
                      <input
                        type="text"
                        placeholder="e.g. Grade 3"
                        value={form.grade}
                        onChange={(e) => setForm({ ...form, grade: e.target.value })}
                        className="w-full h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      />
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-12 h-12 bg-blue-50 border border-blue-100 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                      <Activity className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <label className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-1 block">Notes (optional)</label>
                      <textarea
                        placeholder="Any additional notes..."
                        value={form.notes}
                        onChange={(e) => setForm({ ...form, notes: e.target.value })}
                        rows={3}
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                      />
                    </div>
                  </div>

                  <Button
                    className="w-full h-12 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 shadow-lg shadow-blue-600/25 text-base font-bold mt-1"
                    onClick={handleSave}
                  >
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    {editingId ? "Update Profile" : "Save Profile"}
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
