import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, FileText, Calendar, Award } from 'lucide-react';

const StudentExportResults: React.FC = () => {
  const studentInfo = {
    name: 'John Doe',
    id: 'STU2024001',
    program: 'Computer Science',
    semester: 'Fall 2024',
    gpa: '3.75'
  };

  const grades = [
    { course: 'CS101', name: 'Introduction to Programming', credits: 3, grade: 'A-', points: 3.7 },
    { course: 'MATH201', name: 'Calculus II', credits: 4, grade: 'B+', points: 3.3 },
    { course: 'ENG102', name: 'Technical Writing', credits: 2, grade: 'A', points: 4.0 },
    { course: 'PHYS201', name: 'Physics I', credits: 4, grade: 'B', points: 3.0 },
  ];

  const handleExportPDF = () => {
    // Mock PDF export functionality
    const content = `
STUDENT RESULT SLIP
==================

Student Information:
Name: ${studentInfo.name}
Student ID: ${studentInfo.id}
Program: ${studentInfo.program}
Semester: ${studentInfo.semester}
GPA: ${studentInfo.gpa}

Course Results:
${grades.map(g => `${g.course} - ${g.name}: ${g.grade} (${g.credits} credits)`).join('\n')}

Total Credits: ${grades.reduce((sum, g) => sum + g.credits, 0)}
`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${studentInfo.name}_Results_${studentInfo.semester}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-lime-800">Export Results</h1>
        <Button 
          onClick={handleExportPDF}
          className="bg-lime-600 hover:bg-lime-700 text-white flex items-center gap-2"
        >
          <Download className="h-4 w-4" />
          Export as PDF
        </Button>
      </div>

      <Card className="border-lime-200">
        <CardHeader className="bg-lime-50 border-b border-lime-200">
          <CardTitle className="text-lime-800 flex items-center gap-2">
            <FileText className="h-5 w-5" />
            Student Result Slip Preview
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          {/* Student Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-lime-50 rounded-lg">
            <div>
              <p className="text-sm text-gray-600">Student Name</p>
              <p className="font-semibold text-gray-900">{studentInfo.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Student ID</p>
              <p className="font-semibold text-gray-900">{studentInfo.id}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Program</p>
              <p className="font-semibold text-gray-900">{studentInfo.program}</p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Semester</p>
              <p className="font-semibold text-gray-900">{studentInfo.semester}</p>
            </div>
          </div>

          {/* Grades Table */}
          <div>
            <h3 className="text-lg font-semibold text-lime-800 mb-4 flex items-center gap-2">
              <Award className="h-5 w-5" />
              Course Results
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full border border-lime-200 rounded-lg">
                <thead className="bg-lime-100">
                  <tr>
                    <th className="p-3 text-left text-lime-800 font-semibold">Course Code</th>
                    <th className="p-3 text-left text-lime-800 font-semibold">Course Name</th>
                    <th className="p-3 text-center text-lime-800 font-semibold">Credits</th>
                    <th className="p-3 text-center text-lime-800 font-semibold">Grade</th>
                    <th className="p-3 text-center text-lime-800 font-semibold">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((grade, index) => (
                    <tr key={index} className="border-t border-lime-200 hover:bg-lime-50">
                      <td className="p-3 font-medium text-gray-900">{grade.course}</td>
                      <td className="p-3 text-gray-700">{grade.name}</td>
                      <td className="p-3 text-center text-gray-700">{grade.credits}</td>
                      <td className="p-3 text-center">
                        <span className="bg-lime-100 text-lime-800 px-2 py-1 rounded-full text-sm font-medium">
                          {grade.grade}
                        </span>
                      </td>
                      <td className="p-3 text-center text-gray-700">{grade.points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-lime-100 rounded-lg">
            <div className="text-center">
              <p className="text-sm text-lime-700">Total Credits</p>
              <p className="text-xl font-bold text-lime-800">
                {grades.reduce((sum, g) => sum + g.credits, 0)}
              </p>
            </div>
            <div className="text-center">
              <p className="text-sm text-lime-700">Current GPA</p>
              <p className="text-xl font-bold text-lime-800">{studentInfo.gpa}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-lime-700">Semester</p>
              <p className="text-xl font-bold text-lime-800">{studentInfo.semester}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default StudentExportResults;