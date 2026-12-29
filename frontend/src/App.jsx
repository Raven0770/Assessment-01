import { useContext, useState } from 'react'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from "./pages/Dashboard"


import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom'
import { useAuth } from './hooks/useAuth'

function App() {
  const { user } = useAuth();

  return (
      <Routes>
        <Route
          path='/'
          element={
            (user ? <Dashboard /> : <Navigate to="/login" replace/>)
          }
        />
        <Route
          path='/login'
          element={
            (!user ? <Login /> : <Navigate to="/" replace/>)
          }
        />
        <Route
          path='/register'
          element={(!user ? <Register />: <Navigate to="/login" replace/>)}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

  )
}

export default App
