import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './components/MainLayout'
import Daily from './pages/Daily'
import Monthly from './pages/Monthly'
import Year from './pages/Year'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<MainLayout />}>
        {/* Default route to Daily */}
        <Route index element={<Daily />} />
        <Route path='daily' element={<Daily />} />
        <Route path='month' element={<Monthly />} />
        <Route path='year' element={<Year />} />

        {/* Redirect unknown paths */}
        <Route path='*' element={<Navigate to='/daily' />} />
      </Route>
    </Routes>
  )
}

export default App
