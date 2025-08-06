import React, { useState } from 'react';
import { AppContext } from './AppContext';
import { toast } from '@/components/ui/use-toast';

const initialDepartments = [
  { id: 1, name: 'Computer Science', icon: 'laptop-code', description: 'Software development and technology' },
  { id: 2, name: 'Engineering', icon: 'cogs', description: 'Mechanical, Civil, and Electrical Engineering' },
  { id: 3, name: 'Business Administration', icon: 'briefcase', description: 'Management and Business Studies' },
  { id: 4, name: 'Health Sciences', icon: 'heartbeat', description: 'Medical and Health-related programs' },
  { id: 5, name: 'Liberal Arts', icon: 'book-open', description: 'Literature, History, and Social Sciences' },
  { id: 6, name: 'Natural Sciences', icon: 'flask', description: 'Biology, Chemistry, Physics, and Mathematics' }
];

const initialPrograms = [
  { id: 1, name: 'HND', fullName: 'Higher National Diploma', duration: '2 years', level: 'Diploma' },
  { id: 2, name: 'Bachelors', fullName: "Bachelor's Degree", duration: '4 years', level: 'Undergraduate' },
  { id: 3, name: 'Masters', fullName: "Master's Degree", duration: '2 years', level: 'Postgraduate' },
  { id: 4, name: 'PhD', fullName: 'Doctor of Philosophy', duration: '3-5 years', level: 'Doctorate' }
];

const initialCourses = [
  { id: 1, name: 'Introduction to Programming', code: 'CS101', credits: 3 },
  { id: 2, name: 'Database Systems', code: 'CS201', credits: 3 },
  { id: 3, name: 'Web Development', code: 'CS301', credits: 4 },
  { id: 4, name: 'Data Structures', code: 'CS102', credits: 3 },
  { id: 5, name: 'Software Engineering', code: 'CS401', credits: 4 },
  { id: 6, name: 'Machine Learning', code: 'CS501', credits: 3 }
];

const initialStudents = [
  { id: 1, name: 'John Doe', program: 'Bachelors', department: 'Computer Science' },
  { id: 2, name: 'Jane Smith', program: 'Masters', department: 'Engineering' },
  { id: 3, name: 'Mike Johnson', program: 'HND', department: 'Business Administration' }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('dashboard');
  const [departments, setDepartments] = useState(initialDepartments);
  const [programs, setPrograms] = useState(initialPrograms);
  const [courses, setCourses] = useState(initialCourses);
  const [students] = useState(initialStudents);
  const [caMarks, setCAMarks] = useState<any[]>([]);

  const toggleSidebar = () => setSidebarOpen(prev => !prev);

  const addDepartment = (name: string) => {
    const newDept = {
      id: departments.length + 1,
      name: name.trim(),
      icon: 'building',
      description: 'New department'
    };
    setDepartments([...departments, newDept]);
    toast({ title: 'Success', description: `Department "${name}" added successfully!` });
  };

  const deleteDepartment = (index: number) => {
    const deletedDept = departments[index];
    setDepartments(departments.filter((_, i) => i !== index));
    toast({ title: 'Success', description: `Department "${deletedDept.name}" deleted successfully!` });
  };

  const addProgram = (name: string) => {
    const newProgram = {
      id: programs.length + 1,
      name: name.trim(),
      fullName: name.trim(),
      duration: '4 years',
      level: 'Undergraduate'
    };
    setPrograms([...programs, newProgram]);
    toast({ title: 'Success', description: `Program "${name}" added successfully!` });
  };

  const deleteProgram = (index: number) => {
    const deletedProgram = programs[index];
    setPrograms(programs.filter((_, i) => i !== index));
    toast({ title: 'Success', description: `Program "${deletedProgram.name}" deleted successfully!` });
  };

  const addCourse = (name: string, code: string) => {
    const newCourse = {
      id: courses.length + 1,
      name: name.trim(),
      code: code.trim().toUpperCase(),
      credits: 3
    };
    setCourses([...courses, newCourse]);
    toast({ title: 'Success', description: `Course "${name}" added successfully!` });
  };

  const deleteCourse = (index: number) => {
    const deletedCourse = courses[index];
    setCourses(courses.filter((_, i) => i !== index));
    toast({ title: 'Success', description: `Course "${deletedCourse.name}" deleted successfully!` });
  };

  const saveCAMarks = (studentId: number, courseId: number, marks: number) => {
    const student = students.find(s => s.id === studentId);
    const course = courses.find(c => c.id === courseId);
    
    if (!student || !course) return;

    const caRecord = {
      studentId,
      studentName: student.name,
      courseId,
      courseName: course.name,
      courseCode: course.code,
      marks,
      date: new Date().toISOString()
    };

    setCAMarks([...caMarks, caRecord]);
    toast({ title: 'Success', description: `CA marks saved for ${student.name} in ${course.name}!` });
  };

  return (
    <AppContext.Provider
      value={{
        sidebarOpen,
        toggleSidebar,
        activeSection,
        setActiveSection,
        departments,
        programs,
        courses,
        students,
        caMarks,
        addDepartment,
        deleteDepartment,
        addProgram,
        deleteProgram,
        addCourse,
        deleteCourse,
        saveCAMarks,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};