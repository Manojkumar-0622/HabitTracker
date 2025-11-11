import React, { useState } from 'react'
import Sidebar from '../components/Sidebar'
import { RiMenuUnfold4Line } from "react-icons/ri";
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  const [openSidebar, setOpenSidebar] = useState(true)

  return (
    <div className='flex flex-col sm:flex-row min-h-screen bg-[#f8fafc]'>
      
      {/* Sidebar */}
      <div className={`sm:w-[250px] w-full  h-screen p-5 bg-white
        rounded-br-[11px] rounded-tr-[11px]
        shadow-[5px_5px_15px_rgba(0,0,0,0.1),_-5px_-5px_15px_rgba(255,255,255,0.8)]
        sm:static absolute top-0 transition-all duration-300 z-30
        ${openSidebar ? 'left-0' : 'left-[-500px]'}`}>

        <Sidebar setOpenSidebar={setOpenSidebar} />
      </div>

      {/* Menu icon for mobile */}
      <RiMenuUnfold4Line
        className={`sm:hidden absolute top-10 z-30 left-10 size-8 text-gray-700 cursor-pointer ${openSidebar ? 'hidden' : ''}`}
        onClick={() => setOpenSidebar(true)}
      />

      {/* Page Content */}
      <div className='flex-1 p-10 relative'>
        <Outlet />
      </div>
    </div>
  )
}

export default MainLayout
