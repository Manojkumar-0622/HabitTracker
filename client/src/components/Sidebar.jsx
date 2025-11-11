import React from 'react'
import { NavLink } from 'react-router-dom'
import { AiFillThunderbolt } from "react-icons/ai";
import { IoMdCloseCircle } from "react-icons/io";

const Sidebar = ({ setOpenSidebar }) => {
  return (
    <div className='relative'>
      <h2 className='sm:text-3xl text-4xl font-bold mt-8 text-center sm:text-left sm:mt-0 text-gray-800'>
        HibHib
      </h2>

      <IoMdCloseCircle
        onClick={() => setOpenSidebar(false)}
        className='sm:hidden absolute right-1 top-0 size-8 text-gray-500 active:text-red-700 cursor-pointer'
      />

      <nav className='mt-10 flex flex-col gap-4'>
        {[
          { name: 'Daily', to: '/daily' },
          { name: 'Monthly', to: '/month' },
          { name: 'Yearly', to: '/year' }
        ].map((item, idx) => (
          <NavLink
            key={idx}
            to={item.to}
            onClick={() => setOpenSidebar(false)}
            className={({ isActive }) =>
              `flex items-center gap-2 px-4 py-3 text-lg font-medium rounded-md 
               shadow-[0_0_15px_rgba(0,0,0,0.1)]
               bg-white transition-all duration-300
               ${isActive ? 'border-r-4 border-blue-400 text-blue-500' : 'text-gray-700 hover:text-black'}`
            }>
            <AiFillThunderbolt />
            {item.name}
          </NavLink>
        ))}
      </nav>
    </div>
  )
}

export default Sidebar
