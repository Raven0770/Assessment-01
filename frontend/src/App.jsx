import { useContext, useState } from 'react'
import './App.css'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from "./pages/Dashboard"
import {AuthProvider} from './context/AuthContext'

import { BrowserRouter as Router, Route, Routes, Link} from 'react-router-dom'

function App() {
  const { token } = useContext(AuthProvider)

  const isVisble = () =>{

  }
  
  return (
      <Router>
        <AuthProvider>
          <div style={{"padding": "20px"}}>
            <nav>
              <ul>
                <li ><Link to="/register">Register</Link></li>
                <li ><Link to="/login">Login</Link></li>
                <li ><Link to="/dashboard">DashBoard</Link></li>
              </ul>
              <Routes>
                <Route path='/register' element={<Register/>} />
                <Route path='/login' element={<Login/>} />
                <Route path='/dashboard' element={<Dashboard/>} />
              </Routes>
            </nav>
          </div>
          
        </AuthProvider>
      </Router>
  )
}

export default App
