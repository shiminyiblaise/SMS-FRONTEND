import React from 'react';
import { Menu, User, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';
import { useAuth } from '@/contexts/AuthContext';

const Header: React.FC = () => {
  const { sidebarOpen, setSidebarOpen } = useAppContext();
  const { user, logout } = useAuth();
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <header className="bg-gradient-to-r from-lime-500 to-lime-600 text-white p-4 sticky top-0 z-50 shadow-lg">
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden text-white hover:bg-white/20"
          >
            <Menu className="h-6 w-6" />
          </Button>
          <div className="flex items-center gap-3">
            <div className="bg-white/20 p-2 rounded-full">
              <User className="h-7 w-7" />
            </div>
            <span className="text-xl font-bold">EduManage Admin</span>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden sm:block bg-white/10 px-4 py-2 rounded-full backdrop-blur-sm">
            <span className="font-medium">{currentDate}</span>
          </div>
          <div className="flex items-center gap-2 bg-white/10 px-3 py-2 rounded-full">
            <User className="h-4 w-4" />
            <span className="font-medium">{user?.username}</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={logout}
            className="text-white hover:bg-white/20"
            title="Logout"
          >
            <LogOut className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;