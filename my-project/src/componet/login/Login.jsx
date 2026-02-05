import React from 'react'
import {Link} from 'react-router-dom'
import Navbar from '../navbar/Navbar'
import Footer from '../footer/footer'
import Search from '../navbar/search-bar/Search'

function Login() {
  return (
    <div>
   
      <div className="h-10 w-full bg-red-500"><p className="text-white font-semibold p-1 ml-24">Login</p></div>
        <div className="min-h-screen flex items-center justify-center bg-liner-to-br from-indigo-100 via-white to-indigo-200">

<div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
{/* Logo */}

<div className="flex justify-center items-center mb-6">
<div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md">
<img src="assets/login.png"/>
</div>
<img src="assets/foodtrove.png" className="mt-4 text-2xl font-semibold text-gray-800" />

</div>


{/* Form */}
<form className="space-y-4">
{/* Email */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1">
Email Address
</label>
<input
type="email"
placeholder="Enter your email"
className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
/>
</div>


{/* Password */}
<div>
<label className="block text-sm font-medium text-gray-700 mb-1">
Password
</label>
<input
type="password"
placeholder="Enter your password"
className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
/>
</div>


{/* Remember & Forgot password */}
<div className="flex items-center justify-between text-sm">
<label className="flex items-center gap-2 text-gray-600">
<input type="checkbox" className="rounded" />
Remember me
</label>
<a href="#" className=" hover:underline text-gray-700 ">
Forgot password?
</a>
</div>

<div className='flex justify-between items-center'>
{/* Button */}
<button
type="submit"
className="w-24 bg-red-600 text-white py-2 rounded-lg font-medium hover:bg--700 transition"
>
Login
</button>

 {/* sign up  */}
<Link to ="/register" className="text-gray-700  font-medium hover:underline">
Sign up
</Link>
</div>
</form>



</div>
</div>

    </div>
  )
}

export default Login