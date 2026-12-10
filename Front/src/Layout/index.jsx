import React from 'react'
import Navbar from '../Components/navbar'
import Footer from '../Components/footer'
import { Outlet } from 'react-router-dom'
import ScrollToTop from '../Components/ScrollTop'
export default function Layout() {
  return (
    <>
      <Navbar />
      <div className='w-full h-max'>
        <ScrollToTop/>
        <Outlet />
      </div>
      <Footer />

    </>
  )
}
