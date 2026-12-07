import React, { useContext } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProfilePage from './pages/ProfilePage'
import LoginPage from './pages/LoginPage'
import {Toaster} from 'react-hot-toast'
import { AuthContext } from '../context/ContextProvider'

function App() {

  const {user} = useContext(AuthContext)
  return (
    <div className="bg-[url('assets/bgImage.svg')] bg-cover">
      <Toaster/>
      <Routes>
        <Route path='/' element={user ? <HomePage/>: <Navigate to="/login"/>} />
        <Route path='/profile' element={user ?<ProfilePage/> : <Navigate to="/login"/>} />
        <Route path='/login' element={!user ?<LoginPage/>: <Navigate to="/"/>} />
      </Routes>
    </div>
    
    
  )
}

export default App