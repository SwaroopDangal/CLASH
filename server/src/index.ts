import express, { Application, Request, Response } from "express";
import "dotenv/config";
import * as path from "path";
import { fileURLToPath } from "url";

import Routes from "./routes/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));
app.use(appLimiter);

// ROutes
app.use(Routes);

// * Set View engine
app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "./views"));

// app.get("/", async (req: Request, res: Response) => {
//   const html = await ejs.renderFile(__dirname + "/views/emails/welcome.ejs", {
//     name: "Swaroop",
//   });

//   await emailQueue.add(emailQueueName, {
//     to: "swaroop4896@gmail.com",
//     subject: "Welcome to my website",
//     body: html,
//   });
//   return res.json({ message: "Email sent successfully" });
// });

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

// Queeues
import "./jobs/index.js";
import { emailQueue, emailQueueName } from "./jobs/EmailJob.js";
import { appLimiter } from "./config/rateLimit.js";
