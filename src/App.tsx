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
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-800 px-4 py-6 sm:py-8 md:py-10">

      <div className="mx-auto w-full max-w-4xl rounded-2xl sm:rounded-3xl bg-white/10 p-4 sm:p-6 md:p-8 shadow-2xl backdrop-blur-xl">

        <div className="mb-8 text-center sm:text-left text-white">

          <p className="text-sm sm:text-base text-blue-200">
            Welcome back 👋
          </p>

          <h1 className="mt-2 text-3xl font-bold leading-tight sm:text-4xl md:text-5xl">
            Task Manager
          </h1>

          <p className="mt-3 text-sm text-gray-300 sm:text-base">
            Manage your tasks smarter and stay productive.
          </p>
        </div>

        {/* Stats */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">

          <div className="rounded-2xl bg-white/20 p-5 text-center text-white backdrop-blur-md">
            <p className="text-2xl font-bold sm:text-3xl">
              {tasks.length}
            </p>
            <p className="mt-1 text-sm text-blue-100">
              Total Tasks
            </p>
          </div>

          <div className="rounded-2xl bg-white/20 p-5 text-center text-white backdrop-blur-md">
            <p className="text-2xl font-bold sm:text-3xl">
              {tasks.length - completed}
            </p>
            <p className="mt-1 text-sm text-blue-100">
              Active
            </p>
          </div>

          <div className="rounded-2xl bg-white/20 p-5 text-center text-white backdrop-blur-md">
            <p className="text-2xl font-bold sm:text-3xl">
              {completed}
            </p>
            <p className="mt-1 text-sm text-blue-100">
              Completed
            </p>
          </div>

        </div>

        <div className="rounded-2xl bg-white p-4 shadow-lg sm:p-6">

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