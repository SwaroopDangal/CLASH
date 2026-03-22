"use client";
import React, { useActionState, useEffect } from "react";
import { SubmitButton } from "../common/SubmitBtn";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { forgotPasswordAction } from "@/actions/authActions";

const ForgotPassword = () => {
  const initialState = {
    message: "",
    status: 0,
    errors: {},
  };
  const [state, formAction] = useActionState(
    forgotPasswordAction,
    initialState,
  );

  useEffect(() => {
    if (state.status === 500) {
      toast.error(state.message);
    } else if (state.status === 200) {
      toast.success(state.message);
    }
  }, [state]);
  return (
    <form className="space-y-5 mt-7" action={formAction}>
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
      <div className="pt-2">
        <SubmitButton />
      </div>
    </form>
  );
};

export default ForgotPassword;
