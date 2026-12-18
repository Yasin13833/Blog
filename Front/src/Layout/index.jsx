import React from 'react'

import { Outlet } from 'react-router-dom'
import ScrollToTop from '../Components/ScrollTop'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
export default function Layout() {
  return (
    <>
      <Navbar />
      <main className='w-full h-max'>
        <ScrollToTop/>
        <Outlet />
      </main>
      <Footer />

    </>
  )
}
