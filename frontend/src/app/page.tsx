"use client";

import { useEffect, useState } from "react";

import TaskForm from "@/components/TaskForm";
import TaskList from "@/components/TaskList";
import { Task } from "@/services/api";
import { useTaskStore } from "@/store/taskStore";

export default function HomePage() {
  const { fetchTasks, error } = useTaskStore();
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  return (
    <main>
      <h1>Gerenciador de Tarefas</h1>

      {error && <div className="error">{error}</div>}

      <TaskForm editingTask={editingTask} onCancelEdit={() => setEditingTask(null)} />
      <TaskList onEdit={setEditingTask} />
    </main>
  );
}
