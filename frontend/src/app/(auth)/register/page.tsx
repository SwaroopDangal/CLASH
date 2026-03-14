import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

        <form className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name" className="text-gray-700">
              Name
            </Label>
            <Input
              placeholder="Type your name"
              name="name"
              className="focus:ring-purple-400"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email" className="text-gray-700">
              Email
            </Label>
            <Input
              placeholder="Type your email"
              name="email"
              type="email"
              className="focus:ring-purple-400"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password" className="text-gray-700">
              Password
            </Label>
            <Input
              type="password"
              placeholder="Type your password"
              name="password"
              className="focus:ring-purple-400"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cpassword" className="text-gray-700">
              Confirm Password
            </Label>
            <Input
              type="password"
              placeholder="Type your password"
              name="confirm_password"
              className="focus:ring-purple-400"
            />
          </div>
          <div className="pt-2">
            <Button className="w-full bg-linear-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white font-semibold">
              Submit
            </Button>
          </div>
        </form>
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
