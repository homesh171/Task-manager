import { useState } from "react";

interface TaskFormProps {
  onAddTask: (text: string) => void;
}

function TaskForm({ onAddTask }: TaskFormProps) {
  const [text, setText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!text.trim()) return;

    onAddTask(text);
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mb-6 flex flex-col gap-3 sm:flex-row"
    >
      <input
        type="text"
        placeholder="What needs to be done today?"
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="w-full flex-1 rounded-xl border border-gray-300 px-4 py-3 text-gray-700 outline-none transition-all duration-300 placeholder:text-gray-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
      />

      <button
        type="submit"
        className="w-full rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white shadow-md transition-all duration-300 hover:scale-[1.02] hover:bg-blue-700 active:scale-95 sm:w-auto"
      >
        ➕ Add Task
      </button>
    </form>
  );
}

export default TaskForm;