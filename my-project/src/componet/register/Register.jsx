import React from "react";
import { Link } from "react-router-dom";



function Register() {
  return (
    <div>
    
      <div className="h-10 w-full bg-red-500"><p className="text-white font-semibold p-1 ml-24">Register</p></div>
      <br/>
      <div className="min-h-screen min-w-screen flex items-center justify-center bg-liner-to-br from-indigo-100 via-white to-indigo-200">
        <div className=" bg-white rounded-2xl shadow-xl p-8">
          {/* Logo */}

          <div className="flex justify-center items-center mb-6">
            <div className="w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-md">
              <img src="assets/login.png" />
            </div>
            <img
              src="assets/foodtrove.png"
              className="mt-4 text-2xl font-semibold text-gray-800"
            />
          </div>

          {/* Form */}
          <form className="space-y-4 flex flex-col gap-4">
            {/* name */}
            <div className="flex space-x-2">
              {/* first name  */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  First Name*
                </label>
                <input
                  type="text"
                  placeholder="Enter your firstname"
                  className=" px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* last name  */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Last Name*
                </label>
                <input
                  type="text"
                  placeholder="Enter your lastname"
                  className=" px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* email and phone number  */}
            <div className="flex space-x-2">
              {/* first name  */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email*
                </label>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className=" px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* phone*/}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number*
                </label>
                <input
                  type="text"
                  placeholder="Enter your number"
                  className=" px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* Address */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Address
              </label>
              <input
                type="text"
                placeholder="Address"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* city and post-card  */}
            <div className="flex space-x-2">
              {/* city */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  City*
                </label>
                <input
                  type="text"
                  placeholder="City"
                  className=" px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* post-card */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Post Code
                </label>
                <input
                  type="text"
                  placeholder=" Post Code"
                  className=" px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            {/* country and region state  */}
            <div className="flex space-x-2">
              {/* first name  */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Country*
                </label>
                <input
                  type="text"
                  placeholder="Country"
                  className=" px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {/* last name  */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Region State*
                </label>
                <input
                  type="text"
                  placeholder="Region/State"
                  className=" px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>

            <div className="flex justify-between items-center">
              {/* Button */}
              <button
                type="submit"
                className="bg-red-500 text-white px-8 py-2 rounded-lg hover:bg-red-600 transition"
              >
                Signup
              </button>

              {/* sign up  */}
              <Link
               to ="/login"
                className="text-gray-700  font-medium hover:underline"
              >
                Have an account?
              </Link>
            </div>
          </form>
        </div>
      </div>
      <br/>
    
    </div>
  );
}

export default Register;
