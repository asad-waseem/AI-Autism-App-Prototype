import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Brain, MessageCircle, Moon, Activity, Gamepad2, Mic, CheckCircle2, UserPlus, Users, Camera, Watch, FileText, ChevronRight, Bell, MoreHorizontal, BellRing, Eye, Settings, ArrowLeft, ArrowLeftRight, X } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { BottomNav } from "@/src/components/layout/BottomNav";

const weeklyDataByChild: Record<number, { name: string; focus: number; speech: number; activity: number }[]> = {
  1: [
    { name: 'Mon', focus: 25, speech: 45, activity: 25 },
    { name: 'Tue', focus: 35, speech: 60, activity: 38 },
    { name: 'Wed', focus: 65, speech: 82, activity: 42 },
    { name: 'Thu', focus: 40, speech: 62, activity: 22 },
    { name: 'Fri', focus: 52, speech: 75, activity: 30 },
    { name: 'Sat', focus: 60, speech: 80, activity: 32 },
    { name: 'Sun', focus: 70, speech: 92, activity: 48 },
  ],
  2: [
    { name: 'Mon', focus: 30, speech: 50, activity: 35 },
    { name: 'Tue', focus: 45, speech: 65, activity: 50 },
    { name: 'Wed', focus: 55, speech: 78, activity: 60 },
    { name: 'Thu', focus: 50, speech: 72, activity: 55 },
    { name: 'Fri', focus: 60, speech: 80, activity: 70 },
    { name: 'Sat', focus: 70, speech: 85, activity: 80 },
    { name: 'Sun', focus: 78, speech: 88, activity: 95 },
  ],
  3: [
    { name: 'Mon', focus: 20, speech: 35, activity: 30 },
    { name: 'Tue', focus: 30, speech: 45, activity: 40 },
    { name: 'Wed', focus: 40, speech: 55, activity: 50 },
    { name: 'Thu', focus: 35, speech: 50, activity: 45 },
    { name: 'Fri', focus: 45, speech: 60, activity: 55 },
    { name: 'Sat', focus: 55, speech: 65, activity: 65 },
    { name: 'Sun', focus: 65, speech: 72, activity: 80 },
  ],
};

const mockChildren = [
  { id: 1, name: "Ahmed Ali", age: 8, grade: "Grade 3", avatar: "AA", color: "bg-blue-500", focus: 92, speech: 85, activity: 90, trendF: "↑ 12%", trendS: "↑ 8%", trendA: "↑ 10%" },
  { id: 2, name: "Layla Hassan", age: 6, grade: "Grade 1", avatar: "LH", color: "bg-purple-500", focus: 78, speech: 88, activity: 95, trendF: "↑ 9%", trendS: "↑ 6%", trendA: "↑ 15%" },
  { id: 3, name: "Omar Khaled", age: 10, grade: "Grade 5", avatar: "OK", color: "bg-amber-500", focus: 65, speech: 72, activity: 80, trendF: "↑ 5%", trendS: "↑ 4%", trendA: "↑ 7%" },
];

const levelInfo: Record<string, { label: string; badge: string; text: string }> = {
  "1": { label: "Level 1", badge: "bg-emerald-500", text: "text-emerald-700" },
  "2": { label: "Level 2", badge: "bg-amber-500", text: "text-amber-700" },
  "3": { label: "Level 3", badge: "bg-rose-500", text: "text-rose-700" },
};

