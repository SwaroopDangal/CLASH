"use client";
import React, { useActionState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { SubmitButton } from "../common/SubmitBtn";
import { toast } from "sonner";
import { loginAction } from "@/actions/authActions";
import { signIn } from "next-auth/react";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";

const Login = async () => {
  const session = await getServerSession(authOptions);
  if (session) {
    redirect("/dashboard");
  }
  const initState = {
    status: 0,
    message: "",
    errors: {},
    data: {},
  };

  const [state, formAction] = useActionState(loginAction, initState);

  useEffect(() => {
    if (state.status === 500) {
      toast.error(state.message);
    }
    if (state.status === 200) {
      toast.success(state.message);
      signIn("credentials", {
        email: state.data.email,
        password: state.data.password,
        redirect: true,
        callbackUrl: "/dashboard",
      });
    }
  }, [state]);
  return (
    <form className="space-y-5" action={formAction}>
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
        <span className="text-red-400">{state.errors?.email}</span>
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
        <span className="text-red-400">{state.errors?.password}</span>
        <div className="text-right pt-1">
          <Link
            href="/forgot-password"
            className="text-sm text-purple-600 hover:text-purple-700 transition-colors"
          >
            Forgot Password?
          </Link>
        </div>
      </div>
      <div className="pt-2">
        <SubmitButton />
      </div>
    </form>
  );
};

export default Login;
