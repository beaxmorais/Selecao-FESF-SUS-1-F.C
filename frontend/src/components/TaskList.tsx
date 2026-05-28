"use client";

import { Task } from "@/services/api";
import { useTaskStore } from "@/store/taskStore";

interface TaskListProps {
  onEdit: (task: Task) => void;
}

export default function TaskList({ onEdit }: TaskListProps) {
  const { tasks, loadingTasks, submitting, deleteTask } = useTaskStore();

  if (loadingTasks && tasks.length === 0) {
    return (
      <section className="card">
        <p>Carregando tarefas...</p>
      </section>
    );
  }

  if (tasks.length === 0) {
    return (
      <section className="card">
        <p className="empty">Nenhuma tarefa cadastrada ainda.</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Lista de tarefas</h2>
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginTop: "1rem" }}>
        {tasks.map((task) => (
          <article key={task.id} className="task-item">
            <div className="task-header">
              <div>
                <p className="task-title">{task.title}</p>
                <p className="task-meta">
                  Criada em {new Date(task.created_at).toLocaleString("pt-BR")}
                </p>
              </div>
              <span className={`status ${task.completed ? "done" : "pending"}`}>
                {task.completed ? "Concluída" : "Pendente"}
              </span>
            </div>

            {task.description && <p>{task.description}</p>}

            <div className="task-actions">
              <button className="secondary" type="button" onClick={() => onEdit(task)}>
                Editar
              </button>
              <button
                className="danger"
                type="button"
                onClick={() => deleteTask(task.id)}
                disabled={submitting}
              >
                Excluir
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
