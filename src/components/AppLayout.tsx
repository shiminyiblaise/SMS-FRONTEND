import React from 'react';
import { useAppContext } from '@/contexts/AppContext';
import Header from './Header';
import AdminSidebar from './AdminSidebar';
import Dashboard from './Dashboard';
import DepartmentManagement from './DepartmentManagement';
import ProgramManagement from './ProgramManagement';
import CourseManagement from './CourseManagement';
import AdminStudentManagement from './AdminStudentManagement';
import AdminNotifications from './AdminNotifications';

const AppLayout: React.FC = () => {
  const { activeSection } = useAppContext();

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'department':
        return <DepartmentManagement />;
      case 'program':
        return <ProgramManagement />;
      case 'create-student':
      case 'manage-students':
        return <AdminStudentManagement section={activeSection} />;
      case 'send-notifications':
      case 'upload-notes':
        return <AdminNotifications section={activeSection} />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-50 to-lime-100">
      <Header />
      <div className="flex">
        <AdminSidebar 
          activeSection={activeSection}
          setActiveSection={(section) => {}}
          sidebarOpen={true}
        />
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};
export default AppLayout;