
import React, { useState } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Dashboard } from './components/dashboard/Dashboard';
import { TaskList } from './components/tasks/TaskList';
import { KanbanBoard } from './components/tasks/KanbanBoard';
import { CalendarView } from './components/calendar/CalendarView';
import { TeamView } from './components/team/TeamView';
import { SettingsView } from './components/settings/SettingsView';
import { ProjectView } from './components/projects/ProjectView';
import { ProfileView } from './components/profile/ProfileView';
import { AIAssistant } from './components/ai/AIAssistant';
import { Modal } from './components/ui/Modal';
import { TaskForm } from './components/tasks/TaskForm';
import { useTasks } from './hooks/useTasks';
import { Task } from './types';
import { Plus, Search, Bell, Menu } from 'lucide-react';
import { Button } from './components/ui/Button';
import { ToastContainer, Toast } from './components/ui/Toast';

const App: React.FC = () => {
  const { tasks, projects, addTask, updateTask, deleteTask, addProject, deleteProject } = useTasks();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | undefined>();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedStatus, setSelectedStatus] = useState<string | 'all'>('all');
  const [toasts, setToasts] = useState<Toast[]>([]);

  const addToast = (message: string, type: Toast['type'] = 'success') => {
    const id = crypto.randomUUID();
    setToasts(prev => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const categories = ['Work', 'Personal', 'Health', 'Finance', 'General', 'Urgent'];

  const handleAddTask = (taskData: Omit<Task, 'id' | 'createdAt'>) => {
    if (editingTask) {
      updateTask(editingTask.id, taskData);
      addToast('Task updated successfully');
    } else {
      addTask(taskData);
      addToast('New task created');
    }
    setIsTaskModalOpen(false);
    setEditingTask(undefined);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setIsTaskModalOpen(true);
  };

  const closeTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(undefined);
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         task.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory ? task.category === selectedCategory : true;
    const matchesStatus = selectedStatus === 'all' ? true : task.status === selectedStatus;
    
    let matchesTab = true;
    if (activeTab === 'important') matchesTab = task.priority === 'high';
    if (activeTab === 'upcoming') {
      const today = new Date().toISOString().split('T')[0];
      matchesTab = task.dueDate >= today && task.status !== 'completed';
    }
    if (activeTab === 'completed') matchesTab = task.status === 'completed';
    if (activeTab === 'calendar') matchesTab = true;
    
    return matchesSearch && matchesCategory && matchesTab && matchesStatus;
  });

  return (
    <div className="flex h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar for Desktop */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        isCollapsed={isSidebarCollapsed}
        setIsCollapsed={setIsSidebarCollapsed}
        className="hidden lg:flex"
      />

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div 
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm" 
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed inset-y-0 left-0 w-64 bg-slate-900">
            <Sidebar 
              activeTab={activeTab} 
              setActiveTab={(tab) => {
                setActiveTab(tab);
                setIsMobileMenuOpen(false);
              }} 
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              isCollapsed={false}
              setIsCollapsed={() => {}}
              className="flex"
            />
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Navbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 sm:px-8 shrink-0">
          <div className="flex items-center">
            <button 
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setIsMobileMenuOpen(!isMobileMenuOpen);
                } else {
                  setIsSidebarCollapsed(!isSidebarCollapsed);
                }
              }}
              className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            >
              <Menu className="h-6 w-6" />
            </button>
            <span className="ml-2 font-bold text-slate-900 hidden sm:inline-block">TaskMaster</span>
          </div>

          <div className="flex items-center flex-1 max-w-md bg-slate-100 rounded-lg px-3 py-1.5 mx-2 sm:mx-4">
            <Search className="h-4 w-4 text-slate-400 shrink-0" />
            <input 
              type="text" 
              placeholder="Search tasks..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none focus:ring-0 text-xs sm:text-sm ml-1.5 sm:ml-2 w-full outline-none"
            />
          </div>

          <div className="hidden md:flex items-center gap-2 mr-4">
            <select 
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="bg-white border border-slate-200 text-slate-600 text-xs rounded-lg px-2 py-1 outline-none"
            >
              <option value="all">All Status</option>
              <option value="todo">To Do</option>
              <option value="in-progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <select 
              value={selectedCategory || 'all'}
              onChange={(e) => setSelectedCategory(e.target.value === 'all' ? null : e.target.value)}
              className="bg-white border border-slate-200 text-slate-600 text-xs rounded-lg px-2 py-1 outline-none"
            >
              <option value="all">All Projects</option>
              {projects.map(p => (
                <option key={p.id} value={p.name}>{p.name}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 sm:gap-4">
            <button className="p-2 text-slate-400 hover:text-slate-600 relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <Button 
              size="sm" 
              onClick={() => setIsTaskModalOpen(true)}
              className="hidden sm:flex"
            >
              <Plus className="h-4 w-4 mr-1.5" />
              New Task
            </Button>
            <Button 
              size="sm" 
              onClick={() => setIsTaskModalOpen(true)}
              className="sm:hidden p-2 rounded-full"
            >
              <Plus className="h-5 w-5" />
            </Button>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8">
          <div className="max-w-7xl mx-auto">
            {(() => {
              switch (activeTab) {
                case 'dashboard':
                  return <Dashboard tasks={tasks} />;
                case 'calendar':
                  return (
                    <CalendarView 
                      tasks={tasks} 
                      onTaskClick={openEditModal}
                      onAddNew={() => setIsTaskModalOpen(true)}
                    />
                  );
                case 'board':
                  return (
                    <KanbanBoard 
                      tasks={tasks}
                      onUpdateTask={(id, updates) => {
                        updateTask(id, updates);
                        addToast('Status updated');
                      }}
                      onDeleteTask={(id) => {
                        deleteTask(id);
                        addToast('Task deleted', 'error');
                      }}
                      onTaskClick={openEditModal}
                      onAddNew={() => setIsTaskModalOpen(true)}
                    />
                  );
                case 'team':
                  return <TeamView />;
                case 'projects':
                  return (
                    <ProjectView 
                      projects={projects} 
                      tasks={tasks} 
                      onAddProject={(p) => {
                        addProject(p);
                        addToast('Project created successfully');
                      }}
                      onDeleteProject={(id) => {
                        deleteProject(id);
                        addToast('Project deleted', 'error');
                      }}
                    />
                  );
                case 'settings':
                  return <SettingsView />;
                case 'profile':
                  return <ProfileView />;
                case 'tasks':
                case 'upcoming':
                case 'important':
                case 'completed':
                default:
                  return (
                    <TaskList 
                      tasks={filteredTasks} 
                      onUpdateTask={(id, updates) => {
                        updateTask(id, updates);
                        addToast('Task updated');
                      }}
                      onDeleteTask={(id) => {
                        deleteTask(id);
                        addToast('Task deleted', 'error');
                      }}
                      onTaskClick={openEditModal}
                      onAddNew={() => setIsTaskModalOpen(true)}
                    />
                  );
              }
            })()}
          </div>
        </main>
      </div>

      {/* Task Modal */}
      <Modal 
        isOpen={isTaskModalOpen} 
        onClose={closeTaskModal}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
      >
        <TaskForm 
          onSubmit={handleAddTask} 
          initialData={editingTask}
          onCancel={closeTaskModal}
        />
      </Modal>

      {/* AI Assistant */}
      <AIAssistant tasks={tasks} projects={projects} />

      {/* Notifications */}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </div>
  );
};

export default App;
