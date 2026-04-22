
import React from 'react';
import { Task } from '../../types';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  TrendingUp
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer
} from 'recharts';

interface DashboardProps {
  tasks: Task[];
}

export const Dashboard: React.FC<DashboardProps> = ({ tasks }) => {
  const completedTasks = tasks.filter(t => t.status === 'completed').length;
  const inProgressTasks = tasks.filter(t => t.status === 'in-progress').length;
  const highPriorityTasks = tasks.filter(t => t.priority === 'high' && t.status !== 'completed').length;
  const completionRate = tasks.length > 0 ? Math.round((completedTasks / tasks.length) * 100) : 0;

  const exportTasks = () => {
    const headers = ['Title', 'Description', 'Priority', 'Status', 'Due Date', 'Category'];
    const csvContent = [
      headers.join(','),
      ...tasks.map(t => [
        `"${t.title.replace(/"/g, '""')}"`,
        `"${t.description.replace(/"/g, '""')}"`,
        t.priority,
        t.status,
        t.dueDate,
        t.category
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    link.setAttribute('href', url);
    link.setAttribute('download', 'tasks_export.csv');
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const stats = [
    { 
      label: 'Total Tasks', 
      value: tasks.length, 
      icon: TrendingUp, 
      color: 'text-indigo-600', 
      bg: 'bg-indigo-100' 
    },
    { 
      label: 'Completed', 
      value: completedTasks, 
      icon: CheckCircle2, 
      color: 'text-green-600', 
      bg: 'bg-green-100' 
    },
    { 
      label: 'In Progress', 
      value: inProgressTasks, 
      icon: Clock, 
      color: 'text-blue-600', 
      bg: 'bg-blue-100' 
    },
    { 
      label: 'High Priority', 
      value: highPriorityTasks, 
      icon: AlertCircle, 
      color: 'text-red-600', 
      bg: 'bg-red-100' 
    },
  ];

  const recentTasks = [...tasks]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Welcome back, Mashfiquzzaman Tajbid!</h2>
          <p className="text-slate-500">Here's what's happening with your projects today.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-xl border border-slate-200 flex items-center gap-3">
          <div className="text-right">
            <p className="text-xs font-medium text-slate-500">Productivity Score</p>
            <p className="text-lg font-bold text-indigo-600">{completionRate}%</p>
          </div>
          <div className="h-10 w-10 rounded-full border-4 border-slate-100 border-t-indigo-500 flex items-center justify-center">
            <TrendingUp className="h-4 w-4 text-indigo-500" />
          </div>
        </div>
        <button 
          onClick={exportTasks}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 underline underline-offset-4"
        >
          Export Tasks (CSV)
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <p className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</p>
              </div>
              <div className={`${stat.bg} ${stat.color} p-3 rounded-xl`}>
                <stat.icon className="h-6 w-6" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">Recent Tasks</h3>
            <button className="text-sm text-indigo-600 font-semibold hover:text-indigo-700">View all</button>
          </div>
          <div className="space-y-4">
            {recentTasks.length > 0 ? (
              recentTasks.map((task) => (
                <div key={task.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className={task.status === 'completed' ? 'text-green-500' : 'text-slate-300'}>
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-slate-900">{task.title}</p>
                    <p className="text-xs text-slate-500">{task.category}</p>
                  </div>
                  <div className="text-xs text-slate-400">
                    {new Date(task.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-center text-slate-500 py-8">No tasks yet</p>
            )}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900">Task Distribution</h3>
            <div className="flex gap-2">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Categories</span>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={['Work', 'Personal', 'Health', 'Finance', 'General', 'Urgent'].map(cat => ({
                name: cat,
                total: tasks.filter(t => t.category === cat).length,
                completed: tasks.filter(t => t.category === cat && t.status === 'completed').length
              }))}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#94a3b8' }} />
                <YAxis hide />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  cursor={{ fill: '#f8fafc' }}
                />
                <Bar dataKey="total" fill="#6366f1" radius={[4, 4, 0, 0]} barSize={24} />
                <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
