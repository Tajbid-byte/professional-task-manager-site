
import React from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  Plus, 
  Hash,
  Star,
  LogOut,
  Settings,
  Users,
  Layout,
  User
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { PomodoroTimer } from './PomodoroTimer';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  categories: string[];
  selectedCategory: string | null;
  setSelectedCategory: (cat: string | null) => void;
  isCollapsed: boolean;
  setIsCollapsed: (collapsed: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps & { className?: string }> = ({ 
  activeTab, 
  setActiveTab, 
  categories,
  selectedCategory,
  setSelectedCategory,
  isCollapsed,
  className 
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'All Tasks', icon: CheckSquare },
    { id: 'board', label: 'Board', icon: Layout },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
    { id: 'important', label: 'Important', icon: Star },
    { id: 'projects', label: 'Projects', icon: Layout },
    { id: 'completed', label: 'Completed', icon: CheckSquare },
    { id: 'team', label: 'Team', icon: Users },
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <aside className={cn(
      "flex h-screen flex-col bg-slate-900 text-white transition-all duration-300 ease-in-out",
      isCollapsed ? "w-20" : "w-64",
      className
    )}>
      <div className={cn("flex h-16 items-center", isCollapsed ? "justify-center" : "px-6")}>
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500">
            <CheckSquare className="h-5 w-5 text-white" />
          </div>
          {!isCollapsed && <span className="text-xl font-bold tracking-tight">TaskMaster</span>}
        </div>
      </div>

      <nav className="flex-1 space-y-1 px-3 py-4">
        <div className="mb-4">
          {!isCollapsed && <p className="px-3 text-xs font-semibold uppercase tracking-wider text-slate-400">Main Menu</p>}
          <div className="mt-2 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                title={isCollapsed ? item.label : undefined}
                className={cn(
                  'group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  activeTab === item.id 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white',
                  isCollapsed && "justify-center"
                )}
              >
                <item.icon className="h-5 w-5 shrink-0" />
                {!isCollapsed && <span>{item.label}</span>}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-4">
          {!isCollapsed && (
            <div className="flex items-center justify-between px-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Categories</p>
              <button 
                className="text-slate-400 hover:text-white"
                onClick={() => setSelectedCategory(null)}
                title="Clear filter"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          )}
          <div className="mt-2 space-y-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat === selectedCategory ? null : cat);
                  setActiveTab('tasks');
                }}
                title={isCollapsed ? cat : undefined}
                className={cn(
                  "group flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  selectedCategory === cat 
                    ? "bg-slate-800 text-white" 
                    : "text-slate-300 hover:bg-slate-800 hover:text-white",
                  isCollapsed && "justify-center"
                )}
              >
                <Hash className={cn(
                  "h-4 w-4 shrink-0",
                  selectedCategory === cat ? "text-indigo-400" : "text-slate-500"
                )} />
                {!isCollapsed && <span>{cat}</span>}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <div className="mt-auto">
        <PomodoroTimer isCollapsed={isCollapsed} />
        <div className="border-t border-slate-800 p-4">
          <div className={cn(
            "flex items-center gap-3 rounded-lg p-2 text-sm font-medium text-slate-300 hover:bg-slate-800 hover:text-white transition-colors cursor-pointer",
            isCollapsed && "justify-center"
          )}>
            <div className="h-8 w-8 shrink-0 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-white">
              MT
            </div>
            {!isCollapsed && (
              <div className="flex-1 overflow-hidden text-left">
                <p className="truncate text-white font-semibold">Mashfiquzzaman Tajbid</p>
                <p className="truncate text-[10px] text-slate-400">Premium Account</p>
              </div>
            )}
            {!isCollapsed && <LogOut className="h-4 w-4 shrink-0" />}
          </div>
        </div>
      </div>
    </aside>
  );
};
