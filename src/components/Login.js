import React, { useState } from 'react';
import axios from 'axios';


export default function Login({ onLogin, setUser }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState(null);


    const submit = async (e) => {
        e.preventDefault();
        setError(null);
        try {
            await axios.post('/api/auth/login', { email, password });
            const me = await axios.get('/api/auth/me');
            setUser(me.data.user);
            onLogin && onLogin();
        } catch (err) {
            setError(err.response?.data?.error || 'Login failed');
        }
    };


    return (
        <form onSubmit={submit} style={{ maxWidth: 360 }}>
            <h3>Login</h3>
            {error && <div style={{ color: 'red' }}>{error}</div>}
            <div>
                <label>Email</label>
                <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
            </div>
            <div>
                <label>Password</label>
                <input value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
            </div>
            <button type="submit">Login</button>
        </form>
    );
}