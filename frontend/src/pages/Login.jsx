import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'
import { authActions } from '../store/auth'
import { useDispatch } from "react-redux"



const Login = () => {
  const [Values, setValues] = useState({
    username: "",
    password: "",
  })

  const navigate = useNavigate()
  const dispatch = useDispatch()


  const change = (e) => {
    const { name, value } = e.target
    setValues({ ...Values, [name]: value })
  }

  const submit = async (e) => {
    e.preventDefault()
    try {
      if (Values.username === " " || Values.password === " ") {
        alert("All fields are required")
      }else{
        const response = await axios.post("http://localhost:3000/api/v1/login", Values)
        alert(response.data.message)

        dispatch(authActions.login())
        dispatch(authActions.changeRole(response.data.role))
        
        localStorage.setItem("id", response.data.id)
        localStorage.setItem("token", response.data.token)
        localStorage.setItem("role", response.data.role)

        navigate("/resource")
      }
      
    } catch (error) {

      alert(error.response.data.message)
      
    }

  }


  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <form className="bg-white shadow-lg rounded-2xl px-10 py-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-blue-700 mb-6">
          Login Form
        </h2>

        {/* Username */}
        <div className="mb-4">
          <label htmlFor="username" className="block text-gray-700 font-medium mb-1">
            Username
          </label>
          <input
            id='username'
            name='username'
            type="text"
            placeholder='Enter your username'
            required
            value={Values.username}
            onChange={change}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>


        {/* Password */}
        <div className="mb-4">
          <label htmlFor="password" className="block text-gray-700 font-medium mb-1">
            Password
          </label>
          <input
            id='password'
            name='password'
            type="password"
            placeholder='Enter your password'
            required
            value={Values.password}
            onChange={change}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

      

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-all duration-300"
          onClick={submit}
        >
          Login
        </button>
      </form>
    </div>
  )
}

export default Login
