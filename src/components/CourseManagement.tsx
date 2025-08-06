import React from 'react';
import { Plus, Trash2, BookOpen } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';

const CourseManagement: React.FC = () => {
  const { courses, addCourse, deleteCourse } = useAppContext();

  const handleAddCourse = () => {
    const name = prompt('Enter course name:');
    if (name && name.trim()) {
      const code = prompt('Enter course code:');
      if (code && code.trim()) {
        addCourse(name, code);
      }
    }
  };

  const handleDeleteCourse = () => {
    if (courses.length === 0) {
      alert('No courses to delete!');
      return;
    }

    const courseList = courses.map((course, index) => `${index + 1}. ${course.code} - ${course.name}`).join('\n');
    const choice = prompt(`Select course to delete:\n${courseList}\n\nEnter number:`);
    
    if (choice && !isNaN(Number(choice))) {
      const index = parseInt(choice) - 1;
      if (index >= 0 && index < courses.length) {
        deleteCourse(index);
      }
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl">Courses Management</CardTitle>
            <div className="flex gap-3">
              <Button onClick={handleAddCourse} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Course
              </Button>
              <Button onClick={handleDeleteCourse} variant="destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Course
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course) => (
          <Card key={course.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer border-2 hover:border-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <BookOpen className="h-6 w-6 text-blue-600" />
                <h3 className="text-lg font-semibold">{course.name}</h3>
              </div>
              <div className="space-y-1 text-sm">
                <p><strong>Code:</strong> {course.code}</p>
                <p><strong>Credits:</strong> {course.credits}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default CourseManagement;