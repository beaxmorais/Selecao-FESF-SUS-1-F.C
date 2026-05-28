import { create } from "zustand";

import { api, Task, TaskCreate, TaskUpdate } from "@/services/api";

interface TaskState {
  tasks: Task[];
  loadingTasks: boolean;
  submitting: boolean;
  error: string | null;
  fetchTasks: () => Promise<void>;
  createTask: (data: TaskCreate) => Promise<void>;
  updateTask: (id: number, data: TaskUpdate) => Promise<void>;
  deleteTask: (id: number) => Promise<void>;
}

export const useTaskStore = create<TaskState>((set) => ({
  tasks: [],
  loadingTasks: false,
  submitting: false,
  error: null,

  fetchTasks: async () => {
    set({ loadingTasks: true, error: null });
    try {
      const tasks = await api.getTasks();
      set({ tasks, loadingTasks: false });
    } catch (error) {
      set({
        loadingTasks: false,
        error: error instanceof Error ? error.message : "Falha ao carregar tarefas",
      });
    }
  },

  createTask: async (data) => {
    set({ submitting: true, error: null });
    try {
      const newTask = await api.createTask(data);
      set((state) => ({
        tasks: [newTask, ...state.tasks],
        submitting: false,
      }));
    } catch (error) {
      set({
        submitting: false,
        error: error instanceof Error ? error.message : "Falha ao criar tarefa",
      });
    }
  },

  updateTask: async (id, data) => {
    set({ submitting: true, error: null });
    try {
      const updatedTask = await api.updateTask(id, data);
      set((state) => ({
        tasks: state.tasks.map((task) => (task.id === id ? updatedTask : task)),
        submitting: false,
      }));
    } catch (error) {
      set({
        submitting: false,
        error: error instanceof Error ? error.message : "Falha ao atualizar tarefa",
      });
    }
  },

  deleteTask: async (id) => {
    set({ submitting: true, error: null });
    try {
      await api.deleteTask(id);
      set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
        submitting: false,
      }));
    } catch (error) {
      set({
        submitting: false,
        error: error instanceof Error ? error.message : "Falha ao excluir tarefa",
      });
    }
  },
}));
