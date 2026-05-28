"use client";

import { FormEvent, useEffect, useState } from "react";

import { Task } from "@/services/api";
import { useTaskStore } from "@/store/taskStore";

interface TaskFormProps {
  editingTask: Task | null;
  onCancelEdit: () => void;
}

export default function TaskForm({ editingTask, onCancelEdit }: TaskFormProps) {
  const { createTask, updateTask, submitting } = useTaskStore();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description ?? "");
      setCompleted(editingTask.completed);
    } else {
      setTitle("");
      setDescription("");
      setCompleted(false);
    }
  }, [editingTask]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!title.trim()) {
      return;
    }

    if (editingTask) {
      await updateTask(editingTask.id, {
        title: title.trim(),
        description: description.trim() || null,
        completed,
      });
      onCancelEdit();
    } else {
      await createTask({
        title: title.trim(),
        description: description.trim() || null,
        completed,
      });
      setTitle("");
      setDescription("");
      setCompleted(false);
    }
  };

  return (
    <section className="card">
      <h2>{editingTask ? "Editar tarefa" : "Nova tarefa"}</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="title">Título</label>
          <input
            id="title"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Digite o título da tarefa"
            required
          />
        </div>

        <div>
          <label htmlFor="description">Descrição</label>
          <textarea
            id="description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Descrição opcional"
          />
        </div>

        <div className="checkbox-row">
          <input
            id="completed"
            type="checkbox"
            checked={completed}
            onChange={(event) => setCompleted(event.target.checked)}
          />
          <label htmlFor="completed">Concluída</label>
        </div>

        <div className="task-actions">
          <button className="primary" type="submit" disabled={submitting}>
            {editingTask ? "Salvar alterações" : "Criar tarefa"}
          </button>
          {editingTask && (
            <button className="secondary" type="button" onClick={onCancelEdit}>
              Cancelar
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
