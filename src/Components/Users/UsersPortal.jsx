import React from 'react'
import NavBar from '../NavBar'
import { Route, Routes } from 'react-router-dom'
import Home from '../Pages/Home'
import Products from '../Pages/Products'
import ViewMore from '../Pages/ViewMore'
import About from '../Pages/About'
import Cart from '../Pages/Cart'


const UsersPortal = () => {
  return (
    <>
      <NavBar />

      <Routes>
        <Route element={<Home/>} path='/' />
        <Route element={<Products/>} path='products' />
        <Route element={<ViewMore />} path='viewmore/:id' />
        <Route element={<About/>} path='about'/>
        <Route element={<Cart/>} path='cart'/>
      </Routes>
    </>
  )
}

export default UsersPortal
