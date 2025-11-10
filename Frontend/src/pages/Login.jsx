import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'


export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [msg, setMsg] = useState('')
    const navigate = useNavigate()


    const handleLogin = async (e) => {
        e.preventDefault()
        setMsg('')
        try {
            const res = await api.post('/auth/login', { email, password })
            localStorage.setItem('token', res.data.token)
            navigate('/home')
        } catch (err) {
            setMsg(err.response?.data?.error || 'Login failed')
        }
    }


    return (
        <div className="card">
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                <button type="submit">Login</button>
            </form>
            <p className="msg">{msg}</p>
            <p><a href="/forgot">Forgot password?</a></p>
            <p>Don't have an account? <a href="/">Signup</a></p>
        </div>
    )
}