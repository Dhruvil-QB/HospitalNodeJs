import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import { connectMongo } from "./src/config/dbConfig.js";
import routes from "./src/route/index.js";

dotenv.config();

connectMongo();
const app = express();

/* 🔴 MUST BE BEFORE ROUTES */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors({ origin: "*", credentials: true }));

app.get("/", (req, res) => {
  res.json({ message: "Hospital App is working" });
});

routes.initialize(app);

export default app;
