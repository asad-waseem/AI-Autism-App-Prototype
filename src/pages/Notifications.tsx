import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Bell, BellRing, AlertTriangle, CheckCircle2, Clock, MessageCircle, Activity, Watch, Camera, Brain, Moon, Star, Zap, ChevronRight, Settings, Trash2, CheckCheck } from "lucide-react";

type Notification = {
  id: number;
  type: "alert" | "reminder" | "achievement" | "system";
  title: string;
  description: string;
  time: string;
  read: boolean;
  icon: any;
  color: string;
  bg: string;
};

const initialNotifications: Notification[] = [
  { id: 1, type: "alert", title: "Motion Detected", description: "MPU6050 wristband detected sudden movement in living room.", time: "2 min ago", read: false, icon: Watch, color: "text-rose-500", bg: "bg-rose-50" },
  { id: 2, type: "alert", title: "Camera: Face Detected", description: "Ahmed identified in the designated safe zone.", time: "8 min ago", read: false, icon: Camera, color: "text-blue-500", bg: "bg-blue-50" },
  { id: 3, type: "achievement", title: "Focus Milestone", description: "Ahmed achieved 85% focus score today! Great improvement.", time: "1 hour ago", read: false, icon: Brain, color: "text-teal-500", bg: "bg-teal-50" },
  { id: 4, type: "reminder", title: "Speech Practice Due", description: "Daily speech exercise session is scheduled for 4:00 PM.", time: "2 hours ago", read: true, icon: MessageCircle, color: "text-indigo-500", bg: "bg-indigo-50" },
  { id: 5, type: "system", title: "Device Synced", description: "Cloud Camera firmware updated to v3.2.1 successfully.", time: "3 hours ago", read: true, icon: CheckCircle2, color: "text-emerald-500", bg: "bg-emerald-50" },
  { id: 6, type: "achievement", title: "7-Day Streak", description: "Amazing! Ahmed completed all activities for 7 days in a row.", time: "5 hours ago", read: true, icon: Star, color: "text-amber-500", bg: "bg-amber-50" },
  { id: 7, type: "alert", title: "Heart Rate Elevation", description: "Heart rate reading of 98 bpm was detected during activity.", time: "6 hours ago", read: true, icon: Activity, color: "text-rose-500", bg: "bg-rose-50" },
  { id: 8, type: "reminder", title: "Bedtime Routine", description: "Wind-down routine starting in 30 minutes.", time: "8 hours ago", read: true, icon: Moon, color: "text-purple-500", bg: "bg-purple-50" },
  { id: 9, type: "system", title: "Weekly Report Ready", description: "This week's progress report is now available for review.", time: "1 day ago", read: true, icon: BellRing, color: "text-slate-500", bg: "bg-slate-50" },
  { id: 10, type: "achievement", title: "Speech Star", description: "Completed 50 speech exercises! New badge unlocked.", time: "2 days ago", read: true, icon: Zap, color: "text-yellow-500", bg: "bg-yellow-50" },
];

const tabs = ["All", "Alerts", "Achievements", "Reminders", "System"];

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("All");
  const [notifications, setNotifications] = useState(initialNotifications);

  const filtered = activeTab === "All" ? notifications : notifications.filter(n => {
    if (activeTab === "Alerts") return n.type === "alert";
    if (activeTab === "Achievements") return n.type === "achievement";
    if (activeTab === "Reminders") return n.type === "reminder";
    if (activeTab === "System") return n.type === "system";
    return true;
  });

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const markRead = (id: number) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 px-6 pt-12 pb-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-white/20 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-blue-400/30 rounded-full mix-blend-overlay blur-3xl"></div>

        <div className="flex items-center justify-between mb-4 relative z-10">
          <div className="flex items-center gap-3">
            <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white drop-shadow-md">Notifications</h1>
              <p className="text-sm text-blue-200 font-medium">{unreadCount} unread</p>
            </div>
          </div>
          <div className="flex gap-2">
            {unreadCount > 0 && (
              <button onClick={markAllRead} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors" title="Mark all read">
                <CheckCheck className="w-5 h-5" />
              </button>
            )}
            <button className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="sticky top-0 bg-slate-50 z-20 pt-4 pb-2 px-5">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar snap-x">
          {tabs.map((tab) => (
            <button key={tab} onClick={() => setActiveTab(tab)} className={`snap-start shrink-0 px-4 py-2 rounded-xl text-[11px] font-bold transition-all uppercase tracking-wider ${activeTab === tab ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25" : "bg-white text-slate-500 border border-slate-200 hover:bg-slate-100"}`}>
              {tab}
              {tab === "All" && unreadCount > 0 && <span className="ml-1.5 w-5 h-5 bg-rose-500 text-white rounded-full text-[9px] inline-flex items-center justify-center">{unreadCount}</span>}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-4 flex flex-col gap-2 hide-scrollbar pb-8">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-slate-400">
            <Bell className="w-16 h-16 mb-4 opacity-30" />
            <p className="text-sm font-medium">No notifications</p>
            <p className="text-xs mt-1">You're all caught up!</p>
          </div>
        ) : (
          filtered.map((notification) => (
            <div key={notification.id} onClick={() => markRead(notification.id)} className={`rounded-3xl p-4 border transition-all cursor-pointer hover:shadow-md ${notification.read ? "bg-white border-slate-100" : "bg-blue-50/50 border-blue-100"}`}>
              <div className="flex items-start gap-3">
                <div className={`w-10 h-10 rounded-xl ${notification.bg} border flex items-center justify-center ${notification.color} shrink-0`}>
                  <notification.icon className="w-5 h-5" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <h3 className={`text-sm leading-tight ${notification.read ? "font-bold text-slate-800" : "font-bold text-slate-900"}`}>{notification.title}</h3>
                    {!notification.read && <div className="w-2 h-2 rounded-full bg-blue-500 shrink-0"></div>}
                  </div>
                  <p className="text-xs text-slate-500 font-medium leading-relaxed">{notification.description}</p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span className="text-[10px] text-slate-400 font-medium">{notification.time}</span>
                    <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-full ${notification.type === "alert" ? "bg-rose-100 text-rose-600" : notification.type === "achievement" ? "bg-amber-100 text-amber-600" : notification.type === "reminder" ? "bg-indigo-100 text-indigo-600" : "bg-slate-100 text-slate-600"}`}>{notification.type}</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300 shrink-0 mt-2" />
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
