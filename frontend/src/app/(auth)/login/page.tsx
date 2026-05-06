import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import Login from "@/components/auth/Login";
import { getServerSession } from "next-auth";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

const page = async () => {
  const session = await getServerSession(authOptions);
  if (session) {
    redirect("/dashboard");
  }
  return (
    <div className="flex justify-center items-center min-h-screen bg-linear-to-br from-gray-50 to-gray-100">
      <div className="w-full max-w-md mx-4 shadow-2xl rounded-2xl py-8 px-6 bg-white">
        <div className="mb-8">
          <h1 className="text-5xl text-center font-extrabold bg-linear-to-r from-pink-400 to-purple-500 text-transparent bg-clip-text mb-2">
            Clash
          </h1>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Login</h2>
          <p className="text-gray-600 text-sm">Welcome back</p>
        </div>
        <Login />
        <p className="text-center mt-6 text-gray-700 text-sm">
          Don't have an account ?{" "}
          <Link
            href="/register"
            className="text-purple-600 font-semibold hover:text-purple-700 transition-colors"
          >
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default page;
