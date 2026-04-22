
import React from 'react';
import { Task, Status } from '../../types';
import { TaskCard } from './TaskCard';
import { Plus, MoreHorizontal } from 'lucide-react';
import { Button } from '../ui/Button';

interface KanbanBoardProps {
  tasks: Task[];
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
  onTaskClick: (task: Task) => void;
  onAddNew: () => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({
  tasks,
  onUpdateTask,
  onDeleteTask,
  onTaskClick,
  onAddNew,
}) => {
  const columns: { id: Status; title: string; color: string }[] = [
    { id: 'todo', title: 'To Do', color: 'bg-slate-200' },
    { id: 'in-progress', title: 'In Progress', color: 'bg-blue-200' },
    { id: 'completed', title: 'Completed', color: 'bg-green-200' },
  ];

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, status: Status) => {
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onUpdateTask(taskId, { status });
    }
  };

  const handleDragStart = (e: React.DragEvent, taskId: string) => {
    e.dataTransfer.setData('taskId', taskId);
  };

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-slate-900">Project Board</h2>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="hidden sm:flex">
            Share
          </Button>
          <Button size="sm" onClick={onAddNew}>
            <Plus className="h-4 w-4 mr-1.5" />
            Add Task
          </Button>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-x-auto pb-4 min-h-[500px]">
        {columns.map((column) => (
          <div
            key={column.id}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
            className="flex-1 min-w-[300px] flex flex-col gap-4 bg-slate-100/50 p-4 rounded-2xl"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`h-2.5 w-2.5 rounded-full ${column.color.replace('200', '500')}`} />
                <h3 className="font-bold text-slate-700 uppercase text-xs tracking-wider">
                  {column.title}
                </h3>
                <span className="ml-2 px-2 py-0.5 bg-white text-slate-500 rounded text-[10px] font-bold">
                  {tasks.filter((t) => t.status === column.id).length}
                </span>
              </div>
              <button className="text-slate-400 hover:text-slate-600">
                <MoreHorizontal className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 flex flex-col gap-3">
              {tasks
                .filter((t) => t.status === column.id)
                .map((task) => (
                  <div
                    key={task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task.id)}
                    className="cursor-grab active:cursor-grabbing"
                  >
                    <TaskCard
                      task={task}
                      onUpdate={onUpdateTask}
                      onDelete={onDeleteTask}
                      onClick={onTaskClick}
                    />
                  </div>
                ))}
              
              <button
                onClick={onAddNew}
                className="group flex items-center justify-center gap-2 p-3 rounded-xl border-2 border-dashed border-slate-200 text-slate-400 hover:border-slate-300 hover:text-slate-500 hover:bg-white transition-all"
              >
                <Plus className="h-4 w-4" />
                <span className="text-sm font-medium">Add task</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
