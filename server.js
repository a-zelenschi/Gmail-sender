import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mailRoutes from "./src/routes/mailRoutes.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public")); // ca să servească index.html

// Folosim rutele
app.use("/api/mail", mailRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
