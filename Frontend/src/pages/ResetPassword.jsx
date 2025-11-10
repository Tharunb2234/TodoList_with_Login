import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'


export default function ResetPassword() {
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [msg, setMsg] = useState('')
    const navigate = useNavigate()
    const email = sessionStorage.getItem('reset_email')


    useEffect(() => {
        if (!email) navigate('/forgot')
    }, [email, navigate])


    const handleReset = async (e) => {
        e.preventDefault()
        setMsg('')
        if (password.length < 6) return setMsg('Password must be at least 6 characters')
        if (password !== confirm) return setMsg('Passwords do not match')
        try {
            await api.post('/auth/reset-password', { email, password })
            sessionStorage.removeItem('reset_email')
            navigate('/login')
        } catch (err) {
            setMsg(err.response?.data?.error || 'Error resetting password')
        }
    }


    return (
        <div className="card">
            <h2>Reset Password</h2>
            <form onSubmit={handleReset}>
                <input type="password" placeholder="New Password" value={password} onChange={e => setPassword(e.target.value)} />
                <input type="password" placeholder="Confirm Password" value={confirm} onChange={e => setConfirm(e.target.value)} />
                <button type="submit">Reset Password</button>
            </form>
            <p className="msg">{msg}</p>
        </div>
    )
}