import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { BookOpen, DollarSign, Calendar, Clock, Users } from 'lucide-react';

const StudentCourseManagement: React.FC<{ section: string }> = ({ section }) => {
  const [enrolledCourses, setEnrolledCourses] = useState([
    { id: 1, code: 'CS101', name: 'Introduction to Programming', credits: 3, price: 500, enrolled: true, semester: 'Fall 2024' },
    { id: 2, code: 'MATH201', name: 'Calculus II', credits: 4, price: 600, enrolled: true, semester: 'Fall 2024' },
    { id: 3, code: 'ENG102', name: 'Technical Writing', credits: 2, price: 300, enrolled: true, semester: 'Fall 2024' },
  ]);

  const availableCourses = [
    { id: 4, code: 'CS201', name: 'Data Structures', credits: 3, price: 550, enrolled: false, semester: 'Spring 2025' },
    { id: 5, code: 'PHYS201', name: 'Physics I', credits: 4, price: 650, enrolled: false, semester: 'Spring 2025' },
    { id: 6, code: 'STAT101', name: 'Statistics', credits: 3, price: 500, enrolled: false, semester: 'Spring 2025' },
  ];

  const handleEnroll = (courseId: number) => {
    const course = availableCourses.find(c => c.id === courseId);
    if (course) {
      setEnrolledCourses([...enrolledCourses, { ...course, enrolled: true }]);
      alert(`Successfully enrolled in ${course.name}!`);
    }
  };

  if (section === 'view-courses') {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-lime-800">Available Courses</h1>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableCourses.map((course) => (
            <Card key={course.id} className="border-lime-200 hover:shadow-lg transition-shadow">
              <CardHeader className="bg-lime-50 border-b border-lime-200">
                <CardTitle className="text-lime-800 flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  {course.code}
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <h3 className="font-semibold text-gray-900">{course.name}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {course.credits} Credits
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    ${course.price}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  {course.semester}
                </div>
                <Button 
                  onClick={() => handleEnroll(course.id)}
                  className="w-full bg-lime-600 hover:bg-lime-700 text-white"
                >
                  Enroll Now
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  if (section === 'my-courses') {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-lime-800">My Enrolled Courses</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {enrolledCourses.map((course) => (
            <Card key={course.id} className="border-lime-200">
              <CardHeader className="bg-lime-100 border-b border-lime-200">
                <CardTitle className="text-lime-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <BookOpen className="h-5 w-5" />
                    {course.code}
                  </div>
                  <Badge className="bg-lime-600">Enrolled</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3">
                <h3 className="font-semibold text-gray-900">{course.name}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {course.credits} Credits
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    ${course.price}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600">
                  <Calendar className="h-4 w-4" />
                  {course.semester}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default StudentCourseManagement;