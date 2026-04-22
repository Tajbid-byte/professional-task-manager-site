
import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, X, Minimize2, Maximize2 } from 'lucide-react';
import { Task } from '../../types';
import { cn } from '../../utils/cn';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

import { Project } from '../../types';

interface AIAssistantProps {
  tasks: Task[];
  projects?: Project[];
}

export const AIAssistant: React.FC<AIAssistantProps> = ({ tasks, projects = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { 
      role: 'assistant', 
      content: 'Hello Mashfiquzzaman! I am your AI Task Assistant. How can I help you manage your productivity today?' 
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateAIResponse = (userInput: string) => {
    const query = userInput.toLowerCase();
    
    // Task Analysis
    if (query.includes('how many tasks') || query.includes('summary') || query.includes('status')) {
      const completed = tasks.filter(t => t.status === 'completed').length;
      const total = tasks.length;
      const inProgress = tasks.filter(t => t.status === 'in-progress').length;
      const todo = tasks.filter(t => t.status === 'todo').length;
      
      return `You have ${total} tasks in total. Status breakdown: ${todo} To-Do, ${inProgress} In-Progress, and ${completed} Completed. Your completion rate is ${(total > 0 ? (completed/total)*100 : 0).toFixed(0)}%.`;
    }

    if (query.includes('urgent') || query.includes('high priority') || query.includes('important')) {
      const highPriority = tasks.filter(t => t.priority === 'high' && t.status !== 'completed');
      if (highPriority.length === 0) return "You don't have any pending high-priority tasks. Excellent work!";
      return `I found ${highPriority.length} high-priority tasks for you: ${highPriority.map(t => t.title).join(', ')}. I recommend starting with "${highPriority[0].title}" as it's at the top of your list.`;
    }

    if (query.includes('subtask') || query.includes('progress')) {
      const tasksWithSubtasks = tasks.filter(t => t.subtasks && t.subtasks.length > 0);
      if (tasksWithSubtasks.length === 0) return "You haven't added any subtasks yet. Adding subtasks can help you break down complex projects!";
      
      const totalSub = tasksWithSubtasks.reduce((acc, t) => acc + (t.subtasks?.length || 0), 0);
      const doneSub = tasksWithSubtasks.reduce((acc, t) => acc + (t.subtasks?.filter(s => s.completed).length || 0), 0);
      
      return `You have ${totalSub} subtasks across your projects, with ${doneSub} completed (${((doneSub/totalSub)*100).toFixed(0)}%). Keep chipping away!`;
    }

    if (query.includes('project')) {
      if (projects.length === 0) return "You haven't created any projects yet. Head over to the Projects tab to get organized!";
      const projectStats = projects.map(p => {
        const count = tasks.filter(t => t.category === p.name).length;
        return `${p.name} (${count} tasks)`;
      }).join(', ');
      return `You have ${projects.length} active projects: ${projectStats}. Which one would you like to focus on today?`;
    }

    if (query.includes('help') || query.includes('what can you do')) {
      return "I'm Mashfiquzzaman's Personal AI. I can analyze your tasks, summarize your projects, track subtasks, highlight high-priority items, and give productivity tips. Try asking 'Show my projects' or 'What's my task summary?'.";
    }

    if (query.includes('productivity tip') || query.includes('advice') || query.includes('pomodoro')) {
      const tips = [
        "The Pomodoro timer in your sidebar is perfect for deep work. Try a 25-minute focus session!",
        "Eat the Frog: Tackle your most difficult task first thing in the morning.",
        "Batch similar tasks together (like emails or documentation) to reduce context switching.",
        "Use tags to quickly filter tasks by project or context.",
        "Review your 'Completed' tasks at the end of the week to celebrate your wins!"
      ];
      return tips[Math.floor(Math.random() * tips.length)];
    }

    if (query.includes('hello') || query.includes('hi')) {
      return "Hello! I'm here to help you stay productive. What's on your mind today?";
    }

    return "I'm not quite sure about that, but I can certainly help you with your task management. Try asking about your task summary or for a productivity tip!";
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    
    setIsTyping(true);
    
    // Simulate thinking delay
    setTimeout(() => {
      const response = generateAIResponse(userMessage);
      setMessages(prev => [...prev, { role: 'assistant', content: response }]);
      setIsTyping(false);
    }, 1000);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full bg-indigo-600 text-white shadow-lg shadow-indigo-200 flex items-center justify-center hover:bg-indigo-700 transition-all hover:scale-110 z-50 group"
      >
        <Bot className="h-6 w-6" />
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-indigo-500 border-2 border-white"></span>
        </span>
        <div className="absolute right-full mr-3 bg-slate-800 text-white text-xs py-1.5 px-3 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          AI Assistant
        </div>
      </button>
    );
  }

  return (
    <div className={cn(
      "fixed bottom-6 right-6 w-80 sm:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col z-50 transition-all duration-300 overflow-hidden",
      isMinimized ? "h-14" : "h-[500px]"
    )}>
      {/* Header */}
      <div className="bg-indigo-600 p-4 text-white flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <div className="bg-white/20 p-1.5 rounded-lg">
            <Bot className="h-5 w-5" />
          </div>
          <div>
            <h3 className="font-semibold text-sm">AI Task Assistant</h3>
            <div className="flex items-center gap-1">
              <span className="h-1.5 w-1.5 bg-green-400 rounded-full animate-pulse" />
              <span className="text-[10px] text-indigo-100">Online</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button 
            onClick={() => setIsMinimized(!isMinimized)}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
          >
            {isMinimized ? <Maximize2 className="h-4 w-4" /> : <Minimize2 className="h-4 w-4" />}
          </button>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {!isMinimized && (
        <>
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={cn(
                  "flex flex-col max-w-[85%]",
                  msg.role === 'user' ? "ml-auto items-end" : "items-start"
                )}
              >
                <div className={cn(
                  "px-4 py-2.5 rounded-2xl text-sm shadow-sm",
                  msg.role === 'user' 
                    ? "bg-indigo-600 text-white rounded-tr-none" 
                    : "bg-white text-slate-800 rounded-tl-none border border-slate-100"
                )}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex flex-col items-start max-w-[85%]">
                <div className="bg-white text-slate-800 px-4 py-2.5 rounded-2xl rounded-tl-none border border-slate-100 shadow-sm">
                  <div className="flex gap-1">
                    <span className="h-1.5 w-1.5 bg-slate-300 rounded-full animate-bounce" />
                    <span className="h-1.5 w-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]" />
                    <span className="h-1.5 w-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="px-4 py-2 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto scrollbar-hide">
            {['Status Summary', 'Urgent Tasks', 'Productivity Tip'].map(suggestion => (
              <button
                key={suggestion}
                onClick={() => {
                  setInput(suggestion);
                  // Trigger send manually if needed or just set input
                }}
                className="whitespace-nowrap px-3 py-1 bg-slate-100 hover:bg-indigo-50 hover:text-indigo-600 text-slate-600 rounded-full text-xs transition-colors border border-transparent hover:border-indigo-100"
              >
                {suggestion}
              </button>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 bg-white border-t border-slate-100">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me anything..."
                className="flex-1 bg-slate-100 border-none focus:ring-2 focus:ring-indigo-500 rounded-xl px-4 py-2 text-sm outline-none transition-all"
              />
              <button
                type="submit"
                disabled={!input.trim() || isTyping}
                className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <Send className="h-5 w-5" />
              </button>
            </form>
          </div>
        </>
      )}
    </div>
  );
};
