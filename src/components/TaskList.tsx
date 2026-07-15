import {
  DndContext,
  closestCenter,
} from "@dnd-kit/core";

import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import type { Task } from "../types/task";
import TaskItem from "./TaskItem";

interface Props {
  tasks: Task[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onDragEnd: (event: any) => void;
}

function TaskList({
  tasks,
  onToggle,
  onDelete,
  onDragEnd,
}: Props) {

  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 px-6 py-12 text-center">
        <div className="mb-4 text-5xl">📝</div>

        <h3 className="text-lg font-semibold text-gray-700">
          No tasks found
        </h3>

        <p className="mt-2 text-sm text-gray-500">
          Add your first task to start organizing your day.
        </p>
      </div>
    );
  }

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={onDragEnd}
    >
      <SortableContext
        items={tasks}
        strategy={verticalListSortingStrategy}
      >
        <div className="space-y-4">
          {tasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggle={onToggle}
              onDelete={onDelete}
            />
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
}

export default TaskList;