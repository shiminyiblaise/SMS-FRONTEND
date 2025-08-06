import React, { useState } from 'react';
import { 
  Home, 
  Building, 
  Book, 
  GraduationCap, 
  ChevronDown,
  BookOpen,
  Calendar,
  BarChart3,
  FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAppContext } from '@/contexts/AppContext';

const Sidebar: React.FC = () => {
  const { sidebarOpen, activeSection, setActiveSection } = useAppContext();
  const [studentProfileOpen, setStudentProfileOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'department', label: 'Department', icon: Building },
    { id: 'program', label: 'Program', icon: Book },
  ];

  const studentProfileItems = [
    { id: 'courses', label: 'Courses', icon: BookOpen },
    { id: 'semester', label: 'Semester', icon: Calendar },
    { id: 'ca-marks', label: 'CA Marks', icon: BarChart3 },
    { id: 'transcript', label: 'End of Semester Transcript', icon: FileText },
  ];

  return (
    <aside className={cn(
      "bg-white border-r border-lime-200 w-64 flex-shrink-0 transition-transform duration-300 ease-in-out",
      "lg:translate-x-0",
      sidebarOpen ? "translate-x-0" : "-translate-x-full",
      "fixed lg:sticky top-0 h-screen z-40 lg:z-auto"
    )}>
      <div className="p-4 border-b border-lime-200 bg-lime-50">
        <h2 className="text-lg font-semibold text-lime-800">Navigation</h2>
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
            onClick={() => setStudentProfileOpen(!studentProfileOpen)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
              studentProfileItems.some(item => activeSection === item.id) 
                ? "bg-lime-100 text-lime-800 border border-lime-200" 
                : "text-gray-700 hover:bg-lime-50 hover:text-lime-700"
            )}
          >
            <GraduationCap className="h-5 w-5" />
            <span className="flex-1">Student Profile</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform duration-200",
              studentProfileOpen && "rotate-180"
            )} />
          </button>

          {studentProfileOpen && (
            <div className="ml-4 space-y-1 bg-lime-50 rounded-lg p-2">
              {studentProfileItems.map((item) => {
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

export default Sidebar;