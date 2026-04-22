
import React from 'react';
import { MoreVertical, Calendar, Flag, CheckCircle2, Circle, Clock } from 'lucide-react';
import { Task } from '../../types';
import { cn } from '../../utils/cn';
import { format } from 'date-fns';
import { motion } from 'framer-motion';

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
  onClick: (task: Task) => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onUpdate, onDelete, onClick }) => {
  const priorityColors = {
    low: 'text-green-600 bg-green-50',
    medium: 'text-yellow-600 bg-yellow-50',
    high: 'text-red-600 bg-red-50',
  };

  const statusColors = {
    todo: 'text-slate-500',
    'in-progress': 'text-blue-500',
    completed: 'text-green-500',
  };

  const cycleStatus = (e: React.MouseEvent) => {
    e.stopPropagation();
    const statuses: Task['status'][] = ['todo', 'in-progress', 'completed'];
    const currentIndex = statuses.indexOf(task.status);
    const nextIndex = (currentIndex + 1) % statuses.length;
    onUpdate(task.id, { status: statuses[nextIndex] });
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01 }}
      onClick={() => onClick(task)}
      className="group bg-white rounded-xl border border-slate-200 p-4 hover:shadow-md transition-all cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-3 flex-1">
          <button 
            onClick={cycleStatus}
            className={cn("mt-1 transition-colors", statusColors[task.status])}
            title={`Status: ${task.status.replace('-', ' ')}`}
          >
            {task.status === 'completed' ? (
              <CheckCircle2 className="h-5 w-5" />
            ) : task.status === 'in-progress' ? (
              <Clock className="h-5 w-5 text-blue-500 animate-pulse" />
            ) : (
              <Circle className="h-5 w-5" />
            )}
          </button>
          <div className="flex-1">
            <h4 className={cn(
              "text-sm font-semibold text-slate-900 leading-tight",
              task.status === 'completed' && "line-through text-slate-400"
            )}>
              {task.title}
            </h4>
            <p className="mt-1 text-xs text-slate-500 line-clamp-2">
              {task.description}
            </p>
          </div>
        </div>
        <button 
          onClick={(e) => { 
            e.stopPropagation();
            if (confirm('Are you sure you want to delete this task?')) {
              onDelete(task.id);
            }
          }}
          className="text-slate-400 hover:text-red-600 p-1 rounded-md hover:bg-red-50 transition-colors"
          title="Delete task"
        >
          <MoreVertical className="h-4 w-4" />
        </button>
      </div>

      {task.tags && task.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-1">
          {task.tags.map(tag => (
            <span key={tag} className="text-[9px] px-1.5 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
              {tag}
            </span>
          ))}
        </div>
      )}

      {task.subtasks && task.subtasks.length > 0 && (
        <div className="mt-3">
          <div className="flex items-center justify-between text-[10px] text-slate-500 mb-1">
            <span>Subtasks</span>
            <span>{task.subtasks.filter(s => s.completed).length}/{task.subtasks.length}</span>
          </div>
          <div className="w-full h-1 bg-slate-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-green-500 transition-all duration-500"
              style={{ width: `${(task.subtasks.filter(s => s.completed).length / task.subtasks.length) * 100}%` }}
            />
          </div>
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3">
        <div className={cn(
          "flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
          priorityColors[task.priority]
        )}>
          <Flag className="h-3 w-3" />
          {task.priority}
        </div>
        
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Calendar className="h-3.5 w-3.5" />
          {format(new Date(task.dueDate), 'MMM d, yyyy')}
        </div>

        {task.category && (
          <div className="flex items-center gap-1.5 text-xs text-slate-500 ml-auto">
            <span className="h-2 w-2 rounded-full bg-indigo-400" />
            {task.category}
          </div>
        )}
      </div>
    </motion.div>
  );
};
