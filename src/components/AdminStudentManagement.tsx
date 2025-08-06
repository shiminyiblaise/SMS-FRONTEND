import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { UserPlus, Users, Edit, UserX, Search } from 'lucide-react';

interface Student {
  id: number;
  name: string;
  email: string;
  studentId: string;
  program: string;
  status: 'active' | 'suspended';
  gpa: string;
}

const AdminStudentManagement: React.FC<{ section: string }> = ({ section }) => {
  const [students, setStudents] = useState<Student[]>([
    { id: 1, name: 'John Doe', email: 'john@email.com', studentId: 'STU001', program: 'Computer Science', status: 'active', gpa: '3.75' },
    { id: 2, name: 'Jane Smith', email: 'jane@email.com', studentId: 'STU002', program: 'Mathematics', status: 'active', gpa: '3.85' },
    { id: 3, name: 'Bob Johnson', email: 'bob@email.com', studentId: 'STU003', program: 'Physics', status: 'suspended', gpa: '2.95' },
  ]);

  const [newStudent, setNewStudent] = useState({
    name: '', email: '', program: '', studentId: ''
  });

  const [editingStudent, setEditingStudent] = useState<Student | null>(null);

  const handleCreateStudent = () => {
    if (newStudent.name && newStudent.email && newStudent.program && newStudent.studentId) {
      const student: Student = {
        id: students.length + 1,
        ...newStudent,
        status: 'active',
        gpa: '0.00'
      };
      setStudents([...students, student]);
      setNewStudent({ name: '', email: '', program: '', studentId: '' });
      alert('Student created successfully!');
    }
  };

  const handleSuspendStudent = (id: number) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, status: s.status === 'active' ? 'suspended' : 'active' } : s
    ));
  };

  const handleDeleteStudent = (id: number) => {
    if (confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(s => s.id !== id));
    }
  };

  if (section === 'create-student') {
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-lime-800">Create New Student</h1>
        
        <Card className="border-lime-200">
          <CardHeader className="bg-lime-50 border-b border-lime-200">
            <CardTitle className="text-lime-800 flex items-center gap-2">
              <UserPlus className="h-5 w-5" />
              Student Information
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                  className="border-lime-300 focus:border-lime-500"
                />
              </div>
              <div>
                <Label htmlFor="studentId">Student ID</Label>
                <Input
                  id="studentId"
                  value={newStudent.studentId}
                  onChange={(e) => setNewStudent({...newStudent, studentId: e.target.value})}
                  className="border-lime-300 focus:border-lime-500"
                />
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                  className="border-lime-300 focus:border-lime-500"
                />
              </div>
              <div>
                <Label htmlFor="program">Program</Label>
                <Input
                  id="program"
                  value={newStudent.program}
                  onChange={(e) => setNewStudent({...newStudent, program: e.target.value})}
                  className="border-lime-300 focus:border-lime-500"
                />
              </div>
            </div>
            <Button 
              onClick={handleCreateStudent}
              className="bg-lime-600 hover:bg-lime-700 text-white"
            >
              Create Student
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (section === 'manage-students') {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-lime-800">Manage Students</h1>
          <div className="flex items-center gap-2">
            <Search className="h-4 w-4 text-gray-500" />
            <Input placeholder="Search students..." className="w-64 border-lime-300" />
          </div>
        </div>
        
        <Card className="border-lime-200">
          <CardHeader className="bg-lime-50 border-b border-lime-200">
            <CardTitle className="text-lime-800 flex items-center gap-2">
              <Users className="h-5 w-5" />
              All Students ({students.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-lime-100">
                  <tr>
                    <th className="p-3 text-left text-lime-800">Student ID</th>
                    <th className="p-3 text-left text-lime-800">Name</th>
                    <th className="p-3 text-left text-lime-800">Email</th>
                    <th className="p-3 text-left text-lime-800">Program</th>
                    <th className="p-3 text-left text-lime-800">GPA</th>
                    <th className="p-3 text-left text-lime-800">Status</th>
                    <th className="p-3 text-left text-lime-800">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student.id} className="border-t border-lime-200 hover:bg-lime-50">
                      <td className="p-3 font-medium">{student.studentId}</td>
                      <td className="p-3">{student.name}</td>
                      <td className="p-3">{student.email}</td>
                      <td className="p-3">{student.program}</td>
                      <td className="p-3">{student.gpa}</td>
                      <td className="p-3">
                        <Badge className={student.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>
                          {student.status}
                        </Badge>
                      </td>
                      <td className="p-3">
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="border-lime-300">
                            <Edit className="h-3 w-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleSuspendStudent(student.id)}
                            className={student.status === 'active' ? 'border-red-300 text-red-600' : 'border-green-300 text-green-600'}
                          >
                            <UserX className="h-3 w-3" />
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDeleteStudent(student.id)}
                            className="border-red-300 text-red-600"
                          >
                            Delete
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return null;
};

export default AdminStudentManagement;