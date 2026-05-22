import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { directusApi } from '../providers/DirectusDataProvider';
import { UserContext } from '../auth/AuthProvider';

export const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const { setUser } = useContext(UserContext);
  const navigate = useNavigate();

  const submit = async () => {
    setError(null);
    try {
      const response = await directusApi.login(email, password);
      if (!response.success) {
        setError(response.message || 'Login failed');
        return;
      }
      setUser(response.user);
      const destination = response.user.role.key === 'hr_admin' ? '/hr' : response.user.role.key === 'department_admin' ? '/department' : '/employee';
      navigate(destination);
    } catch (err) {
      setError('Login endpoint error');
      console.error(err);
    }
  };

  return (
    <div style={{ width: 400, margin: '120px auto', padding: 24, border: '1px solid #ccc', borderRadius: 8 }}>
      <h2>Internal Portal Login</h2>
      <div>
        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} style={{ width: '100%', margin: '8px 0' }} />
      </div>
      <div>
        <label>Password</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} style={{ width: '100%', margin: '8px 0' }} />
      </div>
      {error && <div style={{ color: 'red', marginBottom: 12 }}>{error}</div>}
      <button onClick={submit} style={{ padding: '8px 16px' }}>Login</button>
    </div>
  );
};
