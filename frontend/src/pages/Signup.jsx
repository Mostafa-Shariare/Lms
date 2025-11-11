import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

const Signup = () => {
  const [Values, setValues] = useState({
    username: "",
    email: "",
    password: "",
    level: "",
    subject: ""
  })

  const navigate = useNavigate()

  const change = (e) => {
    const { name, value } = e.target
    setValues({ ...Values, [name]: value })
  }

  const submit = async (e) => {
    e.preventDefault()
    try {
      if (Values.username === " "  || Values.email === " " || Values.password === " " || Values.level === " " || Values.subject === "") {
        alert("All fields are required")
        
      } else {
        const response = await axios.post("http://localhost:3000/api/v1/signup", Values)
        alert(response.data.message)
        navigate("/login")
        
      }
      
    } catch (error) {

      alert(error.response.data.message)
      
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100">
      <form className="bg-white shadow-lg rounded-2xl px-10 py-8 w-full max-w-md">
        <h2 className="text-2xl font-semibold text-center text-blue-700 mb-6">
          Sign Up Form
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

        {/* Email */}
        <div className="mb-4">
          <label htmlFor="email" className="block text-gray-700 font-medium mb-1">
            Email
          </label>
          <input
            id='email'
            name='email'
            type="email"
            placeholder='Enter your email'
            required
            value={Values.email}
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

        {/* Level */}
        <div className="mb-4">
          <label htmlFor="level" className="block text-gray-700 font-medium mb-1">
            Level
          </label>
          <select
            id='level'
            name='level'
            required
            value={Values.level}
            onChange={change}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select Level</option>
            {["1","2","3","4","5","6","7","8","9","10","11","12"].map((lvl) => (
              <option key={lvl} value={lvl}>{lvl}</option>
            ))}
          </select>
        </div>

        {/* Subject */}
        <div className="mb-6">
          <label htmlFor="subject" className="block text-gray-700 font-medium mb-1">
            Subject
          </label>
          <select
            id='subject'
            name='subject'
            required
            value={Values.subject}
            onChange={change}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 bg-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select Subject</option>
            {["maths", "physics", "chemistry", "biology", "history", "geography", "english", "computer", "social", "accounting", "economics", "business", "politics", "health"].map((subj) => (
              <option key={subj} value={subj}>{subj}</option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 transition-all duration-300"
          onClick={submit}
        >
          Sign Up
        </button>
      </form>
    </div>
  )
}

export default Signup
