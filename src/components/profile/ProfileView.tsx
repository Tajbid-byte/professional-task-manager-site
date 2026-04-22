
import React from 'react';
import { User, Mail, Shield, Bell, Key, Globe, Camera } from 'lucide-react';
import { Button } from '../ui/Button';

export const ProfileView: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="h-32 bg-indigo-600"></div>
        <div className="px-8 pb-8">
          <div className="relative flex justify-between items-end -mt-12 mb-6">
            <div className="relative">
              <div className="h-24 w-24 rounded-2xl bg-white p-1 shadow-lg">
                <div className="h-full w-full rounded-xl bg-indigo-100 flex items-center justify-center text-3xl font-bold text-indigo-600 border-2 border-white">
                  MT
                </div>
              </div>
              <button className="absolute -bottom-2 -right-2 p-1.5 bg-white rounded-lg shadow-md border border-slate-100 text-slate-600 hover:text-indigo-600 transition-colors">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <Button>Edit Profile</Button>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Mashfiquzzaman Tajbid</h2>
            <p className="text-slate-500 font-medium">Senior Product Manager</p>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg text-sm text-slate-600 border border-slate-100">
              <Mail className="h-4 w-4" />
              tajbid@example.com
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 rounded-lg text-sm text-slate-600 border border-slate-100">
              <Globe className="h-4 w-4" />
              Dhaka, Bangladesh
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-2">
          <h3 className="font-bold text-slate-900">Account Settings</h3>
          <p className="text-sm text-slate-500">Manage your account preferences and security settings.</p>
        </div>
        
        <div className="md:col-span-2 space-y-4">
          {[
            { icon: User, label: 'Personal Information', desc: 'Update your name, bio and location' },
            { icon: Shield, label: 'Security & Privacy', desc: 'Manage passwords and two-factor auth' },
            { icon: Bell, label: 'Notifications', desc: 'Configure how you receive alerts' },
            { icon: Key, label: 'Connected Apps', desc: 'Manage access for third-party tools' },
          ].map((item) => (
            <button key={item.label} className="w-full flex items-center gap-4 p-4 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors text-left group">
              <div className="p-2 bg-slate-100 rounded-lg group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors text-slate-600">
                <item.icon className="h-5 w-5" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-slate-900">{item.label}</p>
                <p className="text-xs text-slate-500">{item.desc}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
