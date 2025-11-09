// src/pages/ChooseRole.jsx
import React from "react";
import { motion } from "framer-motion";
import { Car, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { BASE_URL } from "../service/base_url";
import { useState } from "react";

const ChooseRole = ({uid}) => {
  const navigate = useNavigate();

  console.log(uid);
  
  const handleRoleSelect = async(role) => {
    const data={
      uid:uid,
      role:role
    }
    const response=await axios.post(`${BASE_URL}/auth/role-assign`,data)
    console.log("%cResponse Data:", "color: green; font-weight: bold;", response.data);
    if(role=='rider')
    {
      navigate('/rider-view')
    }
    else{
      // navigate('/driver-view')
      navigate('/driver-registration')
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white px-4">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-10"
      >
        <h1 className="text-4xl font-bold mb-2">Welcome to AutoCab</h1>
        <p className="text-lg text-gray-100">
          How would you like to use the app?
        </p>
      </motion.div>

      <div className="flex flex-col sm:flex-row gap-6">
        {/* DRIVER CARD */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          // onClick={handleRoleSelect("driver")}
          className="cursor-pointer bg-white text-gray-800 rounded-2xl shadow-lg p-8 w-72 flex flex-col items-center hover:shadow-2xl transition-all"
        >
          <Car className="w-16 h-16 text-indigo-600 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Join as Driver</h2>
          <p className="text-center text-gray-600">
            Earn money by driving riders safely to their destinations.
          </p>
          <button 
            className="mt-6 bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-6 rounded-full shadow"
            onClick={()=>handleRoleSelect('driver')}
            >
            Continue
          </button>
        </motion.div>

        {/* RIDER CARD */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          // onClick={() => handleRoleSelect("rider")}
          className="cursor-pointer bg-white text-gray-800 rounded-2xl shadow-lg p-8 w-72 flex flex-col items-center hover:shadow-2xl transition-all"
        >
          <User className="w-16 h-16 text-pink-600 mb-4" />
          <h2 className="text-2xl font-semibold mb-2">Ride as Customer</h2>
          <p className="text-center text-gray-600">
            Book rides instantly and travel anywhere with ease.
          </p>
          <button 
            className="mt-6 bg-pink-600 hover:bg-pink-700 text-white font-medium py-2 px-6 rounded-full shadow"
            onClick={()=>handleRoleSelect('rider')}
          >
            Continue
          </button>
        </motion.div>
      </div>

      <p className="mt-10 text-sm text-gray-200">
        You can always update your role later from your profile settings.
      </p>
    </div>
  );
};

export default ChooseRole;