import axios from 'axios'
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

const AddUsers = () => {

    const navigate = useNavigate()

    let [formData,setformData] = useState({
        firstname: "",
        surname: "",
        contact: "",
        email: "",
        password: "",
        confirmpassword: "",
        dateofbirth: "",
        place: ""
    })

    let handleInput = (e) =>{
        let key = e.target.name
        let val = e.target.value

        setformData({
            ...formData,
            [key]: val
        })
    }

    let handleClose = () =>{
        navigate(`/adminportal/users`)
    }

    let handleSubmit = async (e) =>{
        e.preventDefault()

        if (formData.password !== formData.confirmpassword){
            toast.error("Password does not match")
            return
        }

        let {confirmpassword, ...userData} = formData
        try {
            await axios.post(`http://localhost:4000/users`,userData)

            toast.success("User is Registered")
            navigate(`/adminportal/users`)

            setformData({
                firstname: "",
                surname: "",
                contact: "",
                email: "",
                password: "",
                confirmpassword: "",
                dateofbirth: "",
                place: ""
            })

        } catch (error) {
            toast.error(`Network Issue ${error}`)
        } finally {
            console.log("Done")
        }
    }

    return (
        <>
            <div className="add-users">

                <div className="head">
                    <h2>Add Users Details</h2>

                    <button className="close" onClick={handleClose} type="button">
                        ✕
                    </button>
                </div>

                <div className="formbox">

                    <form onSubmit={handleSubmit}>

                        <label>
                            User Name :
                            <input
                                type="text"
                                placeholder="Enter First Name"
                                name="firstname"
                                value={formData.firstname}
                                onChange={handleInput}
                                required
                            />

                            <input
                                type="text"
                                placeholder="Enter Surname"
                                name="surname"
                                value={formData.surname}
                                onChange={handleInput}
                                required
                            />
                        </label>

                        <label>
                            Contact Number :
                            <input
                                type="tel"
                                placeholder="Enter Contact Number"
                                pattern="[6-9]{1}[0-9]{9}"
                                name="contact"
                                value={formData.contact}
                                onChange={handleInput}
                                required
                            />
                        </label>

                        <label>
                            Email Address :
                            <input
                                type="email"
                                placeholder="Enter Email Address"
                                name="email"
                                value={formData.email}
                                onChange={handleInput}
                                required
                            />
                        </label>

                        <label>
                            Password :
                            <input
                                type="password"
                                placeholder="Enter Password"
                                name="password"
                                value={formData.password}
                                onChange={handleInput}
                                required
                            />
                        </label>

                        <label>
                            Confirm Password :
                            <input
                                type="password"
                                placeholder="Re-enter Password"
                                name="confirmpassword"
                                value={formData.confirmpassword}
                                onChange={handleInput}
                                required
                            />
                        </label>

                        <label>
                            Date Of Birth :
                            <input
                                type="date"
                                name="dateofbirth"
                                value={formData.dateofbirth}
                                onChange={handleInput}
                                required
                            />
                        </label>

                        <label>
                            Place :
                            <input
                                type="text"
                                placeholder="Enter Place"
                                name="place"
                                value={formData.place}
                                onChange={handleInput}
                                required
                            />
                        </label>

                        <button type="submit">
                            Add User
                        </button>

                    </form>

                </div>
            </div>
        </>
    )
}

export default AddUsers
