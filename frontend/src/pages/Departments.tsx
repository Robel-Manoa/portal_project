import React, { useEffect, useState } from 'react';
import axios from 'axios';

export const Departments = () => {
  const [departments, setDepartments] = useState<any[]>([]);

  useEffect(() => {
    axios.get(`${import.meta.env.VITE_BACKEND_API_URL || 'http://localhost:4000'}/api/departments`).then((response) => setDepartments(response.data)).catch(console.error);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h1>Departments</h1>
      <ul>
        {departments.map((department) => (
          <li key={department.id}>{department.name}</li>
        ))}
      </ul>
    </div>
  );
};
