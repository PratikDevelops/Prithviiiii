import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

const StudentDashboard = () => {
  const [students, setStudents] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await api.get('/students');
        setStudents(res.data);
      } catch {
        setError('Failed to load students data');
      }
    };
    fetchStudents();
  }, []);

  const logout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  if (error) return <p className="error-msg">{error}</p>;
  if (students.length === 0) return <p className="loading-msg">Loading students data...</p>;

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
          overflow-x: auto;
        }

        /* Heading */
        h3 {
          font-weight: 600;
          font-size: 1.5rem;
          margin-bottom: 25px;
        }

        /* Table styles - full width, spaced out */
        table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0 15px;
          font-size: 1.1rem;
          min-width: 600px;
          user-select: none;
        }
        thead tr {
          background-color: #1565c0;
          color: white;
        }
        thead th {
          padding: 18px 20px;
          text-align: left;
          font-weight: 700;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          white-space: nowrap;
        }
        tbody tr {
          background-color: #ffffff;
          box-shadow: 0 4px 10px rgba(21, 101, 192, 0.1);
          transition: background-color 0.25s ease, transform 0.25s ease;
          border-radius: 6px;
        }
        tbody tr:hover {
          background-color: #e3f2fd;
          transform: translateY(-3px);
        }
        tbody td {
          padding: 16px 20px;
          color: #333333;
          border: none;
          white-space: nowrap;
        }

        /* Error and loading */
        .error-msg, .loading-msg {
          text-align: center;
          font-size: 1.3rem;
          margin-top: 80px;
          color: #f44336;
          font-weight: 600;
        }
        .loading-msg {
          color: #1565c0;
          font-weight: 500;
        }

        /* Responsive */
        @media (max-width: 700px) {
          main {
            padding: 80px 20px 30px;
          }
          table {
            min-width: auto;
            font-size: 1rem;
            border-spacing: 0 10px;
          }
          thead th, tbody td {
            padding: 12px 15px;
          }
          tbody tr:hover {
            transform: none;
          }
        }
      `}</style>

      <header>
        <h1>Student Dashboard</h1>
        <button className="logout-button" onClick={logout}>Logout</button>
      </header>

      <main>
        <h3>All Students Performance:</h3>
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Subjects</th>
              <th>Total Marks</th>
              <th>Percentage</th>
              <th>Grade</th>
            </tr>
          </thead>
          <tbody>
            {students.map(({ _id, name, subjects, totalMarks, percentage, grade }) => (
              <tr key={_id}>
                <td>{name}</td>
                <td>
                  {Array.isArray(subjects) && subjects.length > 0 ? (
                    <ul style={{ margin: 0, paddingLeft: 18 }}>
                      {subjects.map((s, idx) => (
                        <li key={idx}>{s.subject}: {s.marks}</li>
                      ))}
                    </ul>
                  ) : (
                    <span>-</span>
                  )}
                </td>
                <td>{totalMarks}</td>
                <td>{percentage}</td>
                <td>{grade}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </main>
    </>
  );
};

export default StudentDashboard;
