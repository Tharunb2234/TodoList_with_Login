import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'


export default function CreatePassword() {
    const [password, setPassword] = useState('')
    const [confirm, setConfirm] = useState('')
    const [msg, setMsg] = useState('')
    const navigate = useNavigate()
    const email = sessionStorage.getItem('pending_email')
    const name = sessionStorage.getItem('pending_name')


    useEffect(() => {
        if (!email) navigate('/')
    }, [email, navigate])


    const handleCreate = async (e) => {
        e.preventDefault()
        setMsg('')
        if (password.length < 6) return setMsg('Password must be at least 6 characters')
        if (password !== confirm) return setMsg('Passwords do not match')
        try {
            await api.post('/auth/create-password', { name, email, password })
            // clear pending
            sessionStorage.removeItem('pending_name')
            sessionStorage.removeItem('pending_email')
            navigate('/login')
        } catch (err) {
            setMsg(err.response?.data?.error || 'Error creating account')
        }
    }


    return (
        <div className="card">
            <h2>Create Password</h2>
            <form onSubmit={handleCreate}>
                <input type="password" placeholder="Password" value={password} onChange={e => setPassword(e.target.value)} />
                <input type="password" placeholder="Confirm Password" value={confirm} onChange={e => setConfirm(e.target.value)} />
                <button type="submit">Create Account</button>
            </form>
            <p className="msg">{msg}</p>
        </div>
    )
}