// src/pages/ErrorPage.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // optional for animation

const ErrorPage = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 text-white px-6">
      
      {/* Animated 404 */}
      <motion.h1
        className="text-[10rem] font-extrabold tracking-widest"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 120 }}
      >
        404
      </motion.h1>

      <motion.p
        className="text-2xl md:text-3xl mb-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
      >
        Oops! Page not found.
      </motion.p>

      <motion.button
        onClick={() => navigate("/")}
        className="px-8 py-3 bg-white text-purple-600 font-semibold rounded shadow-lg hover:bg-gray-200 transition-all"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Go Home
      </motion.button>

      {/* Optional decorative element */}
      <motion.div
        className="absolute bottom-10 w-64 h-64 bg-white rounded-full opacity-20 animate-pulse"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2, repeat: Infinity, repeatType: "mirror" }}
      />
    </div>
  );
};

export default ErrorPage;
