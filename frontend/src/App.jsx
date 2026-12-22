import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Dashboard from "./components/Dashboard"

import { BrowserRouter, Route, Routes} from 'react-router-dom'

function App() {
  const [token, setToken] = useState('')

  if(!token){
    return <Login setToken={setToken} />
  }

  return (
    <div className='wrapper'>
      <h1>Application</h1>
      <BrowserRouter>
        <Routes>
          <Route path="/dashboard" element={<Dashboard/>} />
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
