import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { User, BookOpen, Calendar, Award, LogOut } from 'lucide-react';

const StudentDashboard: React.FC = () => {
  const { user, logout } = useAuth();

  const studentStats = [
    {
      title: 'Enrolled Courses',
      value: '6',
      icon: BookOpen,
      color: 'text-lime-600',
      bgColor: 'bg-lime-100'
    },
    {
      title: 'Current Semester',
      value: 'Fall 2024',
      icon: Calendar,
      color: 'text-lime-600',
      bgColor: 'bg-lime-100'
    },
    {
      title: 'GPA',
      value: '3.75',
      icon: Award,
      color: 'text-lime-600',
      bgColor: 'bg-lime-100'
    }
  ];

  const recentCourses = [
    { code: 'CS101', name: 'Introduction to Programming', grade: 'A-' },
    { code: 'MATH201', name: 'Calculus II', grade: 'B+' },
    { code: 'ENG102', name: 'Technical Writing', grade: 'A' },
    { code: 'PHYS201', name: 'Physics I', grade: 'B' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-lime-50 to-lime-100">
      {/* Header */}
      <div className="bg-gradient-to-r from-lime-500 to-lime-600 text-white p-6 shadow-lg">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <User className="h-8 w-8" />
            <div>
              <h1 className="text-2xl font-bold">Welcome, {user?.username}</h1>
              <p className="text-lime-100">Student Portal</p>
            </div>
          </div>
          <Button
            onClick={logout}
            variant="outline"
            className="border-white text-white hover:bg-white hover:text-lime-600"
          >
            <LogOut className="h-4 w-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {studentStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="border-lime-200 hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`p-3 rounded-full ${stat.bgColor}`}>
                      <Icon className={`h-6 w-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                      <p className="text-gray-600">{stat.title}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Recent Courses */}
        <Card className="border-lime-200">
          <CardHeader className="bg-lime-50 border-b border-lime-200">
            <CardTitle className="text-lime-800 flex items-center gap-2">
              <BookOpen className="h-5 w-5" />
              Recent Courses
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-lime-100">
              {recentCourses.map((course, index) => (
                <div key={index} className="p-4 hover:bg-lime-50 transition-colors">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="font-semibold text-gray-900">{course.code}</p>
                      <p className="text-gray-600 text-sm">{course.name}</p>
                    </div>
                    <div className="text-right">
                      <span className="bg-lime-100 text-lime-800 px-2 py-1 rounded-full text-sm font-medium">
                        {course.grade}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border-lime-200">
          <CardHeader className="bg-lime-50 border-b border-lime-200">
            <CardTitle className="text-lime-800">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button className="bg-lime-600 hover:bg-lime-700 text-white">
                View Transcript
              </Button>
              <Button variant="outline" className="border-lime-300 text-lime-700 hover:bg-lime-50">
                Course Registration
              </Button>
              <Button variant="outline" className="border-lime-300 text-lime-700 hover:bg-lime-50">
                Academic Calendar
              </Button>
              <Button variant="outline" className="border-lime-300 text-lime-700 hover:bg-lime-50">
                Support
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default StudentDashboard;