"use client";
import React, { useActionState, useEffect } from "react";
import { SubmitButton } from "../common/SubmitBtn";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { toast } from "sonner";
import { registerAction, resetPasswordAction } from "@/actions/authActions";
import { useRouter, useSearchParams } from "next/navigation";

const ResetPassword = () => {
  const initState = {
    status: 0,
    message: "",
    errors: {},
  };

  const searchParams = useSearchParams();
  const router = useRouter();

  const [state, formAction] = useActionState(resetPasswordAction, initState);

  useEffect(() => {
    if (state.status === 500) {
      toast.error(state.message);
    }
    if (state.status === 200) {
      toast.success(state.message);
      setTimeout(() => {
        router.replace("/login");
      }, 1000);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-5">
      <input
        type="hidden"
        name="token"
        value={searchParams.get("token") || ""}
      />
      <div className="space-y-2">
        <Label htmlFor="email" className="text-gray-700">
          Email
        </Label>
        <Input
          placeholder="Type your email"
          name="email"
          type="email"
          className="focus:ring-purple-400"
          readOnly
          value={searchParams.get("email") || ""}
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

export default ResetPassword;
