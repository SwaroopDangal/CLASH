import express, { Application, Request, Response } from "express";
import "dotenv/config";
import * as path from "path";
import { fileURLToPath } from "url";
import FileUpload from "express-fileupload";
import cors from "cors";
import { Server } from "socket.io";
import { createServer, Server as HttpServer } from "http";

import Routes from "./routes/index.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app: Application = express();
const PORT = process.env.PORT || 3000;

const server = createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"],
  },
});

export { io };

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));
app.use(appLimiter);
app.use(
  FileUpload({
    limits: { fileSize: 2 * 1024 * 1024 }, // 50MB
    useTempFiles: true,
    tempFileDir: "/tmp/",
  }),
);
app.use(express.static("public"));
app.use(cors());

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
import { appLimiter } from "./config/rateLimit.js";
