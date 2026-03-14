import express, { Application, Request, Response } from "express";
import "dotenv/config";
import * as path from "path";
import { fileURLToPath } from "url";
import ejs from "ejs";
import { sendEmail } from "./config/mail.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const app: Application = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

// * Set View engine
app.set("view engine", "ejs");
app.set("views", path.resolve(__dirname, "./views"));

app.get("/", async (req: Request, res: Response) => {
  const html = await ejs.renderFile(__dirname + "/views/emails/welcome.ejs", {
    name: "Swaroop",
  });
  await sendEmail("swaroop4896@gmail.com", "Testing", html);

  return res.json({ message: "Email sent successfully" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
