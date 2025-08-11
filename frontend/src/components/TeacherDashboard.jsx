import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';
import StudentList from './StudentList';
import StudentForm from './StudentForm';

const TeacherDashboard = () => {
  const [students, setStudents] = useState([]);
  const [editStudent, setEditStudent] = useState(null);
  const [error, setError] = useState('');

  const fetchStudents = async () => {
    try {
      const res = await api.get('/students');
      setStudents(res.data);
    } catch (err) {
      setError('Failed to load students');
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleEdit = (student) => setEditStudent(student);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this student?')) {
      try {
        await api.delete(`/students/${id}`);
        setStudents(students.filter(s => s._id !== id));
      } catch {
        setError('Failed to delete student');
      }
    }
  };

  const handleFormSubmit = (student, isEdit) => {
    if (isEdit) {
      setStudents(students.map(s => (s._id === student._id ? student : s)));
    } else {
      setStudents([...students, student]);
    }
    setEditStudent(null);
  };

  const logout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <>
      <style>{`
        /* Full screen */
        html, body, #root {
          height: 100%;
          margin: 0;
          background: #f0f4f8;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          color: #222;
        }
        body {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }

        /* Header fixed */
        header {
          position: fixed;
          top: 0; left: 0; right: 0;
          height: 60px;
          background-color: #1565c0;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 30px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.15);
          color: white;
          user-select: none;
          z-index: 1000;
        }
        header h1 {
          margin: 0;
          font-weight: 700;
          font-size: 1.6rem;
        }
        .logout-button {
          background-color: #f44336;
          border: none;
          color: white;
          padding: 8px 22px;
          font-weight: 600;
          font-size: 1rem;
          border-radius: 6px;
          cursor: pointer;
          box-shadow: 0 4px 10px rgba(244,67,54,0.4);
          transition: background-color 0.3s ease, box-shadow 0.3s ease;
        }
        .logout-button:hover {
          background-color: #d32f2f;
          box-shadow: 0 6px 14px rgba(211,47,47,0.5);
        }
        .logout-button:active {
          transform: scale(0.97);
        }

        /* Main content */
        main {
          flex: 1;
          padding: 80px 40px 40px; /* leave space for fixed header */
          width: 100%;
          max-width: 1200px;
          margin: 0 auto;
          box-sizing: border-box;
        }

        h2 {
          margin-top: 0;
          font-weight: 600;
          margin-bottom: 20px;
          color: #444;
          user-select: none;
        }

        /* Error message */
        .error-msg {
          color: #f44336;
          font-weight: 600;
          margin-bottom: 20px;
        }

        /* Responsive tweaks */
        @media (max-width: 700px) {
          main {
            padding: 80px 20px 30px;
            max-width: 100%;
          }
          .logout-button {
            padding: 8px 16px;
            font-size: 0.9rem;
          }
        }
      `}</style>

      <header>
        <h1>Teacher Dashboard</h1>
        <button className="logout-button" onClick={logout}>Logout</button>
      </header>

      <main>
        {error && <p className="error-msg">{error}</p>}

        <h2>{editStudent ? 'Edit Student' : 'Add Student'}</h2>
        <StudentForm student={editStudent} onSubmit={handleFormSubmit} />

        <h2 style={{ marginTop: '40px' }}>Students List</h2>
        <StudentList students={students} onEdit={handleEdit} onDelete={handleDelete} />
      </main>
    </>
  );
};

export default TeacherDashboard;
