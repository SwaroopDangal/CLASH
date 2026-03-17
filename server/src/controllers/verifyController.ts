import { RequestHandler } from "express";
import { prisma } from "../config/db.js";

export const verifyEmailController: RequestHandler = async (req, res) => {
  const { email, token } = req.query;
  if (email && token) {
    const user = await prisma.user.findUnique({
      where: { email: email as string },
    });
    if (user) {
      if (token === user.email_verify_token) {
        await prisma.user.update({
          where: { email: email as string },
          data: {
            email_verify_token: null,
            email_verified_at: new Date().toISOString(),
          },
        });
        return res.redirect(`${process.env.CLIENT_URL}/login`);
      }
    }
    return res.redirect("/verify-email-error");
  }
  return res.redirect("/verify-email-error");
};

export const verifyEmailErrorController: RequestHandler = async (req, res) => {
  return res.render("auth/verifyEmailError");
};
