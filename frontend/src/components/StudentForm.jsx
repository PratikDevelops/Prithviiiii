import React, { useEffect, useState } from 'react';
import api from '../api/axiosConfig';

const StudentForm = ({ student, onSubmit }) => {
  const [name, setName] = useState('');
  const [subjects, setSubjects] = useState([{ subject: '', marks: '' }]);
  const [error, setError] = useState('');

  useEffect(() => {
    if (student) {
      setName(student.name);
      setSubjects(student.subjects || [{ subject: '', marks: '' }]);
    } else {
      setName('');
      setSubjects([{ subject: '', marks: '' }]);
    }
  }, [student]);

  const calculateResults = () => {
    const totalMarks = subjects.reduce((sum, s) => sum + Number(s.marks || 0), 0);
    const percentage = subjects.length
      ? (totalMarks / (subjects.length * 100)) * 100
      : 0;
    let grade = 'F';
    if (percentage >= 90) grade = 'A';
    else if (percentage >= 75) grade = 'B';
    else if (percentage >= 50) grade = 'C';
    return { totalMarks, percentage: percentage.toFixed(2), grade };
  };

  const handleSubjectChange = (index, field, value) => {
    const updated = [...subjects];
    updated[index][field] = value;
    setSubjects(updated);
  };

  const addSubject = () => {
    setSubjects([...subjects, { subject: '', marks: '' }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || subjects.some((s) => !s.subject || !s.marks)) {
      setError('Please fill all fields');
      return;
    }
    setError('');
    const { totalMarks, percentage, grade } = calculateResults();

    try {
      const payload = { name, subjects, totalMarks, percentage, grade };
      let res;
      if (student) {
        res = await api.put(`/students/${student._id}`, payload);
        onSubmit(res.data, true);
      } else {
        res = await api.post('/students', payload);
        onSubmit(res.data, false);
      }
      setName('');
      setSubjects([{ subject: '', marks: '' }]);
    } catch {
      setError('Failed to save student');
    }
  };

  return (
    <>
      <style>
        {`
          body {
            background: linear-gradient(135deg, #f0f4f8, #d9e4f5);
            margin: 0;
            font-family: Arial, sans-serif;
          }

          .student-form {
            background: white;
            border-radius: 15px;
            padding: 25px;
            max-width: 550px;
            margin: 30px auto;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
            animation: fadeIn 0.5s ease-in-out;
          }

          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }

          .student-form h3 {
            text-align: center;
            margin-bottom: 25px;
            color: #2d3748;
            font-size: 22px;
          }

          .student-form input {
            padding: 12px;
            border-radius: 8px;
            border: 1px solid #ccc;
            font-size: 15px;
            flex: 1;
            outline: none;
            transition: all 0.25s ease;
          }

          .student-form input:focus {
            border-color: #4a90e2;
            box-shadow: 0 0 6px rgba(74, 144, 226, 0.4);
            transform: scale(1.02);
          }

          /* Gap after Student Name field */
          .name-field {
            margin-bottom: 20px;
          }

          .subject-row {
            display: flex;
            gap: 15px;
            margin-bottom: 15px; /* more space between subject rows */
          }

          .button-row {
            display: flex;
            gap: 10px;
            margin-top: 20px;
          }

          .student-form button {
            flex: 1;
            padding: 12px;
            border: none;
            border-radius: 8px;
            font-size: 15px;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.25s ease-in-out;
          }

          .student-form button:hover {
            transform: translateY(-2px);
            box-shadow: 0 4px 10px rgba(0,0,0,0.15);
          }

          .add-subject-btn {
            background-color: #38a169;
            color: white;
          }

          .add-subject-btn:hover {
            background-color: #2f855a;
          }

          .submit-btn {
            background-color: #4a90e2;
            color: white;
          }

          .submit-btn:hover {
            background-color: #3b7fc2;
          }

          .error-text {
            color: #e53e3e;
            font-size: 14px;
            margin-top: 10px;
            text-align: center;
          }

          @media (max-width: 500px) {
            .subject-row {
              flex-direction: column;
            }
            .button-row {
              flex-direction: column;
            }
          }
        `}
      </style>

      <form onSubmit={handleSubmit} className="student-form">
        <h3>{student ? 'Edit Student' : 'Add New Student'}</h3>

        <input
          className="name-field"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          type="text"
        />

        {subjects.map((s, index) => (
          <div key={index} className="subject-row">
            <input
              placeholder="Subject"
              value={s.subject}
              onChange={(e) => handleSubjectChange(index, 'subject', e.target.value)}
              type="text"
            />
            <input
              type="number"
              placeholder="Marks"
              value={s.marks}
              onChange={(e) => handleSubjectChange(index, 'marks', e.target.value)}
              min="0"
              max="100"
            />
          </div>
        ))}

        <div className="button-row">
          <button type="button" className="add-subject-btn" onClick={addSubject}>
            + Add Subject
          </button>
          <button type="submit" className="submit-btn">
            {student ? 'Update' : 'Add'}
          </button>
        </div>

        {error && <p className="error-text">{error}</p>}
      </form>
    </>
  );
};

export default StudentForm;
