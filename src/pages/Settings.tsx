import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, User, Bell, Shield, Eye, Moon, Globe, Database, Smartphone, LogOut, ChevronRight, Lock, CircleUser, Palette, Wifi, HelpCircle, Info, Download, Cloud, Camera, Mic, Volume2, Languages, Clock, Trash2, Users } from "lucide-react";
import { BottomNav } from "@/src/components/layout/BottomNav";

type SettingItem = {
  id: string;
  label: string;
  description: string;
  icon: any;
  color: string;
  bg: string;
  type: "toggle" | "link" | "select";
  value?: boolean | string;
};

type SettingSection = {
  title: string;
  items: SettingItem[];
};

export default function SettingsPage() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<SettingSection[]>([
    {
      title: "Account",
      items: [
        { id: "profile", label: "Profile Information", description: "Name, email, phone", icon: CircleUser, color: "text-blue-600", bg: "bg-blue-50", type: "link" },
        { id: "password", label: "Password & Security", description: "Change password, 2FA", icon: Lock, color: "text-indigo-600", bg: "bg-indigo-50", type: "link" },
      ],
    },
    {
      title: "Children",
      items: [
        { id: "children", label: "Children Accounts", description: "Manage children (3 registered)", icon: Users, color: "text-purple-600", bg: "bg-purple-50", type: "link" },
      ],
    },
    {
      title: "Notifications",
      items: [
        { id: "push", label: "Push Notifications", description: "Receive push alerts", icon: Bell, color: "text-amber-600", bg: "bg-amber-50", type: "toggle", value: true },
        { id: "alerts", label: "Alert Notifications", description: "Critical sensor alerts", icon: Shield, color: "text-rose-600", bg: "bg-rose-50", type: "toggle", value: true },
        { id: "reminders", label: "Daily Reminders", description: "Routine & session reminders", icon: Clock, color: "text-teal-600", bg: "bg-teal-50", type: "toggle", value: false },
        { id: "achievements", label: "Achievements", description: "Milestone celebrations", icon: Eye, color: "text-purple-600", bg: "bg-purple-50", type: "toggle", value: true },
      ],
    },
    {
      title: "Appearance",
      items: [
        { id: "theme", label: "Theme", description: "Light, Dark, System", icon: Palette, color: "text-pink-600", bg: "bg-pink-50", type: "select", value: "Light" },
        { id: "font", label: "Font Size", description: "Small, Medium, Large", icon: Volume2, color: "text-orange-600", bg: "bg-orange-50", type: "select", value: "Medium" },
        { id: "language", label: "Language", description: "English, Arabic, Urdu", icon: Languages, color: "text-cyan-600", bg: "bg-cyan-50", type: "select", value: "English" },
      ],
    },
    {
      title: "Monitoring",
      items: [
        { id: "camera", label: "Camera Access", description: "Enable cloud camera feed", icon: Camera, color: "text-blue-600", bg: "bg-blue-50", type: "toggle", value: true },
        { id: "mic", label: "Microphone Access", description: "Enable speech analysis", icon: Mic, color: "text-teal-600", bg: "bg-teal-50", type: "toggle", value: false },
        { id: "sensors", label: "Sensor Pairing", description: "Manage connected devices", icon: Smartphone, color: "text-emerald-600", bg: "bg-emerald-50", type: "link" },
        { id: "data", label: "Data Sync", description: "Auto-sync to cloud", icon: Cloud, color: "text-sky-600", bg: "bg-sky-50", type: "toggle", value: true },
      ],
    },
    {
      title: "Privacy & Data",
      items: [
        { id: "privacy", label: "Privacy Settings", description: "Data sharing controls", icon: Shield, color: "text-violet-600", bg: "bg-violet-50", type: "link" },
        { id: "export", label: "Export Data", description: "Download your data", icon: Download, color: "text-slate-600", bg: "bg-slate-50", type: "link" },
        { id: "delete", label: "Delete Account", description: "Permanently remove data", icon: Trash2, color: "text-rose-600", bg: "bg-rose-50", type: "link" },
      ],
    },
    {
      title: "Support",
      items: [
        { id: "help", label: "Help Center", description: "Guides and FAQs", icon: HelpCircle, color: "text-slate-600", bg: "bg-slate-50", type: "link" },
        { id: "about", label: "About AI Autism Monitoring", description: "Version 2.4.0 (Build 128)", icon: Info, color: "text-slate-600", bg: "bg-slate-50", type: "link" },
      ],
    },
  ]);

  const toggleSetting = (sectionIndex: number, itemId: string) => {
    setSettings(prev => prev.map((section, si) => {
      if (si !== sectionIndex) return section;
      return {
        ...section,
        items: section.items.map(item => {
          if (item.id !== itemId || item.type !== "toggle") return item;
          return { ...item, value: !item.value };
        }),
      };
    }));
  };

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden relative">
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 px-6 pt-12 pb-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-60px] right-[-60px] w-48 h-48 bg-white/20 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="absolute bottom-[-80px] left-[-40px] w-56 h-56 bg-blue-400/30 rounded-full mix-blend-overlay blur-3xl"></div>
        <div className="flex items-center gap-3 mb-4 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20 transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-white drop-shadow-md">Settings</h1>
            <p className="text-sm text-blue-200 font-medium">Manage your preferences</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-6 hide-scrollbar pb-28">
        {settings.map((section, si) => (
          <div key={section.title}>
            <h2 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 px-1">{section.title}</h2>
            <div className="flex flex-col gap-2">
              {section.items.map((item) => {
                const isLink = item.type === "link";
                const isChildrenLink = item.id === "children";
                return (
                  <div
                    key={item.id}
                    onClick={() => { if (isLink && isChildrenLink) navigate("/settings/children"); }}
                    className={`bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3 ${isLink ? "cursor-pointer hover:shadow-md hover:border-slate-200 transition-all" : ""}`}
                  >
                    <div className={`w-10 h-10 rounded-xl ${item.bg} flex items-center justify-center ${item.color} shrink-0`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-slate-800">{item.label}</p>
                      <p className="text-[10px] text-slate-500 font-medium">{item.description}</p>
                    </div>
                    {item.type === "toggle" && (
                      <button onClick={(e) => { e.stopPropagation(); toggleSetting(si, item.id); }} className={`relative w-12 h-6 rounded-full transition-all ${item.value ? "bg-blue-600" : "bg-slate-200"}`}>
                        <div className={`absolute w-5 h-5 bg-white rounded-full shadow-md top-0.5 transition-all ${item.value ? "left-6" : "left-0.5"}`}></div>
                      </button>
                    )}
                    {item.type === "select" && (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 bg-slate-50 px-3 py-1.5 rounded-lg border border-slate-200">
                        <span>{item.value as string}</span>
                        <ChevronRight className="w-3 h-3 rotate-90" />
                      </div>
                    )}
                    {item.type === "link" && (
                      <ChevronRight className="w-4 h-4 text-slate-300" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <button className="w-full h-14 rounded-2xl border-2 border-rose-200 bg-rose-50 flex items-center justify-center gap-2 text-sm font-bold text-rose-600 hover:bg-rose-100 transition-all mt-4">
          <LogOut className="w-5 h-5" /> Sign Out
        </button>
      </div>
      <div className="absolute bottom-0 w-full z-20">
        <BottomNav />
      </div>
    </div>
  );
}
