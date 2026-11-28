import React, { useState } from 'react';
import service from './service';

function Login({ onLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    try {
      if (isRegister) await service.register(username, password);
      else await service.login(username, password);
      onLogin();
    } catch {
      setError(isRegister ? 'ההרשמה נכשלה' : 'שם משתמש או סיסמה שגויים');
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>{isRegister ? 'הרשמה' : 'התחברות'}</h2>
      <input placeholder="שם משתמש" value={username} onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="סיסמה" value={password} onChange={e => setPassword(e.target.value)} />
      <button type="submit">{isRegister ? 'הרשמה' : 'כניסה'}</button>
      <p onClick={() => setIsRegister(!isRegister)} style={{ cursor: 'pointer' }}>
        {isRegister ? 'כבר רשום? להתחברות' : 'משתמש חדש? להרשמה'}
      </p>
      {error && <p style={{ color: 'red' }}>{error}</p>}
    </form>
  );
}

export default Login;