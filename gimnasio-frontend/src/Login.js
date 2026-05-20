import React, { useState } from 'react';
import axios from 'axios';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
        e.preventDefault(); // Evita que la página se recargue
        try {
            const response = await axios.post('http://localhost:3000/auth/login', {
                email,
                password
            });
            console.log('Respuesta del servidor:', response.data);
            alert('¡Login exitoso!');
            localStorage.setItem('token', response.data.token);
        } catch (error) {
            console.error(error);
            alert('Error: ' + (error.response?.data?.message || 'Error desconocido'));
        }
    };

    return (
        <form onSubmit={handleLogin}>
            <h2>Login</h2>
            <input type="email" placeholder="Email" onChange={e => setEmail(e.target.value)} />
            <input type="password" placeholder="Contraseña" onChange={e => setPassword(e.target.value)} />
            <button type="submit">Entrar</button>
        </form>
    );
}

export default Login;