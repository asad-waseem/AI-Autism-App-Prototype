import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Brain, MessageCircle, Moon, Activity, Gamepad2, Mic, CheckCircle2, UserPlus, Users, Camera, Watch, FileText, ChevronRight, Bell, MoreHorizontal, BellRing, Eye, Settings, ArrowLeft } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer } from "recharts";
import { BottomNav } from "@/src/components/layout/BottomNav";

const weeklyData = [
  { name: 'Mon', focus: 25, speech: 45, activity: 25 },
  { name: 'Tue', focus: 35, speech: 60, activity: 38 },
  { name: 'Wed', focus: 65, speech: 82, activity: 42 },
  { name: 'Thu', focus: 40, speech: 62, activity: 22 },
  { name: 'Fri', focus: 52, speech: 75, activity: 30 },
  { name: 'Sat', focus: 60, speech: 80, activity: 32 },
  { name: 'Sun', focus: 70, speech: 92, activity: 48 },
];

export default function DashboardPage() {
  const navigate = useNavigate();
  const StatCircle = ({ label, score, trend, bgColor, iconText, icon: Icon }: any) => (
    <div className="flex flex-col items-center flex-1 min-w-[70px]">
       <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-3 ${bgColor}`}>
          <Icon className={`w-5 h-5 ${iconText}`} />
       </div>
       <div className="w-16 h-16 rounded-full border-4 border-slate-100 flex items-center justify-center relative mb-2">
          {/* Mock progress circle using conic-gradient - in a real app would use SVG */}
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

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden relative pb-16">
      {/* Background Graphic */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 rounded-b-[3rem] z-0 overflow-hidden shadow-xl shadow-blue-900/10">
         <div className="absolute top-0 left-0 w-full h-full opacity-30">
             <div className="absolute top-[-50px] right-[-50px] w-64 h-64 bg-white/40 rounded-full mix-blend-overlay blur-3xl"></div>
             <div className="absolute bottom-[-100px] left-[-50px] w-80 h-80 bg-blue-400/40 rounded-full mix-blend-overlay blur-3xl"></div>
         </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 w-full h-full overflow-y-auto z-10 pb-24 hide-scrollbar">
          {/* Header */}
          <div className="px-6 pt-14 pb-8 flex items-start justify-between">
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
                <p className="text-sm text-blue-50 font-medium tracking-wide ml-12">Here's how Ahmed is doing today.</p>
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

         <div className="px-5 flex flex-col gap-5">
            {/* Profile Card */}
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm flex items-center gap-4 relative overflow-hidden">
               <div className="absolute top-0 right-0 p-4 opacity-5">
                   <Users className="w-32 h-32 text-blue-900" />
               </div>
               <div className="w-16 h-16 bg-blue-100 rounded-2xl overflow-hidden shrink-0 border border-blue-200 flex justify-center items-center z-10">
                   {/* Avatar placeholder */}
                   <UserPlus className="w-8 h-8 text-blue-600" />
               </div>
               <div className="flex-1 z-10">
                  <h3 className="font-bold text-slate-900 text-lg">Ahmed Ali</h3>
                  <div className="flex items-center gap-2 text-xs text-slate-500 font-medium mb-2 uppercase tracking-wide">
                     <span>Age 8</span>
                     <span>•</span>
                     <span>Grade 3</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[10px] font-bold text-teal-700 bg-teal-50 border border-teal-100 w-fit px-2.5 py-1 rounded-full uppercase tracking-wider">
                     <div className="w-1.5 h-1.5 rounded-full bg-teal-500"></div> Active Session
                  </div>
               </div>
                <button onClick={() => navigate("/child-profiles")} className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:bg-blue-50 px-3 py-2 rounded-xl transition-colors z-10 border border-transparent hover:border-blue-100">
                  View <ChevronRight className="w-3.5 h-3.5" />
                </button>
            </div>

            {/* Stats Row */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex justify-between items-start gap-2">
               <StatCircle label="Focus Score" score={92} trend="↑ 12%" bgColor="bg-blue-50" iconText="text-blue-600" icon={Brain} />
               <StatCircle label="Speech Score" score={85} trend="↑ 8%" bgColor="bg-blue-50" iconText="text-blue-600" icon={MessageCircle} />
               <StatCircle label="Sleep Quality" score={78} trend="↑ 5%" bgColor="bg-slate-50" iconText="text-slate-600" icon={Moon} />
               <StatCircle label="Activity Score" score={90} trend="↑ 10%" bgColor="bg-blue-50" iconText="text-blue-600" icon={Activity} />
            </div>

            {/* Chart Card */}
            <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100">
               <div className="flex items-center justify-between mb-6">
                  <h3 className="font-bold text-slate-800">Weekly Progress</h3>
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

            {/* Split layout: Today's Activities & Recent Alerts */}
            <div className="flex gap-4">
               {/* Activities */}
               <div className="bg-white rounded-3xl p-5 shadow-sm border border-slate-100 flex-1">
                  <div className="flex items-center justify-between mb-4">
                   <h3 className="font-bold text-slate-800 text-sm">Today's Activities</h3>
                   <span onClick={() => navigate("/progress-report")} className="text-[10px] font-bold text-blue-600 uppercase tracking-widest cursor-pointer hover:underline">View All</span>
                  </div>
                  <div className="flex flex-col gap-4">
                      <div onClick={() => navigate("/games")} className="flex items-center gap-3 cursor-pointer">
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

               {/* Alerts */}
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

            {/* Hardware & Sensors Section */}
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
    </div>
  );
}
