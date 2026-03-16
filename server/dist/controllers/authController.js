import { registerSchema } from "../validation/authValidation.js";
import { ZodError } from "zod";
import { formatError } from "../config/helper.js";
import { prisma } from "../config/db.js";
import bcrypt from "bcrypt";
export const registerUserController = async (req, res) => {
    try {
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
        await prisma.user.create({
            data: {
                name: payload.name,
                email: payload.email,
                password: payload.password,
            },
        });
        return res.status(201).json({ message: "User created successfully" });
    }
    catch (error) {
        if (error instanceof ZodError) {
            const errors = formatError(error);
            return res.status(422).json({ message: "Invalid data", errors });
        }
        return res.status(500).json({ message: "Something went wrong" });
    }
};
