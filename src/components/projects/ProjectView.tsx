
import React, { useState } from 'react';
import { Project, Task } from '../../types';
import { Plus, Folder, Trash2, CheckSquare } from 'lucide-react';
import { Button } from '../ui/Button';
import { cn } from '../../utils/cn';

interface ProjectViewProps {
  projects: Project[];
  tasks: Task[];
  onAddProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  onDeleteProject: (id: string) => void;
}

export const ProjectView: React.FC<ProjectViewProps> = ({ 
  projects, 
  tasks, 
  onAddProject, 
  onDeleteProject 
}) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newProject, setNewProject] = useState({ name: '', description: '', color: '#6366f1' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newProject.name.trim()) {
      onAddProject(newProject);
      setNewProject({ name: '', description: '', color: '#6366f1' });
      setIsAdding(false);
    }
  };

  const getProjectStats = (projectName: string) => {
    const projectTasks = tasks.filter(t => t.category === projectName);
    const completed = projectTasks.filter(t => t.status === 'completed').length;
    const progress = projectTasks.length > 0 ? (completed / projectTasks.length) * 100 : 0;
    return { total: projectTasks.length, completed, progress };
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Projects</h2>
          <p className="text-slate-500">Manage and organize your tasks into projects.</p>
        </div>
        <Button onClick={() => setIsAdding(true)}>
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </Button>
      </div>

      {isAdding && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm animate-in fade-in slide-in-from-top-4">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Project Name</label>
                <input
                  type="text"
                  required
                  value={newProject.name}
                  onChange={e => setNewProject({...newProject, name: e.target.value})}
                  className="w-full rounded-lg border border-slate-200 p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none"
                  placeholder="e.g. Website Redesign"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700">Theme Color</label>
                <div className="flex gap-2">
                  {['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'].map(color => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setNewProject({...newProject, color})}
                      className={cn(
                        "h-8 w-8 rounded-full border-2 transition-all",
                        newProject.color === color ? "border-slate-900 scale-110" : "border-transparent"
                      )}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700">Description</label>
              <textarea
                value={newProject.description}
                onChange={e => setNewProject({...newProject, description: e.target.value})}
                className="w-full rounded-lg border border-slate-200 p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none h-24"
                placeholder="Briefly describe what this project is about..."
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setIsAdding(false)}>Cancel</Button>
              <Button type="submit">Create Project</Button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project) => {
          const stats = getProjectStats(project.name);
          return (
            <div key={project.id} className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden group">
              <div className="h-2 w-full" style={{ backgroundColor: project.color }} />
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="bg-slate-50 p-2 rounded-lg">
                    <Folder className="h-6 w-6" style={{ color: project.color }} />
                  </div>
                  <button 
                    onClick={() => onDeleteProject(project.id)}
                    className="p-1 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                
                <h3 className="text-lg font-bold text-slate-900 mb-1">{project.name}</h3>
                <p className="text-sm text-slate-500 mb-6 line-clamp-2 h-10">{project.description}</p>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <CheckSquare className="h-4 w-4" />
                      {stats.total} Tasks
                    </span>
                    <span className="font-semibold text-slate-900">{Math.round(stats.progress)}%</span>
                  </div>
                  
                  <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full transition-all duration-500"
                      style={{ 
                        width: `${stats.progress}%`,
                        backgroundColor: project.color 
                      }}
                    />
                  </div>

                  <div className="pt-4 flex items-center gap-4 border-t border-slate-50">
                    <div className="flex -space-x-2">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="h-6 w-6 rounded-full border-2 border-white bg-slate-200 flex items-center justify-center text-[8px] font-bold text-slate-600">
                          {String.fromCharCode(64 + i)}
                        </div>
                      ))}
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium">3 contributors</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
