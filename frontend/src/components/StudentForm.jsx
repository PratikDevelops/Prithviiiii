import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

const StudentForm = ({ student, onSubmit }) => {
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');
  const [grade, setGrade] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (student) {
      setName(student.name);
      setMarks(student.marks);
      setGrade(student.grade);
    } else {
      setName('');
      setMarks('');
      setGrade('');
    }
  }, [student]);

  const handleSubmit = async e => {
    e.preventDefault();
    if (!name || !marks || !grade) {
      setError('All fields are required');
      return;
    }
    setError('');

    try {
      if (student) {
        const res = await api.put(`/students/${student._id}`, { name, marks, grade });
        onSubmit(res.data, true);
      } else {
        const res = await api.post('/students', { name, marks, grade });
        onSubmit(res.data, false);
      }
      setName('');
      setMarks('');
      setGrade('');
    } catch {
      setError('Failed to save student');
    }
  };

  return (
    <>
      <style>{`
        form {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
          margin-top: 20px;
          user-select: none;
        }
        form h3 {
          flex-basis: 100%;
          margin-bottom: 12px;
          font-weight: 600;
          color: #444;
        }
        input {
          flex: 1 1 150px;
          min-width: 150px;
          padding: 10px 14px;
          font-size: 1rem;
          border: 2px solid #ccc;
          border-radius: 8px;
          transition: border-color 0.3s ease;
        }
        input:focus {
          border-color: #1565c0;
          outline: none;
        }
        button {
          background-color: #1565c0;
          color: white;
          border: none;
          padding: 10px 28px;
          font-weight: 600;
          font-size: 1rem;
          border-radius: 8px;
          cursor: pointer;
          transition: background-color 0.3s ease;
          flex-shrink: 0;
        }
        button:hover {
          background-color: #0d3b74;
        }
        p.error {
          flex-basis: 100%;
          color: #f44336;
          font-weight: 600;
          margin-top: 10px;
        }

        @media (max-width: 480px) {
          input {
            flex-basis: 100%;
          }
          button {
            flex-basis: 100%;
          }
        }
      `}</style>

      <form onSubmit={handleSubmit}>
        <h3>{student ? 'Edit Student' : 'Add New Student'}</h3>
        <input
          placeholder="Name"
          value={name}
          onChange={e => setName(e.target.value)}
          type="text"
        />
        <input
          type="number"
          placeholder="Marks"
          value={marks}
          onChange={e => setMarks(e.target.value)}
          min="0"
          max="100"
        />
        <input
          placeholder="Grade"
          value={grade}
          onChange={e => setGrade(e.target.value)}
          type="text"
        />
        <button type="submit">{student ? 'Update' : 'Add'}</button>
        {error && <p className="error">{error}</p>}
      </form>
    </>
  );
};

export default StudentForm;
