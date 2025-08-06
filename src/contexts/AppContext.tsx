import React, { createContext, useContext, useState } from 'react';
import { toast } from '@/components/ui/use-toast';

interface Department {
  id: number;
  name: string;
  icon: string;
  description: string;
}

interface Program {
  id: number;
  name: string;
  fullName: string;
  duration: string;
  level: string;
}

interface Course {
  id: number;
  name: string;
  code: string;
  credits: number;
}

interface Student {
  id: number;
  name: string;
  program: string;
  department: string;
}

interface CAMark {
  studentId: number;
  studentName: string;
  courseId: number;
  courseName: string;
  courseCode: string;
  marks: number;
  date: string;
}

interface AppContextType {
  sidebarOpen: boolean;
  toggleSidebar: () => void;
  activeSection: string;
  setActiveSection: (section: string) => void;
  departments: Department[];
  programs: Program[];
  courses: Course[];
  students: Student[];
  caMarks: CAMark[];
  addDepartment: (name: string) => void;
  deleteDepartment: (index: number) => void;
  addProgram: (name: string) => void;
  deleteProgram: (index: number) => void;
  addCourse: (name: string, code: string) => void;
  deleteCourse: (index: number) => void;
  saveCAMarks: (studentId: number, courseId: number, marks: number) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
