import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, CalendarDays, Clock, Bell, CheckCircle2, Plus, Trash2, Sun, Coffee, Brain, Moon, ChevronRight, ListTodo, Repeat, AlarmClock } from "lucide-react";
import { Button } from "@/src/components/ui/Button";

type Task = { id: number; text: string; completed: boolean; time: string; steps: string[] };

export default function AdultRoutinesPage() {
  const navigate = useNavigate();
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, text: "Morning routine", completed: true, time: "7:00 AM", steps: ["Wake up", "Stretch", "Brush teeth", "Drink water"] },
    { id: 2, text: "Take medication", completed: true, time: "8:00 AM", steps: ["Check dosage", "Take with food"] },
    { id: 3, text: "Work / Study block", completed: false, time: "9:00 AM", steps: ["Set timer for 25 min", "Focus on one task", "5 min break"] },
    { id: 4, text: "Lunch break", completed: false, time: "12:30 PM", steps: ["Prepare food", "Eat without distractions", "Rest 15 min"] },
    { id: 5, text: "Afternoon exercise", completed: false, time: "3:00 PM", steps: ["Stretch", "Walk or light exercise", "Cool down"] },
    { id: 6, text: "Evening wind-down", completed: false, time: "8:00 PM", steps: ["Dim lights", "No screens", "Read or journal", "Prepare for bed"] },
  ]);
  const [newTask, setNewTask] = useState("");
  const [newTime, setNewTime] = useState("");
  const [expandedTask, setExpandedTask] = useState<number | null>(null);

  const toggleTask = (id: number) => setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  const addTask = () => { if (newTask.trim()) { setTasks([...tasks, { id: Date.now(), text: newTask, completed: false, time: newTime || "Anytime", steps: [] }]); setNewTask(""); setNewTime(""); } };
  const removeTask = (id: number) => setTasks(tasks.filter(t => t.id !== id));

  const completedCount = tasks.filter(t => t.completed).length;

  return (
    <div className="w-full h-full flex flex-col bg-slate-50 overflow-hidden">
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-800 px-6 pt-12 pb-6 shrink-0 relative overflow-hidden">
        <div className="absolute top-[-40px] right-[-40px] w-40 h-40 bg-white/20 rounded-full blur-3xl"></div>
        <div className="flex items-center gap-3 relative z-10">
          <button onClick={() => navigate(-1)} className="w-10 h-10 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl flex items-center justify-center text-white hover:bg-white/20"><ArrowLeft className="w-5 h-5" /></button>
          <div>
            <h1 className="text-xl font-bold text-white drop-shadow-md">Routine Planner</h1>
            <p className="text-xs text-blue-200 font-medium">{completedCount}/{tasks.length} done today</p>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 flex flex-col gap-4 hide-scrollbar pb-8">
        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <ListTodo className="w-5 h-5 text-blue-500" />
            <h3 className="font-bold text-slate-800 text-sm">Today's Schedule</h3>
          </div>
          <div className="flex flex-col gap-2">
            {tasks.map((task) => (
              <div key={task.id} className={`border rounded-2xl overflow-hidden transition-all ${task.completed ? "border-emerald-100 bg-emerald-50/50" : "border-slate-100 bg-white"}`}>
                <div className="flex items-center gap-3 p-3.5">
                  <button onClick={() => toggleTask(task.id)} className={`w-6 h-6 rounded-full border-2 shrink-0 flex items-center justify-center transition-all ${task.completed ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300"}`}>
                    {task.completed && <CheckCircle2 className="w-4 h-4" />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className={`text-sm font-bold ${task.completed ? "text-slate-400 line-through" : "text-slate-800"}`}>{task.text}</p>
                      <span className="text-[10px] font-bold text-slate-400 flex items-center gap-0.5"><Clock className="w-3 h-3" />{task.time}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {task.steps.length > 0 && (
                      <button onClick={() => setExpandedTask(expandedTask === task.id ? null : task.id)} className="text-[10px] font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded-lg hover:bg-blue-100">
                        {task.steps.length} steps
                      </button>
                    )}
                    <button onClick={() => removeTask(task.id)} className="text-slate-300 hover:text-rose-500 p-1"><Trash2 className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
                {expandedTask === task.id && task.steps.length > 0 && (
                  <div className="px-4 pb-3 pt-0">
                    <div className="h-px bg-slate-100 mb-2"></div>
                    {task.steps.map((step, i) => (
                      <div key={i} className="flex items-center gap-2 py-1">
                        <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center text-[9px] font-bold text-slate-500">{i + 1}</div>
                        <span className="text-xs text-slate-600 font-medium">{step}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Plus className="w-5 h-5 text-teal-500" />
            <h3 className="font-bold text-slate-800 text-sm">Add New Task</h3>
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex gap-2">
              <input value={newTask} onChange={e => setNewTask(e.target.value)} placeholder="e.g. Take a walk" className="flex-1 h-11 bg-slate-50 border border-slate-200 rounded-xl px-4 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
              <input value={newTime} onChange={e => setNewTime(e.target.value)} placeholder="Time" className="w-24 h-11 bg-slate-50 border border-slate-200 rounded-xl px-3 text-sm outline-none focus:ring-2 focus:ring-blue-500" />
            </div>
            <Button onClick={addTask} className="w-full h-11 rounded-2xl bg-gradient-to-r from-blue-600 to-blue-500 text-sm font-bold shadow-lg shadow-blue-600/25">
              <Plus className="w-4 h-4 mr-1.5" /> Add to Schedule
            </Button>
          </div>
        </div>

        <div className="bg-gradient-to-br from-teal-500 to-emerald-400 rounded-3xl p-5 shadow-lg relative overflow-hidden">
          <div className="absolute right-0 top-0 w-32 h-32 opacity-10"><AlarmClock className="w-full h-full text-white" /></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1"><Bell className="w-5 h-5 text-yellow-200" /><h3 className="font-bold text-white text-sm">Upcoming Reminder</h3></div>
            <p className="text-white text-lg font-bold">Medication</p>
            <p className="text-teal-100 text-xs font-medium">Next dose in 2 hours • 8:00 AM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
