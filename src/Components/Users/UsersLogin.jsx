
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const UsersLogin = () => {
    const navigate = useNavigate()

    let [usersData, setUsersData] = useState([])
    const [loading, setLoading] = useState(true)
    const fetchUsersApi = async () => {
        try {
            let usersApi = await axios.get(`https://anvora-api-snnk.onrender.com/users`)
            setUsersData(usersApi.data);
        } catch (error) {
            toast.error(`Failed to Fetch ${error}`)
        } finally {
            setLoading(false)
        }
    }
    useEffect(() => {
        fetchUsersApi()
    }, [])

    let allUsersEmail = usersData.map(elem => elem.email)

    let [formData, setFormData] = useState({ email: "", password: "" })
    let handleInput = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    let handleSubmit = (e) => {
        e.preventDefault()
        if (loading) return
        let { email, password } = formData

        let emailIndex = allUsersEmail.indexOf(email)

        if (emailIndex !== -1) {
            let userPassword = usersData[emailIndex].password
            if (password === userPassword) {
                toast.success("Login Successful")
                navigate(`/usersportal`)
                setFormData({ email: "", password: "" })
            } else {
                toast.error("Invalid Password")
            }
        } else {
            toast.error("Invalid Email Address")
        }
    }


    return (
        <>
            <form onSubmit={handleSubmit}>
                <h2>Users Login</h2>

                <input
                    type="email"
                    placeholder="Enter User Email Address"
                    onChange={handleInput}
                    name='email'
                    value={formData.email}
                />

                <input
                    type="password"
                    placeholder="Enter User Password"
                    onChange={handleInput}
                    name='password'
                    value={formData.password}
                />

                <button type="submit">
                    User Login
                </button>
            </form>
        </>
    )
}

export default UsersLogin
