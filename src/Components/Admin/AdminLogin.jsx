
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AdminLogin = () => {

    let [formData, setformData] = useState({email :"", password :""})

    let [error,setError] = useState("")

    const navigate = useNavigate()

    let handleInput = (e)=>{
        let key = e.target.name
        let val = e.target.value
        setformData({
            ...formData,
            [key]:val
        })
    }

    let handleSubmit = (e)=>{
        e.preventDefault()

        let {email, password} = formData

        let credentials = {
            admin_email : "Admin@gmail.com",
            admin_password : "Admin@123"
        }
        let {admin_email,admin_password} = credentials


        if(email === admin_email){
            setError("")
            if(password === admin_password){
                toast.success("Login Successful")
                setformData({email :"", password :""})
                navigate(`/adminportal`)
            } else {
                toast.error("Invalid Password")
                setError(<span style={{color:'red'}}>Invalid Password</span>)
            }
        } else {
            toast.error("Invalid Email Address")
            setError(<span style={{color:'red'}}>Invalid Email Address</span>)
        }
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <h2>Admin Login</h2>

                <input
                    type="email"
                    placeholder="Enter Admin Email Address"
                    onChange={handleInput}
                    name="email"
                    value={formData.email}
                />

                <input
                    type="password"
                    placeholder="Enter Admin Password"
                    onChange={handleInput}
                    name="password"
                    value={formData.password}
                />

                <h2>{error}</h2>

                <button type="submit">
                    Admin Login
                </button>
            </form>
        </>
    )
}

export default AdminLogin
