"use client";

import React, { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerAction } from "@/actions/authActions";
import { useFormState } from "react-dom";
import { toast } from "sonner";
import { SubmitButton } from "../common/SubmitBtn";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/app/api/auth/[...nextauth]/options";
import { redirect } from "next/dist/client/components/navigation";

const Register = async () => {
  const session = await getServerSession(authOptions);
  if (session) {
    redirect("/dashboard");
  }
  const initState = {
    status: 0,
    message: "",
    errors: {},
  };

  const [state, formAction] = useActionState(registerAction, initState);

  useEffect(() => {
    if (state.status === 500) {
      toast.error(state.message);
    }
    if (state.status === 200) {
      toast.success(state.message);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="name" className="text-gray-700">
          Name
        </Label>
        <Input
          placeholder="Type your name"
          name="name"
          className="focus:ring-purple-400"
        />
        <span className="text-red-400">{state.errors?.name}</span>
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
        <span className="text-red-400">{state.errors?.confirm_password}</span>
      </div>
      <div className="pt-2">
        <SubmitButton />
      </div>
    </form>
  );
};

export default Register;
