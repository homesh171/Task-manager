import { CSS } from "@dnd-kit/utilities";
import { useSortable } from "@dnd-kit/sortable";
import type { Task } from "../types/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({
    id: task.id,
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="rounded-2xl border border-gray-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Left Side */}
        <div className="flex min-w-0 flex-1 items-start gap-3">
          {/* Drag Handle */}
          <button
            type="button"
            {...attributes}
            {...listeners}
            className="mt-1 cursor-grab text-gray-400 transition hover:text-blue-600 active:cursor-grabbing"
          >
            ☰
          </button>

          <input
            type="checkbox"
            checked={task.completed}
            onChange={() => onToggle(task.id)}
            className="mt-1 h-5 w-5 cursor-pointer accent-blue-600"
          />

          <p
            className={`min-w-0 break-words text-base ${
              task.completed
                ? "text-gray-400 line-through"
                : "text-gray-800"
            }`}
          >
            {task.text}
          </p>
        </div>

        {/* Delete Button */}
        <button
          onClick={() => onDelete(task.id)}
          className="w-full rounded-xl bg-red-500 px-4 py-2 font-medium text-white transition-all duration-300 hover:bg-red-600 active:scale-95 sm:w-auto"
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

export default TaskItem;