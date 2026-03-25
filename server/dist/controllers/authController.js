import { forgotPasswordSchema, loginSchema, registerSchema, resetPasswordSchema, } from "../validation/authValidation.js";
import { ZodError } from "zod";
import { checkDateHoursDiff, formatError, renderEmailEjs, } from "../config/helper.js";
import { prisma } from "../config/db.js";
import bcrypt from "bcrypt";
import { v4 as uuidv4 } from "uuid";
import jwt from "jsonwebtoken";
import { emailQueue, emailQueueName } from "../jobs/EmailJob.js";
export const registerUserController = async (req, res) => {
    try {
        console.log(req.body);
        const payload = registerSchema.parse(req.body);
        let user = await prisma.user.findUnique({
            where: { email: payload.email },
        });
        if (user) {
            return res.status(400).json({
                errors: { email: "Email already exists" },
            });
        }
        const salt = await bcrypt.genSalt(10);
        payload.password = await bcrypt.hash(payload.password, salt);
        const token = await bcrypt.hash(uuidv4(), salt);
        const url = `${process.env.APP_URL}/verify-email?email=${payload.email}&token=${token}`;
        const emailBody = await renderEmailEjs("email-verify", {
            name: payload.name,
            url: url,
        });
        await emailQueue.add(emailQueueName, {
            to: payload.email,
            subject: "Verify your email",
            body: emailBody,
        });
        await prisma.user.create({
            data: {
                name: payload.name,
                email: payload.email,
                password: payload.password,
                email_verify_token: token,
            },
        });
        return res
            .status(201)
            .json({ message: "Please check your email to verify your account" });
    }
    catch (error) {
        console.log("FULL ERROR 👉", error);
        console.log("STACK 👉", error?.stack);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({
            message: "Something went wrong",
            error: error?.message,
        });
    }
};
export const loginUserController = async (req, res) => {
    try {
        const payload = loginSchema.parse(req.body);
        // Check email
        const user = await prisma.user.findUnique({
            where: { email: payload.email },
        });
        if (!user || user === null) {
            return res.status(422).json({ errors: { email: "Email not found" } });
        }
        // check password
        const compare = await bcrypt.compare(payload.password, user.password);
        if (!compare) {
            return res
                .status(422)
                .json({ errors: { password: "Invalid credentials" } });
        }
        // JWT payload
        const JWTpayload = {
            id: user.id,
            name: user.name,
            email: user.email,
        };
        const token = jwt.sign(JWTpayload, process.env.SECRET_KEY, {
            expiresIn: "365d",
        });
        return res.status(200).json({
            message: "Login successful",
            data: {
                ...JWTpayload,
                token: `Bearer ${token}`,
            },
        });
    }
    catch (error) {
        console.log(error);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
export const checkLoginUserController = async (req, res) => {
    try {
        const payload = loginSchema.parse(req.body);
        // Check email
        const user = await prisma.user.findUnique({
            where: { email: payload.email },
        });
        if (!user || user === null) {
            return res.status(422).json({ errors: { email: "Email not found" } });
        }
        // check password
        const compare = await bcrypt.compare(payload.password, user.password);
        if (!compare) {
            return res
                .status(422)
                .json({ errors: { password: "Invalid credentials" } });
        }
        return res.status(200).json({ message: "Credentials are valid" });
    }
    catch (error) {
        console.log(error);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
export const forgotPasswordController = async (req, res) => {
    try {
        const payload = forgotPasswordSchema.parse(req.body);
        const user = await prisma.user.findUnique({
            where: { email: payload.email },
        });
        if (!user || user === null) {
            return res.status(422).json({ errors: { email: "Email not found" } });
        }
        const salt = await bcrypt.genSalt(10);
        const token = await bcrypt.hash(uuidv4(), salt);
        await prisma.user.update({
            where: {
                email: payload.email,
            },
            data: {
                password_reset_token: token,
                token_send_at: new Date().toISOString(),
            },
        });
        const url = `${process.env.CLIENT_URL}/reset-password?email=${payload.email}&token=${token}`;
        const html = await renderEmailEjs("forgot-password", { url });
        await emailQueue.add(emailQueueName, {
            to: payload.email,
            subject: "Reset your password",
            body: html,
        });
        return res.status(200).json({
            message: "Please check your email to reset your password",
        });
    }
    catch (error) {
        console.log(error);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
export const resetPasswordController = async (req, res) => {
    try {
        const payload = resetPasswordSchema.parse(req.body);
        const user = await prisma.user.findUnique({
            where: { email: payload.email },
        });
        if (!user || user === null) {
            return res.status(422).json({ errors: { email: "Link is not correct" } });
        }
        if (user.password_reset_token !== payload.token) {
            return res.status(422).json({ errors: { email: "Link is not correct" } });
        }
        const hoursDifference = checkDateHoursDiff(user.token_send_at);
        if (hoursDifference > 2) {
            return res.status(422).json({ errors: { email: "Link is expired" } });
        }
        // Update PAssword
        const salt = await bcrypt.genSalt(10);
        const newPass = await bcrypt.hash(payload.password, salt);
        await prisma.user.update({
            where: {
                email: payload.email,
            },
            data: {
                password: newPass,
                password_reset_token: null,
                token_send_at: null,
            },
        });
        return res.status(200).json({ message: "Password reset successful" });
    }
    catch (error) {
        console.log(error);
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
