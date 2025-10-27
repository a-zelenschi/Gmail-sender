import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import mailRoutes from "./src/routes/mailRoutes.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Configurare __dirname pentru module ES
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Servește frontend-ul static
app.use(express.static(path.join(__dirname, "public")));

// Folosim rutele backend pentru mail
app.use("/api/mail", mailRoutes);

// Servește index.html pentru orice altă rută (SPA friendly)
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
