import express from "express";
import { sendMail } from "../controllers/mailController.js";

const router = express.Router();

// ruta POST corectă: /send
router.post("/send", sendMail);

export default router;
