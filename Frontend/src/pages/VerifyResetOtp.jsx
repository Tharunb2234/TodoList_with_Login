import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'


export default function VerifyResetOtp() {
    const [otp, setOtp] = useState('')
    const [msg, setMsg] = useState('')
    const navigate = useNavigate()
    const email = sessionStorage.getItem('reset_email')


    useEffect(() => {
        if (!email) navigate('/forgot')
    }, [email, navigate])


    const handleVerify = async (e) => {
        e.preventDefault()
        setMsg('')
        try {
            await api.post('/auth/verify-reset', { email, otp })
            navigate('/reset-password')
        } catch (err) {
            setMsg(err.response?.data?.error || 'Invalid OTP')
        }
    }


    const handleResend = async () => {
        setMsg('')
        try {
            await api.post('/auth/forgot-password', { email })
            setMsg('OTP resent')
        } catch (err) {
            setMsg(err.response?.data?.error || 'Error resending')
        }
    }


    return (
        <div className="card">
            <h2>Verify Reset OTP</h2>
            <p>OTP sent to: <b>{email}</b></p>
            <form onSubmit={handleVerify}>
                <input placeholder="Enter OTP" value={otp} onChange={e => setOtp(e.target.value)} />
                <button type="submit">Verify</button>
            </form>
            <button className="link" onClick={handleResend}>Resend OTP</button>
            <p className="msg">{msg}</p>
        </div>
    )
}