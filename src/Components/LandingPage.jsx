import React, { useState } from 'react'
import AdminLogin from './Admin/AdminLogin'
import UsersLogin from './Users/UsersLogin'
import { Link } from 'react-router-dom'

const LandingPage = () => {

  let [bool, setBool] = useState(true)
  let handleBool = () => {
    setBool(!bool)
  }

  return (
    <>
      <div className="landing-page">
        <div className="container">

          <div className="btn-box">
            <button onClick={handleBool}
              className={bool ? 'left' : 'right'}
            >
              {bool ? 'Admin Login' : 'Users Login'}
            </button>
          </div>

          <div className="form-box">
            {bool ? <AdminLogin /> : <UsersLogin />}
          </div>

          <div className="forget">
            <Link to='/forget'>
              Forgot Password?
            </Link>
          </div>

        </div>
      </div>
    </>
  )
}

export default LandingPage
