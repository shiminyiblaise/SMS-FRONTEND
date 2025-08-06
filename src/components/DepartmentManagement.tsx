import React from 'react';
import { Plus, Trash2, Building } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';

const DepartmentManagement: React.FC = () => {
  const { departments, addDepartment, deleteDepartment } = useAppContext();

  const handleAddDepartment = () => {
    const name = prompt('Enter department name:');
    if (name && name.trim()) {
      addDepartment(name);
    }
  };

  const handleDeleteDepartment = () => {
    if (departments.length === 0) {
      alert('No departments to delete!');
      return;
    }

    const deptList = departments.map((dept, index) => `${index + 1}. ${dept.name}`).join('\n');
    const choice = prompt(`Select department to delete:\n${deptList}\n\nEnter number:`);
    
    if (choice && !isNaN(Number(choice))) {
      const index = parseInt(choice) - 1;
      if (index >= 0 && index < departments.length) {
        deleteDepartment(index);
      }
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl">Department Management</CardTitle>
            <div className="flex gap-3">
              <Button onClick={handleAddDepartment} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Department
              </Button>
              <Button onClick={handleDeleteDepartment} variant="destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Department
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {departments.map((dept) => (
          <Card key={dept.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer border-2 hover:border-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <Building className="h-6 w-6 text-blue-600" />
                <h3 className="text-lg font-semibold">{dept.name}</h3>
              </div>
              <p className="text-gray-600">{dept.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default DepartmentManagement;