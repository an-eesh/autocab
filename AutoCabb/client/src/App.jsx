import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router-dom'
import AuthPage from './components/AuthPage'
import ChooseRole from './pages/ChooseRole'
import Header from './components/Header'
import Footer from './components/Footer'
import AppLayout from './components/AppLayout'
import DriverView from './components/DriverView'
import RiderView from './components/RiderView'
import PasswordResetPage from './pages/PasswordResetPage'
import ErrorPage from './components/ErrorPage'
import DriverRegister from './components/DriverRegister'

function App() {
  const [isLogin, setIsLogin] = useState(0)

  return (
    <>
      <Header/>
      <Routes>
        <Route path="/" element={<AuthPage/>} />
        <Route path="/reset-password" element={<PasswordResetPage/>} />
        <Route path="/Home/:uid" element={<AppLayout/>} />
        
        <Route path="/rider-view" element={<RiderView/>} />
        <Route path="/driver-registration" element={<DriverRegister/>} />
        <Route path="/driver-view" element={<DriverView/>} />
        <Route path="/*" element={<ErrorPage/>} />
      </Routes>
      <Footer/>
    </>
  )
}

export default App
