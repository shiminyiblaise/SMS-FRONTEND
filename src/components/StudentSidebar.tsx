import React, { useState } from 'react';
import { 
  Home, 
  BookOpen, 
  Calendar, 
  FileText,
  Download,
  CreditCard,
  Bell,
  User,
  ChevronDown
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface StudentSidebarProps {
  activeSection: string;
  setActiveSection: (section: string) => void;
  sidebarOpen: boolean;
}

const StudentSidebar: React.FC<StudentSidebarProps> = ({ 
  activeSection, 
  setActiveSection, 
  sidebarOpen 
}) => {
  const [coursesOpen, setCoursesOpen] = useState(false);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'export-results', label: 'Export Results', icon: Download },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const courseItems = [
    { id: 'view-courses', label: 'View Courses', icon: BookOpen },
    { id: 'course-registration', label: 'Course Registration', icon: CreditCard },
    { id: 'my-courses', label: 'My Courses', icon: Calendar },
  ];

  return (
    <aside className={cn(
      "bg-white border-r border-lime-200 w-64 flex-shrink-0 transition-transform duration-300 ease-in-out",
      "lg:translate-x-0",
      sidebarOpen ? "translate-x-0" : "-translate-x-full",
      "fixed lg:sticky top-0 h-screen z-40 lg:z-auto"
    )}>
      <div className="p-4 border-b border-lime-200 bg-lime-50">
        <h2 className="text-lg font-semibold text-lime-800">Student Portal</h2>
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
            onClick={() => setCoursesOpen(!coursesOpen)}
            className={cn(
              "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-colors",
              courseItems.some(item => activeSection === item.id) 
                ? "bg-lime-100 text-lime-800 border border-lime-200" 
                : "text-gray-700 hover:bg-lime-50 hover:text-lime-700"
            )}
          >
            <BookOpen className="h-5 w-5" />
            <span className="flex-1">Courses</span>
            <ChevronDown className={cn(
              "h-4 w-4 transition-transform duration-200",
              coursesOpen && "rotate-180"
            )} />
          </button>

          {coursesOpen && (
            <div className="ml-4 space-y-1 bg-lime-50 rounded-lg p-2">
              {courseItems.map((item) => {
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

export default StudentSidebar;