export default function DashboardPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const level = searchParams.get("level") || "1";
  const childName = searchParams.get("name") || "";
  const [selectedChildId, setSelectedChildId] = useState(1);
  const [showSwitchModal, setShowSwitchModal] = useState(false);
  const selectedChild = mockChildren.find(c => c.id === selectedChildId) || mockChildren[0];
  const weeklyData = weeklyDataByChild[selectedChildId] || weeklyDataByChild[1];
  const li = levelInfo[level] || levelInfo["1"];

  const StatCircle = ({ label, score, trend, bgColor, iconText, icon: Icon }: any) => (
    <div className="flex flex-col items-center flex-1 min-w-0">
       <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${bgColor}`}>
          <Icon className={`w-5 h-5 ${iconText}`} />
       </div>
       <div className="w-16 h-16 rounded-full border-4 border-slate-100 flex items-center justify-center relative mb-2">
          <div
             className="absolute inset-0 rounded-full"
             style={{
                background: `conic-gradient(#1d4ed8 ${score}%, transparent 0)`,
                maskImage: 'radial-gradient(transparent 58%, black 60%)',
                WebkitMaskImage: 'radial-gradient(transparent 58%, black 60%)'
             }}
          />
          <span className="font-bold text-slate-800 text-sm">{score}%</span>
       </div>
       <span className="text-[9px] font-bold text-slate-700 text-center uppercase tracking-wider h-6">{label}</span>
       <span className="text-[10px] text-green-500 font-medium">{trend}</span>
    </div>
  );

  const childColors = ["bg-blue-500", "bg-purple-500", "bg-amber-500"];

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden relative pb-16">
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 rounded-b-[3rem] z-0 overflow-hidden shadow-xl shadow-blue-900/10">
         <div className="absolute top-0 left-0 w-full h-full opacity-30">
             <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/40 rounded-full mix-blend-overlay blur-3xl"></div>
             <div className="absolute bottom-[-100px] left-[-50px] w-80 h-80 bg-blue-400/40 rounded-full mix-blend-overlay blur-3xl"></div>
         </div>
      </div>

      <div className="flex-1 w-full h-full overflow-y-auto z-10 pb-24 hide-scrollbar">
          <div className="px-6 pt-14 pb-4 flex items-start justify-between">
             <div className="text-white drop-shadow-md">
                <div className="flex items-center gap-3 mb-2">
                   <button onClick={() => navigate(-1)} className="w-9 h-9 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
                      <ArrowLeft className="w-4 h-4" />
                   </button>
                   <div>
                      <h2 className="text-sm font-medium text-blue-100">Good Morning,</h2>
                      <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
                        Sarah <span className="text-yellow-400 text-2xl drop-shadow-lg">👋</span>
                      </h1>
                   </div>
                </div>
                <p className="text-sm text-blue-50 font-medium tracking-wide ml-12">Here's how {selectedChild.name} is doing today.</p>
             </div>
             <div className="flex gap-3">
                <div onClick={() => navigate("/notifications")} className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center relative backdrop-blur-md border border-white/20 shadow-lg cursor-pointer hover:bg-white/20 transition-colors">
                   <Bell className="w-5 h-5 text-white" />
                   <div className="absolute top-3 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-blue-600 animate-pulse"></div>
                </div>
                <div onClick={() => navigate("/settings")} className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 shadow-lg cursor-pointer hover:bg-white/20 transition-colors">
                   <Settings className="w-5 h-5 text-white" />
                </div>
            </div>
         </div>

         <div className="px-5 flex flex-col gap-4">
            <div className="flex items-center gap-2 px-1 overflow-x-auto hide-scrollbar">
              {mockChildren.map((child) => (
                <button
                  key={child.id}
                  onClick={() => setSelectedChildId(child.id)}
                  className={`flex items-center gap-2.5 px-3 py-2 rounded-2xl transition-all shrink-0 ${
                    selectedChildId === child.id
                      ? "bg-white shadow-md border border-slate-200"
                      : "bg-white/40 hover:bg-white/60 border border-transparent"
                  }`}
                >
                  <div className={`w-8 h-8 ${child.color} rounded-xl flex items-center justify-center text-white font-bold text-xs shadow-sm`}>
                    {child.avatar}
                  </div>
                  <div className="text-left">
                    <p className={`text-xs font-bold ${selectedChildId === child.id ? "text-slate-800" : "text-white"}`}>{child.name}</p>
                    <p className={`text-[9px] font-medium ${selectedChildId === child.id ? "text-slate-400" : "text-blue-200"}`}>Age {child.age}</p>
                  </div>
                </button>
              ))}
              <button onClick={() => navigate("/child-profiles")} className="w-9 h-9 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-colors shrink-0">
                <UserPlus className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center gap-4 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5">
                   <Users className="w-32 h-32 text-blue-900" />
               </div>
               <div className={`w-16 h-16 ${selectedChild.color} rounded-2xl overflow-hidden shrink-0 flex items-center justify-center text-white font-bold text-lg shadow-md z-10`}>
                   {selectedChild.avatar}
               </div>
               <div className="flex-1 z-10">
                  <h3 className="font-bold text-slate-900 text-lg">{selectedChild.name}</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2 uppercase tracking-wide">
                     <span>Age {selectedChild.age}</span>
                     <span>•</span>
                     <span>{selectedChild.grade}</span>
                  </div>
                   <div className="flex items-center gap-2">
                     <div className={`flex items-center gap-1.5 text-[10px] font-bold w-fit px-2.5 py-1 rounded-full uppercase tracking-wider ${
                       level === "1" ? "text-emerald-700 bg-emerald-50 border border-emerald-200" :
                       level === "2" ? "text-amber-700 bg-amber-50 border border-amber-200" :
                       "text-rose-700 bg-rose-50 border border-rose-200"
                     }`}>
                       <div className={`w-1.5 h-1.5 rounded-full ${
                         level === "1" ? "bg-emerald-500" : level === "2" ? "bg-amber-500" : "bg-rose-500"
                       }`}></div> Level {level}
                     </div>
                     <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 w-fit px-2.5 py-1 rounded-full uppercase tracking-wider">
                       <div className="w-1.5 h-1.5 rounded-full bg-teal-500"></div> Active
                     </div>
                   </div>
               </div>
                 <div className="flex items-center gap-1.5 z-10">
                   <button onClick={() => navigate("/child-profiles")} className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-xl transition-colors border border-transparent hover:border-blue-100">
                     View <ChevronRight className="w-3.5 h-3.5" />
                   </button>
                   <button onClick={() => setShowSwitchModal(true)} className="flex items-center gap-1 text-xs font-bold text-purple-600 hover:bg-purple-50 px-3 py-2 rounded-xl transition-colors border border-transparent hover:border-purple-100">
                     <ArrowLeftRight className="w-3.5 h-3.5" /> Switch
                   </button>
                 </div>
             </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2">
               <StatCircle label="Focus Score" score={selectedChild.focus} trend={selectedChild.trendF} bgColor="bg-blue-50" iconText="text-blue-600" icon={Brain} />
               <StatCircle label="Speech Score" score={selectedChild.speech} trend={selectedChild.trendS} bgColor="bg-blue-50" iconText="text-blue-600" icon={MessageCircle} />
               <StatCircle label="Sleep Quality" score={78} trend="↑ 5%" bgColor="bg-slate-50" iconText="text-slate-600" icon={Moon} />
               <StatCircle label="Activity Score" score={selectedChild.activity} trend={selectedChild.trendA} bgColor="bg-blue-50" iconText="text-blue-600" icon={Activity} />
            </div>

            <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
               <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-slate-800">{selectedChild.name}'s Weekly Progress</h3>
                  <button className="text-xs font-bold uppercase tracking-wider bg-slate-50 hover:bg-slate-100 border border-slate-100 text-slate-600 px-3 py-1.5 rounded-lg flex items-center gap-1 transition-colors">
                     This Week <ChevronRight className="w-3 h-3 rotate-90" />
                  </button>
               </div>
               <div className="h-[180px] w-full ml-[-20px]">
                  <ResponsiveContainer width="100%" height="100%">
                     <LineChart data={weeklyData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b', fontWeight: 600 }} dx={-10} ticks={[0, 25, 50, 75, 100]} />
                        <Line type="monotone" dataKey="speech" stroke="#2563eb" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey="focus" stroke="#2dd4bf" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                        <Line type="monotone" dataKey="activity" stroke="#fbbf24" strokeWidth={3} dot={{ r: 4, strokeWidth: 2, fill: '#fff' }} activeDot={{ r: 6 }} />
                     </LineChart>
                  </ResponsiveContainer>
               </div>
               <div className="flex justify-center gap-4 mt-4">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                     <div className="w-2.5 h-2.5 rounded bg-teal-400"></div> Focus
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                     <div className="w-2.5 h-2.5 rounded bg-blue-600"></div> Speech
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                     <div className="w-2.5 h-2.5 rounded bg-amber-400"></div> Activity
                  </div>
               </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
               <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex-1">
                  <div className="flex items-center justify-between mb-4">
                   <h3 className="font-bold text-slate-800 text-sm">Today's Activities</h3>
                   <span onClick={() => navigate("/progress-report")} className="text-[10px] font-bold text-blue-600 uppercase tracking-widest cursor-pointer hover:underline">View All</span>
                  </div>
                  <div className="flex flex-col gap-4">
                      <div onClick={() => navigate(`/games?level=${level}`)} className="flex items-center gap-3 cursor-pointer">
                         <div className="w-8 h-8 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 shrink-0 border border-blue-100">
                            <Gamepad2 className="w-4 h-4" />
                         </div>
                         <div className="flex-1">
                            <p className="text-xs font-bold text-slate-800 leading-tight">Therapy Games</p>
                            <p className="text-[10px] text-slate-500 font-medium">30 min completed</p>
                         </div>
                         <CheckCircle2 className="w-4 h-4 text-teal-500" />
                      </div>
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-teal-50 flex items-center justify-center text-teal-600 shrink-0 border border-teal-100">
                           <Mic className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                           <p className="text-xs font-bold text-slate-800 leading-tight">Speech Practice</p>
                           <p className="text-[10px] text-slate-500 font-medium">20 min completed</p>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-teal-500" />
                     </div>
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center text-amber-500 shrink-0 border border-amber-100">
                           <Moon className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                           <p className="text-xs font-bold text-slate-800 leading-tight">Sleep Tracking</p>
                           <p className="text-[10px] text-slate-500 font-medium">8.5 hrs</p>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-teal-500" />
                     </div>
                     <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center text-slate-600 shrink-0 border border-slate-200">
                           <Activity className="w-4 h-4" />
                        </div>
                        <div className="flex-1">
                           <p className="text-xs font-bold text-slate-800 leading-tight">Physical Activity</p>
                           <p className="text-[10px] text-slate-500 font-medium">45 min</p>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-teal-500" />
                     </div>
                  </div>
               </div>

               <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex-1 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                      <h3 className="font-bold text-slate-800 text-sm">System Alerts</h3>
                      <span onClick={() => navigate("/notifications")} className="text-[10px] font-bold text-blue-600 uppercase tracking-widest cursor-pointer hover:underline">View All</span>
                  </div>
                  <div className="flex flex-col gap-3 flex-1">
                      <div onClick={() => navigate("/alerts?id=AL-2024-0842")} className="bg-rose-50 rounded-xl p-3 border border-rose-100 relative group hover:bg-rose-100 transition-colors cursor-pointer">
                        <div className="flex justify-between items-start mb-1">
                           <div className="flex items-center gap-1.5 text-rose-600">
                              <BellRing className="w-3.5 h-3.5" />
                              <span className="text-[10px] font-bold tracking-wide uppercase">Motion Detect</span>
                           </div>
                           <span className="text-[9px] text-rose-500 font-bold tracking-wider">10:24 AM</span>
                        </div>
                        <p className="text-[10px] text-rose-900 leading-tight pr-4 mt-1">MPU6050 wristband triggered an alert.</p>
                        <ChevronRight className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 text-rose-300 group-hover:text-rose-500" />
                     </div>
                     
                      <div onClick={() => navigate("/live-monitor")} className="bg-blue-50 rounded-xl p-3 border border-blue-100 relative group hover:bg-blue-100 transition-colors cursor-pointer">
                        <div className="flex justify-between items-start mb-1">
                           <div className="flex items-center gap-1.5 text-blue-600">
                              <Eye className="w-3.5 h-3.5" />
                              <span className="text-[10px] font-bold tracking-wide uppercase">Camera Active</span>
                           </div>
                           <span className="text-[9px] text-blue-500 font-bold tracking-wider">09:15 AM</span>
                        </div>
                        <p className="text-[10px] text-blue-900 leading-tight pr-4 mt-1">Live monitoring is currently active.</p>
                        <ChevronRight className="w-3 h-3 absolute right-2 top-1/2 -translate-y-1/2 text-blue-300 group-hover:text-blue-500" />
                     </div>
                  </div>
                  
                   <button onClick={() => navigate("/notifications")} className="w-full h-9 mt-2 bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-xl text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-colors">
                      <Bell className="w-3 h-3" /> View All Alerts
                   </button>
               </div>
            </div>

            <div className="flex flex-col gap-3">
               <h3 className="text-sm font-bold text-slate-800 tracking-tight">Connected Devices</h3>
               <div className="flex gap-3">
                   <div onClick={() => navigate("/sensor-pairing")} className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm flex-1 relative overflow-hidden group cursor-pointer hover:shadow-md transition-all">
                      <div className="absolute top-0 right-0 p-3 opacity-5">
                        <Watch className="w-16 h-16 text-blue-900" />
                      </div>
                      <div className="flex items-center gap-3 mb-3 relative z-10">
                         <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                            <Watch className="w-5 h-5" />
                         </div>
                         <div>
                            <h4 className="font-bold text-slate-900 text-xs">MPU6050 Band</h4>
                            <p className="text-[10px] text-slate-500">Motion Sensor</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-1.5 relative z-10">
                         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                         <span className="text-[10px] font-bold tracking-wider text-emerald-600 uppercase">Active</span>
                      </div>
                   </div>

                   <div onClick={() => navigate("/live-monitor")} className="bg-white rounded-3xl p-4 border border-slate-100 shadow-sm flex-1 relative overflow-hidden group cursor-pointer hover:shadow-md transition-all">
                      <div className="absolute top-0 right-0 p-3 opacity-5">
                        <Camera className="w-16 h-16 text-blue-900" />
                      </div>
                      <div className="flex items-center gap-3 mb-3 relative z-10">
                         <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600">
                            <Camera className="w-5 h-5" />
                         </div>
                         <div>
                            <h4 className="font-bold text-slate-900 text-xs">Cloud Camera</h4>
                            <p className="text-[10px] text-slate-500">Vision Analysis</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-1.5 relative z-10">
                         <div className="w-2 h-2 rounded-full bg-slate-300"></div>
                         <span className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">Standby</span>
                      </div>
                   </div>
               </div>
            </div>
         </div>
      </div>

      <div className="absolute bottom-0 w-full z-20">
          <BottomNav />
      </div>

      <style>{`
        @keyframes slide-up {
          from { transform: translateY(100%); }
          to { transform: translateY(0); }
        }
        .animate-slide-up { animation: slide-up 0.3s ease-out; }
      `}</style>
      {showSwitchModal && (
        <div className="absolute inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-end justify-center">
          <div className="bg-white rounded-t-3xl w-full max-w-[430px] p-6 pb-10 animate-slide-up">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Switch to Child</h3>
                <p className="text-xs text-slate-500 font-medium">Choose which child's account to open</p>
              </div>
              <button onClick={() => setShowSwitchModal(false)} className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 hover:bg-slate-200 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              {mockChildren.map((child) => (
                <button
                  key={child.id}
                  onClick={() => { setShowSwitchModal(false); navigate(`/child-dashboard?id=${child.id}`); }}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100 hover:bg-blue-50 hover:border-blue-100 transition-all text-left"
                >
                  <div className={`w-12 h-12 ${child.color} rounded-2xl flex items-center justify-center text-white font-bold text-base shadow-md shrink-0`}>
                    {child.avatar}
                  </div>
                  <div className="flex-1">
                    <h4 className="font-bold text-slate-900 text-sm">{child.name}</h4>
                    <p className="text-[10px] text-slate-500 font-medium">{child.grade}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 text-[10px] font-semibold text-blue-600 bg-blue-50 px-2 py-1 rounded-full">
                      <Brain className="w-3 h-3" /> {child.focus}%
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-300" />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
