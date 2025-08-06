import React from 'react';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAppContext } from '@/contexts/AppContext';

const ProgramManagement: React.FC = () => {
  const { programs, addProgram, deleteProgram } = useAppContext();

  const handleAddProgram = () => {
    const name = prompt('Enter program name:');
    if (name && name.trim()) {
      addProgram(name);
    }
  };

  const handleDeleteProgram = () => {
    if (programs.length === 0) {
      alert('No programs to delete!');
      return;
    }

    const programList = programs.map((program, index) => `${index + 1}. ${program.name}`).join('\n');
    const choice = prompt(`Select program to delete:\n${programList}\n\nEnter number:`);
    
    if (choice && !isNaN(Number(choice))) {
      const index = parseInt(choice) - 1;
      if (index >= 0 && index < programs.length) {
        deleteProgram(index);
      }
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex justify-between items-center">
            <CardTitle className="text-2xl">Program Management</CardTitle>
            <div className="flex gap-3">
              <Button onClick={handleAddProgram} className="bg-blue-600 hover:bg-blue-700">
                <Plus className="h-4 w-4 mr-2" />
                Add Program
              </Button>
              <Button onClick={handleDeleteProgram} variant="destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Program
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {programs.map((program) => (
          <Card key={program.id} className="hover:shadow-lg transition-all duration-200 cursor-pointer border-2 hover:border-blue-500">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-3">
                <GraduationCap className="h-6 w-6 text-blue-600" />
                <h3 className="text-lg font-semibold">{program.name}</h3>
              </div>
              <div className="space-y-2 text-sm">
                <p><strong>Full Name:</strong> {program.fullName}</p>
                <p><strong>Duration:</strong> {program.duration}</p>
                <p><strong>Level:</strong> {program.level}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ProgramManagement;