import React from 'react';


export default function Dashboard({ user, onLogout }) {
    return (
        <div>
            <h3>Dashboard</h3>
            <p>Welcome, {user.email}</p>
            <button onClick={onLogout}>Logout</button>
        </div>
    );
}