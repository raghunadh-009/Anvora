
// import axios from 'axios'
import api from '../../api'
import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
// import { Slide, toast } from 'react-toastify'
import DeleteIcon from '@mui/icons-material/Delete';

const Users = () => {
    const navigate = useNavigate()
    const [users, setUsers] = useState([])

    let fetchUsersApi = async () => {
        // let usersApi = await axios.get(`http://localhost:4000/users`)
        let usersApi = await api.get('/users')
        setUsers(usersApi.data)
    }
    useEffect(() => {
        fetchUsersApi()
    }, [])

    let handleDelete = async (usersId, fnm) => {
        let bool = window.confirm(`Do you want to Delete ${fnm}'s Data`)

        if (bool) {
            // await axios.delete(`http://localhost:4000/users/${usersId}`)
            await api.delete(`/users/${usersId}`)
            toast.success(`${fnm}'s Data Deleted Successfully`)
            setUsers(users.filter(elem => elem.id !== usersId))
        } else {
            toast.info("User's Data is not Deleted")
        }
    }


    return (
        <>
            <div className="users">

                <div className="head">
                    <h1>Users</h1>

                    <button onClick={() => navigate(`/adminportal/addusers`)}>
                        Add Users
                    </button>
                </div>

                <div className="display-users">
                    {users.length === 0 ? (
                        <h2 className="no-user">No Users Found</h2>)
                        : (<table>
                            <thead>
                                <tr>
                                    <th>Sl.No</th>
                                    <th>UserName</th>
                                    <th>Contact</th>
                                    <th>Email</th>
                                    <th>Password</th>
                                    <th>Date of Birth</th>
                                    <th>Age</th>
                                    <th>Place</th>
                                    <th>Delete</th>
                                </tr>
                            </thead>
                            <tbody>
                                {users.map((elem, index) => {
                                    let { id, firstname, surname, contact, email, password, dateofbirth, place } = elem
                                    let age = new Date().getFullYear() - dateofbirth.slice(0, 4)

                                    return (
                                        <tr key={id}>
                                            <td>{index + 1}</td>
                                            <td>{firstname} {surname}</td>
                                            <td>{contact}</td>
                                            <td>{email}</td>
                                            <td title={password}>*****</td>                                            <td>{dateofbirth}</td>
                                            <td>{age}</td>
                                            <td>{place}</td>
                                            <td onClick={() => handleDelete(id, firstname)}>
                                                <DeleteIcon />
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                        )}

                </div>


            </div>
        </>
    )
}

export default Users
