import React from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import AdminNavBar from './Admin/AdminNavBar'
import UsersNavBar from './Users/UsersNavBar'

const NavBar = () => {

  const locationObj = useLocation()
  let path = locationObj.pathname

  let bool = path.startsWith(`/adminportal`)

  return (
    <>
      <div className="navbar">

        <div className="logo">
          <img src="" alt="ANVORA Logo" />
        </div>


        <>
          {bool ? <AdminNavBar /> : <UsersNavBar />}
        </>

      </div>
    </>
  )
}

export default NavBar
