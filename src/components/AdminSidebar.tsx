import React, { useState } from 'react';
import { 
  Home, 
  Users, 
  UserPlus, 
  UserMinus,
  UserCheck,
  UserX,
  Upload,
  Bell,
  Building,
  Book,
  ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface AdminSidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  sidebarOpen: boolean;
}

const AdminSidebar: React.FC<AdminSidebarProps> = ({ 
  activeSection, 
  setActiveSection, 
  sidebarOpen 
}) => {
  const [studentMgmtOpen, setStudentMgmtOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'department', label: 'Department', icon: Building },
    { id: 'program', label: 'Program', icon: Book },
    { id: 'upload-notes', label: 'Upload Notes', icon: Upload },
    { id: 'send-notifications', label: 'Send Notifications', icon: Bell },
  ];

  const studentMgmtItems = [
    { id: 'create-student', label: 'Create Student', icon: UserPlus },
    { id: 'manage-students', label: 'Manage Students', icon: Users },
    { id: 'edit-student', label: 'Edit Student', icon: UserCheck },
    { id: 'suspend-student', label: 'Suspend Student', icon: UserX },
  ];

  return (
    <aside className={cn(
      "bg-white border-r border-lime-200 w-64 flex-shrink-0 transition-transform duration-300 ease-in-out",
      "lg:translate-x-0",
      sidebarOpen ? "translate-x-0" : "-translate-x-full",
      "fixed lg:sticky top-0 h-screen z-40 lg:z-auto"
    )}>
      <div className="p-4 border-b border-lime-200 bg-lime-50">
        <h2 className="text-lg font-semibold text-lime-800">Admin Panel</h2>
      </div>
      
      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors ${
                isActive 
                  ? 'bg-lime-100 text-lime-800 border border-lime-200' 
                  : 'text-gray-700 hover:bg-lime-50 hover:text-lime-700'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span>{item.label}</span>
            </button>
          );
        })}

        <div className="space-y-1">
          <button
            onClick={() => setStudentMgmtOpen(!studentMgmtOpen)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
              studentMgmtItems.some(item => activeSection === item.id) 
                ? "bg-lime-100 text-lime-800 border border-lime-200" 
                : "text-gray-700 hover:bg-lime-50 hover:text-lime-700"
            )}
          >
            <Users className="h-5 w-5" />
            <span className="flex-1">Student Management</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform duration-200",
              studentMgmtOpen && "rotate-180"
            )} />
          </button>

          {studentMgmtOpen && (
            <div className="ml-4 space-y-1 bg-lime-50 rounded-lg p-2">
              {studentMgmtItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-md text-left text-sm transition-colors",
                      activeSection === item.id 
                        ? "bg-lime-600 text-white" 
                        : "text-lime-700 hover:bg-white hover:text-lime-800"
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </nav>
    </aside>
  );
};

export default AdminSidebar;