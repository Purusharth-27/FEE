import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Dashboard from './pages/Dashboard'
import Portfolio from './pages/Portfolio'
import Footer from './components/Footer'
import Stocks from './pages/Stocks'
import Login from './pages/Login'
import Signup from './pages/Signup'
import Future from './pages/future'
import Mutual from './pages/Mutual'

const App = () => {
  return (
    <div className="min-h-screen bg-black text-white">
      <Header />
      <div className="pt-20"> 
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/stocks" element={<Stocks />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/future" element={<Future />} />
          <Route path="/mutual" element={<Mutual />} />




        </Routes>
        <Footer />
      </div>
    </div>
  )
}
export default App
