import React, { useEffect, useState } from 'react';
import Register from './components/Register';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import axios from 'axios';


axios.defaults.withCredentials = true; // crucial for cookie session
axios.defaults.baseURL = 'https://klickks-backend-an1e.onrender.com';


export default function App() {
  const [user, setUser] = useState(null);
  const [view, setView] = useState('login'); // 'login' | 'register' | 'dashboard'


  useEffect(() => {
// check session
    axios
      .get('/api/auth/me')
      .then((res) => {
        setUser(res.data.user);
        setView('dashboard');
      })
      .catch(() => {
        setUser(null);
        setView('login');
      });
  }, []);


  const handleLogout = async () => {
    await axios.post('/api/auth/logout');
    setUser(null);
    setView('login');
  };


  if (view === 'dashboard' && user) {
    return <Dashboard user={user} onLogout={handleLogout} />;
  }


  return (
    <div style={{ padding: 20 }}>
      <h2>Auth Demo</h2>
      <div style={{ marginBottom: 12 }}>
        <button onClick={() => setView('login')}>Login</button>
        <button onClick={() => setView('register')}>Register</button>
      </div>


      {view === 'login' && <Login onLogin={() => setView('dashboard')} setUser={setUser} />}
      {view === 'register' && <Register onRegister={() => setView('dashboard')} setUser={setUser} />}
    </div>
  );
}