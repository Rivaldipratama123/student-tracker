import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AddStudentPage from './pages/AddStudentPage';
import StudentDetailPage from './pages/StudentDetailPage';
import './App.css';

function App() {
  // Load data dari localStorage saat pertama kali
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem('students');
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  // Save ke localStorage setiap kali students berubah
  useEffect(() => {
    localStorage.setItem('students', JSON.stringify(students));
  }, [students]);

  const addStudent = (student) => {
    const newStudent = {
      ...student,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setStudents([...students, newStudent]);
  };

  const updateStudent = (updatedStudent) => {
    setStudents(students.map(s =>
      s.id === updatedStudent.id ? updatedStudent : s
    ));
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  return (
    <div className="App">
      <Routes>
        <Route
          path="/"
          element={<HomePage students={students} deleteStudent={deleteStudent} />}
        />
        <Route
          path="/add"
          element={<AddStudentPage addStudent={addStudent} />}
        />
        <Route
          path="/student/:id"
          element={<StudentDetailPage students={students} updateStudent={updateStudent} />}
        />
      </Routes>
    </div>
  );
}

export default App;