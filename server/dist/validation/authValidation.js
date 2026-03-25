import { z } from "zod";
export const registerSchema = z
    .object({
    name: z
        .string({ message: "Name is required." })
        .min(2, { message: "Name field must be at least 2 characters." }),
    email: z
        .string({ message: "Email is required." })
        .email({ message: "Please enter correct email." }),
    password: z
        .string({ message: "Password is required." })
        .min(6, { message: "Password must be 6 characters long." }),
    confirm_password: z.string({ message: "Confirm Password is required." }),
})
    .refine((data) => data.password === data.confirm_password, {
    message: "Confirm Password and Password do not match.",
    path: ["confirm_password"],
});
export const loginSchema = z.object({
    email: z
        .string({ message: "Email is required." })
        .email({ message: "Please enter correct email." }),
    password: z.string({ message: "Password is required." }),
});
export const forgotPasswordSchema = z.object({
    email: z
        .string({ message: "Email is required." })
        .email({ message: "Please enter correct email." }),
});
export const resetPasswordSchema = z
    .object({
    email: z
        .string({ message: "Email is required." })
        .email({ message: "Please enter correct email." }),
    token: z.string({ message: "Token is required." }),
    password: z
        .string({ message: "Password is required." })
        .min(6, { message: "Password must be 6 characters long." }),
    confirm_password: z.string({ message: "Confirm Password is required." }),
})
    .refine((data) => data.password === data.confirm_password, {
    message: "Confirm Password and Password do not match.",
    path: ["confirm_password"],
});
