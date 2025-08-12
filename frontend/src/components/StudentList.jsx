import React from 'react';

const StudentList = ({ students, onEdit, onDelete }) => (
  <table border="1" cellPadding="10" style={{ marginTop: 20, width: '100%', borderCollapse: 'collapse' }}>
    <thead>
      <tr>
        <th>Name</th>
        <th>Subjects & Marks</th>
        <th>Total Marks</th>
        <th>Percentage</th>
        <th>Grade</th>
        <th>Actions</th>
      </tr>
    </thead>
    <tbody>
      {students.map(student => (
        <tr key={student._id}>
          <td>{student.name}</td>
          <td>
            {student.subjects && student.subjects.length > 0 ? (
              <ul style={{ margin: 0, paddingLeft: '20px' }}>
                {student.subjects.map((subj, i) => (
                  <li key={i}>
                    {subj.subject}: {subj.marks}
                  </li>
                ))}
              </ul>
            ) : (
              'No subjects'
            )}
          </td>
          <td>{student.totalMarks}</td>
          <td>{student.percentage}%</td>
          <td>{student.grade}</td>
          <td>
            <button onClick={() => onEdit(student)}>Edit</button>
            <button onClick={() => onDelete(student._id)} style={{ marginLeft: 10 }}>
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
);

export default StudentList;
