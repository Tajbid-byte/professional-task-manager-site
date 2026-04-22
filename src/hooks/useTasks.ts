
import { useState, useEffect } from 'react';
import { Task, Status } from '../types';

const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Design New Dashboard UI',
    description: 'Create high-fidelity wireframes and mockups for the main dashboard view.',
    priority: 'high',
    status: 'in-progress',
    dueDate: new Date(Date.now() + 86400000 * 2).toISOString().split('T')[0],
    category: 'Work',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Update Documentation',
    description: 'Review and update the API documentation for the latest release.',
    priority: 'medium',
    status: 'todo',
    dueDate: new Date(Date.now() + 86400000 * 5).toISOString().split('T')[0],
    category: 'Work',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Monthly Financial Report',
    description: 'Prepare the financial summary for the previous month.',
    priority: 'high',
    status: 'completed',
    dueDate: new Date().toISOString().split('T')[0],
    category: 'Finance',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Client Meeting Prep',
    description: 'Gather requirements for the upcoming project kickoff.',
    priority: 'medium',
    status: 'todo',
    dueDate: new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0],
    category: 'Work',
    createdAt: new Date().toISOString(),
  },
  {
    id: '5',
    title: 'Workout Session',
    description: 'Focus on cardio and upper body strength.',
    priority: 'low',
    status: 'todo',
    dueDate: new Date().toISOString().split('T')[0],
    category: 'Health',
    createdAt: new Date().toISOString(),
  },
  {
    id: '6',
    title: 'Bug Fixes - Mobile App',
    description: 'Fix navigation issues on iOS devices.',
    priority: 'high',
    status: 'in-progress',
    dueDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
    category: 'Work',
    createdAt: new Date().toISOString(),
  },
  {
    id: '7',
    title: 'Server Maintenance',
    description: 'Database optimization and security patches.',
    priority: 'high',
    status: 'todo',
    dueDate: new Date(Date.now() + 86400000 * 1).toISOString().split('T')[0],
    category: 'Urgent',
    createdAt: new Date().toISOString(),
  },
  {
    id: '8',
    title: 'Plan Summer Vacation',
    description: 'Book flights and research hotels in Bali.',
    priority: 'low',
    status: 'todo',
    dueDate: new Date(Date.now() + 86400000 * 30).toISOString().split('T')[0],
    category: 'Personal',
    createdAt: new Date().toISOString(),
  },
  {
    id: '9',
    title: 'Read 20 pages of "Clean Code"',
    description: 'Maintain daily reading habit.',
    priority: 'medium',
    status: 'completed',
    dueDate: new Date().toISOString().split('T')[0],
    category: 'General',
    createdAt: new Date().toISOString(),
  }
];

import { Project } from '../types';

const MOCK_PROJECTS: Project[] = [
  { id: '1', name: 'Work', description: 'Office and professional tasks', color: '#6366f1', createdAt: new Date().toISOString() },
  { id: '2', name: 'Personal', description: 'Home and family tasks', color: '#ec4899', createdAt: new Date().toISOString() },
  { id: '3', name: 'Health', description: 'Fitness and wellness goals', color: '#10b981', createdAt: new Date().toISOString() },
];

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('taskmaster_tasks');
    if (saved) return JSON.parse(saved);
    return MOCK_TASKS;
  });

  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('taskmaster_projects');
    if (saved) return JSON.parse(saved);
    return MOCK_PROJECTS;
  });

  useEffect(() => {
    localStorage.setItem('taskmaster_tasks', JSON.stringify(tasks));
  }, [tasks]);

  useEffect(() => {
    localStorage.setItem('taskmaster_projects', JSON.stringify(projects));
  }, [projects]);

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, ...updates } : task))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const moveTask = (id: string, status: Status) => {
    updateTask(id, { status });
  };

  const addProject = (project: Omit<Project, 'id' | 'createdAt'>) => {
    const newProject: Project = {
      ...project,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setProjects((prev) => [...prev, newProject]);
  };

  const deleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  return {
    tasks,
    projects,
    addTask,
    updateTask,
    deleteTask,
    moveTask,
    addProject,
    deleteProject,
  };
};
