import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'


export default function Signup() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [msg, setMsg] = useState('')
    const navigate = useNavigate()

    useEffect(() => {
        document.title = "Sign Up"
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault()
        setMsg('')
        if (!name.trim() || !email.trim()) return setMsg('Name and email required')
        try {
            const res = await api.post('/auth/signup', { name, email })
            // store temp registration info (used across flow)
            sessionStorage.setItem('pending_name', name)
            sessionStorage.setItem('pending_email', email)
            navigate('/verify')
        } catch (err) {
            setMsg(err.response?.data?.error || 'Server error')
        }
    }


    return (
        <div className="card">
            <h2>Signup</h2>
            <form onSubmit={handleSubmit}>
                <input placeholder="Full name" value={name} onChange={e => setName(e.target.value)} />
                <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
                <button type="submit">Send OTP</button>
            </form>
            <p className="msg">{msg}</p>
            <p>Already have an account? <a href="/login">Login</a></p>
        </div>
    )
}