"use client";

import { useState, useEffect } from "react";

// Definição da interface para o TypeScript entender o que é uma tarefa
interface Task {
  id: number;
  text: string;
  completed: boolean;
}

export default function Home() {
  // --- ESTADOS DO TIMER ---
  const [seconds, setSeconds] = useState(1500);
  const [isActive, setIsActive] = useState(false);

  // --- ESTADOS DA LISTA DE TAREFAS ---
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  // Lógica do Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && seconds > 0) {
      interval = setInterval(() => setSeconds((prev) => prev - 1), 1000);
    } else if (seconds === 0) {
      setIsActive(false);
      alert("Sprint finalizada!");
    }
    return () => clearInterval(interval);
  }, [isActive, seconds]);

  // Funções da Lista
  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    const task: Task = { id: Date.now(), text: newTask, completed: false };
    setTasks([...tasks, task]);
    setNewTask("");
  };

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const minutes = Math.floor(seconds / 60);
  const displaySeconds = seconds % 60;

  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center py-20 px-4 text-white font-sans">
      {/* Background Sutil */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-950 to-slate-950 -z-10" />

      {/* SEÇÃO DO TIMER */}
      <div className="p-10 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl text-center max-w-md w-full mb-8">
        <h1 className="text-xs font-light tracking-[0.4em] text-indigo-400 uppercase mb-6">ZenFlow</h1>
        <div className="text-7xl font-black mb-8 tabular-nums">
          {String(minutes).padStart(2, "0")}:{String(displaySeconds).padStart(2, "0")}
        </div>
        <div className="flex gap-3 justify-center">
          <button onClick={() => setIsActive(!isActive)} className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${isActive ? "bg-red-500/20 text-red-400 border border-red-500/30" : "bg-indigo-600 hover:bg-indigo-500 shadow-lg shadow-indigo-500/20"}`}>
            {isActive ? "Pausar" : "Iniciar"}
          </button>
          <button onClick={() => { setIsActive(false); setSeconds(1500); }} className="px-6 py-2 bg-white/5 hover:bg-white/10 rounded-full border border-white/10 text-sm">Reset</button>
        </div>
      </div>

      {/* SEÇÃO DA LISTA DE TAREFAS */}
      <div className="max-w-md w-full p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem]">
        <h2 className="text-xl font-semibold mb-6">Foco do Dia</h2>
        
        <form onSubmit={addTask} className="flex gap-2 mb-6">
          <input 
            type="text" 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="O que vais fazer?" 
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 focus:outline-none focus:border-indigo-500 transition-all placeholder:text-slate-600"
          />
          <button type="submit" className="bg-white text-slate-950 px-4 py-2 rounded-xl font-bold hover:bg-slate-200 transition-all">+</button>
        </form>

        <ul className="space-y-3">
          {tasks.map(task => (
            <li 
              key={task.id} 
              onClick={() => toggleTask(task.id)}
              className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all border ${task.completed ? "bg-emerald-500/10 border-emerald-500/20 text-slate-500" : "bg-white/5 border-white/10 hover:border-white/20"}`}
            >
              <div className={`w-5 h-5 rounded-full border ${task.completed ? "bg-emerald-500 border-emerald-500" : "border-white/30"}`} />
              <span className={task.completed ? "line-through" : ""}>{task.text}</span>
            </li>
          ))}
          {tasks.length === 0 && <p className="text-center text-slate-600 py-4 text-sm italic">Nenhuma tarefa adicionada.</p>}
        </ul>
      </div>
    </main>
  );
}