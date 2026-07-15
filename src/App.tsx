import { useState } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import FilterButtons from "./components/FilterButtons";
import useLocalStorage from "./hooks/useLocalStorage";
import type { Task } from "./types/task";
import { arrayMove } from "@dnd-kit/sortable";
import type { DragEndEvent } from "@dnd-kit/core";

function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>("tasks", []);

  const [filter, setFilter] = useState<
    "all" | "active" | "completed"
  >("all");

  const addTask = (text: string) => {
    setTasks([
      ...tasks,
      {
        id: crypto.randomUUID(),
        text,
        completed: false,
      },
    ]);
  };

  const toggleTask = (id: string) => {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const deleteTask = (id: string) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (!over || active.id === over.id) return;

    const oldIndex = tasks.findIndex(
      (task) => task.id === active.id
    );

    const newIndex = tasks.findIndex(
      (task) => task.id === over.id
    );

    setTasks(arrayMove(tasks, oldIndex, newIndex));
  };

  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const completed = tasks.filter(
    (task) => task.completed
  ).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 px-4 py-10">

      <div className="mx-auto max-w-3xl rounded-3xl bg-white/10 p-8 shadow-2xl backdrop-blur-lg">

        <div className="mb-8 text-white">
          <p className="text-blue-200">
            Welcome back 👋
          </p>

          <h1 className="text-5xl font-bold">
            Task Manager
          </h1>

          <p className="mt-2 text-gray-300">
            Manage your tasks smarter and stay productive.
          </p>
        </div>


        <div className="mb-8 grid grid-cols-3 gap-4">

          <div className="rounded-2xl bg-white/20 p-4 text-center text-white">
            <p className="text-3xl font-bold">
              {tasks.length}
            </p>
            <p>Total</p>
          </div>

          <div className="rounded-2xl bg-white/20 p-4 text-center text-white">
            <p className="text-3xl font-bold">
              {tasks.length - completed}
            </p>
            <p>Active</p>
          </div>

          <div className="rounded-2xl bg-white/20 p-4 text-center text-white">
            <p className="text-3xl font-bold">
              {completed}
            </p>
            <p>Done</p>
          </div>

        </div>


        <div className="rounded-2xl bg-white p-6">

          <TaskForm onAddTask={addTask} />

          <FilterButtons
            filter={filter}
            setFilter={setFilter}
          />

          <TaskList
            tasks={filteredTasks}
            onToggle={toggleTask}
            onDelete={deleteTask}
            onDragEnd={handleDragEnd}
          />

        </div>

      </div>

    </div>
  );
}

export default App;