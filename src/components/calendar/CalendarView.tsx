
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Task } from '../../types';
import { Button } from '../ui/Button';

interface CalendarViewProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
  onAddNew: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({ tasks, onTaskClick, onAddNew }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const daysInMonth = (year: number, month: number) => new Date(year, month + 1, 0).getDate();
  const firstDayOfMonth = (year: number, month: number) => new Date(year, month, 1).getDay();
  
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const days = daysInMonth(year, month);
  const firstDay = firstDayOfMonth(year, month);
  
  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const prevMonth = () => setCurrentDate(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentDate(new Date(year, month + 1, 1));

  const calendarDays = [];
  // Previous month padding
  for (let i = 0; i < firstDay; i++) {
    calendarDays.push(null);
  }
  // Current month days
  for (let i = 1; i <= days; i++) {
    calendarDays.push(i);
  }

  const getTasksForDay = (day: number) => {
    const dateString = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return tasks.filter(task => task.dueDate === dateString);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">{monthNames[month]} {year}</h1>
          <p className="text-slate-500 text-sm mt-1">Plan your schedule and deadlines</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1">
            <button onClick={prevMonth} className="p-1.5 hover:bg-slate-50 rounded-md"><ChevronLeft className="h-5 w-5" /></button>
            <button onClick={() => setCurrentDate(new Date())} className="px-3 py-1 text-sm font-medium hover:bg-slate-50 rounded-md border-x border-slate-100">Today</button>
            <button onClick={nextMonth} className="p-1.5 hover:bg-slate-50 rounded-md"><ChevronRight className="h-5 w-5" /></button>
          </div>
          <Button onClick={onAddNew}>
            <Plus className="h-4 w-4 mr-2" />
            Add Task
          </Button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
        <div className="grid grid-cols-7 bg-slate-50 border-b border-slate-200">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
            <div key={day} className="py-3 text-center text-xs font-semibold text-slate-500 uppercase tracking-wider">
              {day}
            </div>
          ))}
        </div>
        <div className="grid grid-cols-7 auto-rows-[120px]">
          {calendarDays.map((day, idx) => (
            <div 
              key={idx} 
              className={`border-r border-b border-slate-100 p-2 ${!day ? 'bg-slate-50/50' : ''}`}
            >
              {day && (
                <>
                  <span className={`text-sm font-medium ${
                    day === new Date().getDate() && month === new Date().getMonth() && year === new Date().getFullYear()
                      ? 'bg-indigo-600 text-white w-6 h-6 flex items-center justify-center rounded-full'
                      : 'text-slate-600'
                  }`}>
                    {day}
                  </span>
                  <div className="mt-1 space-y-1 overflow-y-auto max-h-[80px]">
                    {getTasksForDay(day).map(task => (
                      <button
                        key={task.id}
                        onClick={() => onTaskClick(task)}
                        className={`w-full text-left px-1.5 py-0.5 rounded text-[10px] truncate ${
                          task.status === 'completed' 
                            ? 'bg-slate-100 text-slate-500 line-through' 
                            : 'bg-indigo-50 text-indigo-700 border-l-2 border-indigo-500'
                        }`}
                      >
                        {task.title}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
