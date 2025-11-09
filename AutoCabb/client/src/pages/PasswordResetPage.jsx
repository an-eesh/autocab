import { useState } from "react";
import { CheckCircle } from "lucide-react";
import axios from "axios";
import { BASE_URL } from "../service/base_url";

export default function PasswordResetPage() {
  const [emailSent, setEmailSent] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
  e.preventDefault();
  if (!email) return;

  try {
    // Send email as an object
    const response = await axios.post(`${BASE_URL}/auth/forget-password`, {
      email: email, 
    });

    console.log(response.data); // log backend response
    setEmailSent(true); // show success message
  } catch (error) {
    console.error(error);
    // Optionally show an error message to user
    alert("Failed to send reset email. Please try again.");
  }
};

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-10">
        {!emailSent ? (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <h1 className="text-3xl font-bold text-gray-800 text-center">
              Reset Password
            </h1>
            <p className="text-gray-500 text-center">
              Enter your email address and we’ll send you instructions to reset your password.
            </p>
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="border border-gray-200 rounded-xl px-5 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition shadow-sm hover:shadow-md"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white font-semibold py-3 rounded-xl hover:bg-blue-700 transition shadow-md hover:shadow-lg"
            >
              Send Reset Link
            </button>
          </form>
        ) : (
          <div className="flex flex-col items-center gap-6 text-center animate-fadeIn">
            <CheckCircle className="text-green-500 w-20 h-20 animate-bounce" />
            <h2 className="text-2xl font-bold text-gray-800">Email Sent!</h2>
            <p className="text-gray-500">
              We have sent instructions to <br />
              <span className="font-medium text-gray-700">{email}</span>
            </p>
          </div>
        )}
      </div>

      {/* Tailwind animations */}
      <style jsx>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
