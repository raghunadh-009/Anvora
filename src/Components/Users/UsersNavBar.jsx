import React from 'react'
import { NavLink } from 'react-router-dom'

const UsersNavBar = () => {
  return (
    <>
      <div className="links">
          <ul>
            <li><NavLink to="/usersportal">Home</NavLink></li>
            <li><NavLink to="/usersportal/about">About</NavLink></li>
            <li><NavLink to="/usersportal/products">Products</NavLink></li>
            <li><NavLink to="/usersportal/cart">Cart</NavLink></li>
            <li><NavLink to="/">Logout</NavLink></li>
          </ul>
        </div>
    </>
  )
}

export default UsersNavBar
