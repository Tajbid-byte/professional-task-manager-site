
import React, { useState } from 'react';
import { Task } from '../../types';
import { TaskCard } from './TaskCard';
import { Plus, SlidersHorizontal } from 'lucide-react';
import { Button } from '../ui/Button';

interface TaskListProps {
  tasks: Task[];
  onUpdateTask: (id: string, updates: Partial<Task>) => void;
  onDeleteTask: (id: string) => void;
  onTaskClick: (task: Task) => void;
  onAddNew: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({ 
  tasks, 
  onUpdateTask, 
  onDeleteTask, 
  onTaskClick,
  onAddNew
}) => {
  const [sortBy, setSortBy] = useState<'newest' | 'oldest' | 'due' | 'priority'>('newest');

  const sortedTasks = [...tasks].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    if (sortBy === 'oldest') return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
    if (sortBy === 'due') return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
    if (sortBy === 'priority') {
      const pMap = { high: 3, medium: 2, low: 1 };
      return pMap[b.priority] - pMap[a.priority];
    }
    return 0;
  });

  if (tasks.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200">
        <div className="h-16 w-16 bg-white rounded-2xl shadow-sm flex items-center justify-center mb-4">
          <Plus className="h-8 w-8 text-slate-400" />
        </div>
        <h3 className="text-lg font-semibold text-slate-900">No tasks found</h3>
        <p className="text-slate-500 mt-1">Get started by creating your first task.</p>
        <Button onClick={onAddNew} className="mt-6" variant="primary">
          Add New Task
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-lg font-bold text-slate-900">Tasks ({tasks.length})</h2>
        <div className="flex items-center gap-2">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg px-2 py-1">
            <SlidersHorizontal className="h-4 w-4 text-slate-400 mr-2" />
            <select 
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-sm bg-transparent border-none focus:ring-0 cursor-pointer"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="due">Due Date</option>
              <option value="priority">Priority</option>
            </select>
          </div>
          <Button size="sm" onClick={onAddNew}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {sortedTasks.map((task) => (
          <TaskCard
            key={task.id}
            task={task}
            onUpdate={onUpdateTask}
            onDelete={onDeleteTask}
            onClick={onTaskClick}
          />
        ))}
      </div>
    </div>
  );
};
