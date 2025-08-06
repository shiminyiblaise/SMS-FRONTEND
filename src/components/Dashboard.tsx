import React from 'react';
import { Users, Building, Book } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useAppContext } from '@/contexts/AppContext';

const Dashboard: React.FC = () => {
  const { departments, programs, students } = useAppContext();

  const stats = [
    {
      title: 'Total Students',
      value: students.length,
      icon: Users,
      color: 'text-lime-600',
      bgColor: 'bg-lime-100'
    },
    {
      title: 'Departments',
      value: departments.length,
      icon: Building,
      color: 'text-lime-600',
      bgColor: 'bg-lime-100'
    },
    {
      title: 'Programs',
      value: programs.length,
      icon: Book,
      color: 'text-lime-600',
      bgColor: 'bg-lime-100'
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="bg-gradient-to-r from-lime-500 to-lime-600 text-white border-0">
        <CardContent className="p-8 text-center">
          <h1 className="text-3xl font-bold mb-2">Welcome back Admin</h1>
          <p className="text-lime-100 text-lg">Manage your student information system</p>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} className="hover:shadow-lg transition-shadow duration-200">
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
    </div>
  );
};

export default Dashboard;