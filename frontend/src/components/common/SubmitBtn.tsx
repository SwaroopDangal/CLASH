"use client";
import { useFormStatus } from "react-dom";
import { Button } from "../ui/button";

export function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      className="w-full bg-linear-to-r from-pink-400 to-purple-500 hover:from-pink-500 hover:to-purple-600 text-white font-semibold"
      disabled={pending}
    >
      {pending ? "Processing.." : "Submit"}
    </Button>
  );
}
