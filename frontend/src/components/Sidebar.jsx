import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className= " flex flex-col w-48 bg-gray-200 p-5">
      <h2 className="underline font-bold text-blue-900">Menu</h2>
      <Link to="/"className="mt-3 text-blue-900 ">DashBoard</Link>
      <Link to="/about" className="mt-3 text-blue-900 ">About</Link>
      <Link to="/students" className="text-blue-900 mt-3">Students</Link>
      <Link to="/settings" className="text-blue-900 mt-3">Settings</Link>
      <Link to="/crash" className="text-blue-900 mt-3">Crash Test</Link>
      <Link to="/register" className="text-blue-900 mt-3">Register</Link>
      <Link to="/ai" className="text-blue-900 mt-3">AskMe</Link>

    </div>
  )
}

export default Sidebar