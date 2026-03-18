import Register from "@/components/auth/register";

import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <div className="w-full max-w-md mx-4 shadow-2xl rounded-2xl py-8 px-6 bg-white">
        <div className="mb-8">
          <h1 className="text-5xl text-center font-extrabold bg-linear-to-r from-pink-400 to-purple-500 text-transparent bg-clip-text mb-2">
            Clash
          </h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Register</h2>
          <p className="text-gray-600 text-sm">Start Clashing Now</p>
        </div>

        <Register />
        <p className="text-center mt-6 text-gray-700 text-sm">
          Already have an account ?{" "}
          <Link
            href="/login"
            className="text-purple-600 font-semibold hover:text-purple-700 transition-colors"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default page;
