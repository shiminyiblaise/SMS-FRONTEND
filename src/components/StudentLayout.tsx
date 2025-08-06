import React, { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import StudentSidebar from './StudentSidebar';
import StudentCourseManagement from './StudentCourseManagement';
import StudentExportResults from './StudentExportResults';
import { Button } from '@/components/ui/button';
import { Menu, X, User, LogOut } from 'lucide-react';

const StudentLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const { user, logout } = useAuth();

  const renderContent = () => {
    switch (activeSection) {
      case 'export-results':
        return <StudentExportResults />;
      case 'view-courses':
      case 'course-registration':
      case 'my-courses':
        return <StudentCourseManagement section={activeSection} />;
      case 'notifications':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-lime-800">Notifications</h1>
            <div className="bg-lime-50 p-4 rounded-lg border border-lime-200">
              <p className="text-lime-700">No new notifications</p>
            </div>
          </div>
        );
      case 'profile':
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-lime-800">Profile</h1>
            <div className="bg-lime-50 p-6 rounded-lg border border-lime-200">
              <h3 className="font-semibold text-lime-800 mb-2">Student Information</h3>
              <p><strong>Name:</strong> {user?.username}</p>
              <p><strong>Email:</strong> {user?.email}</p>
              <p><strong>Role:</strong> Student</p>
            </div>
          </div>
        );
      default:
        return (
          <div className="space-y-6">
            <h1 className="text-2xl font-bold text-lime-800">Student Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-lime-100 p-6 rounded-lg">
                <h3 className="text-lime-800 font-semibold">Enrolled Courses</h3>
                <p className="text-2xl font-bold text-lime-700">6</p>
              </div>
              <div className="bg-lime-100 p-6 rounded-lg">
                <h3 className="text-lime-800 font-semibold">Current GPA</h3>
                <p className="text-2xl font-bold text-lime-700">3.75</p>
              </div>
              <div className="bg-lime-100 p-6 rounded-lg">
                <h3 className="text-lime-800 font-semibold">Credits</h3>
                <p className="text-2xl font-bold text-lime-700">45</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-50 to-lime-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-lime-500 to-lime-600 text-white p-4 shadow-lg">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-white hover:bg-lime-600"
            >
              {sidebarOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
            <User className="h-6 w-6" />
            <div>
              <h1 className="text-xl font-bold">Welcome, {user?.username}</h1>
              <p className="text-lime-100 text-sm">Student Portal</p>
            </div>
          </div>
          <Button
            onClick={logout}
            variant="outline"
            size="sm"
            className="border-white text-white hover:bg-white hover:text-lime-600"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <div className="flex">
        <StudentSidebar 
          activeSection={activeSection}
          setActiveSection={setActiveSection}
          sidebarOpen={sidebarOpen}
        />
        
        {/* Main Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

export default StudentLayout;