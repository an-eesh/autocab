import React, { useState } from 'react'
import axios from 'axios'
import { BASE_URL } from '../service/base_url'
import { useNavigate } from 'react-router-dom'

function AuthPage() {
  const navigate=useNavigate()
  const [isLogin, setIsLogin] = useState(true)

  const switchToLogin = () => {
  setIsLogin(true);
  setFormData({ username: "", email: "", password: "" }); // reset
  };

  const switchToRegister = () => {
  setIsLogin(false);
  setFormData({ username: "", email: "", password: "" }); // reset
  };

  const handleClick=()=>{
    navigate('/reset-password')
  }

  const [formData, setFormData] = useState({
    username: "",
    email:"",
    password: ""
  })

  console.log('formData',formData);
  

  const handleFormData = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value })
  }

  console.log(formData);
  

  const handleSubmit=async(e)=>{
     e.preventDefault();
    try {
      let api_path=isLogin?"auth/login":"auth/register"
      const response=await axios.post(`${BASE_URL}/${api_path}`,formData)
      const uid=response?.data?.user?.uid;
     
      console.log("%cResponse Data:", "color: green; font-weight: bold;", response.data);
      console.log('response',response);
      
      if(isLogin)
      {
        navigate(`/Home/${uid}`)
      }
      else{
        alert(response.data.message)
        setIsLogin(true)
      }
    } catch (error) {
        console.error(error);
        alert(error?.response?.data?.message)
    }
  }

  return (
    <>
      <div className="bg-gray-100 flex items-center justify-center min-h-screen">
        <div className="bg-white shadow-lg rounded-2xl p-8 max-w-md w-full">
          
          {/* Tabs */}
          <div className="flex justify-center mb-6">
            <button
              className={`px-4 py-2 font-semibold border-b-2 ${
                isLogin ? "border-blue-500 text-gray-700" : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              onClick={switchToLogin}
            >
              Login
            </button>
            <button
              className={`px-4 py-2 font-semibold border-b-2 ${
                !isLogin ? "border-green-500 text-gray-700" : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
              onClick={switchToRegister}
            >
              Register
            </button>
          </div>

          {/* Login Form */}
          {isLogin ? (
            <form className="space-y-5">
              <div>
                <label className="block text-gray-600 mb-1">User Name</label>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter your email or usename"
                  value={formData.username}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  onChange={handleFormData}
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Password</label>
                <input
                  type="password"
                  name='password'
                  value={formData.password}
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                  onChange={handleFormData}
                />
                {/* Forgot Password Button */}
                <div className="text-right mt-2">
                  <button
                    type="button"
                    onClick={handleClick}
                    className="text-sm text-blue-500 hover:underline"
                  >
                    Forgot Password?
                  </button>
                </div>
              </div>
              <button 
                className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
                onClick={handleSubmit}
              >
                Login
              </button>
              <p className="text-center text-gray-500 text-sm">
                Don't have an account?{" "}
                <span
                  className="text-blue-500 cursor-pointer"
                  onClick={() => setIsLogin(false)}
                >
                  Register
                </span>
              </p>
            </form>
          ) : (
            <form className="space-y-5">
              <div>
                <label className="block text-gray-600 mb-1">Full Name</label>
                <input
                  type="text"
                  name='username'
                  onChange={handleFormData}
                  placeholder="Enter your name"
                  value={formData.username}
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  onChange={handleFormData}
                  value={formData.email}
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <div>
                <label className="block text-gray-600 mb-1">Password</label>
                <input
                  type="password"
                  name="password"
                  onChange={handleFormData}
                  value={formData.password}
                  placeholder="Enter your password"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>
              <button 
                className="w-full bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition"
                onClick={handleSubmit}
                >
                Register
              </button>
              <p className="text-center text-gray-500 text-sm">
                Already have an account?{" "}
                <span
                  className="text-green-500 cursor-pointer"
                  onClick={() => setIsLogin(true)}
                >
                  Login
                </span>
              </p>
            </form>
          )}
        </div>
      </div>
    </>
  )
}

export default AuthPage
