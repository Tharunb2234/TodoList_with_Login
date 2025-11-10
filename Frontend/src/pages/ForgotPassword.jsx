import React, { useState ,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../api/axios'


export default function ForgotPassword(){
const [email, setEmail] = useState('')
const [msg, setMsg] = useState('')
const navigate = useNavigate()

useEffect(() =>{
    document.title="Forgot Password"
},[]);


const handleSubmit = async (e) =>{
e.preventDefault()
setMsg('')
try{
await api.post('/auth/forgot-password', { email })
sessionStorage.setItem('reset_email', email)
navigate('/verify-reset')
}catch(err){
setMsg(err.response?.data?.error || 'Error')
}
}


return (
<div className="card">
<h2>Forgot Password</h2>
<form onSubmit={handleSubmit}>
<input placeholder="Enter your registered email" value={email} onChange={e=>setEmail(e.target.value)} />
<button type="submit">Send OTP</button>
</form>
<p className="msg">{msg}</p>
</div>
)
}