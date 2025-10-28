import express from "express";
import nodemailer from "nodemailer";

const router = express.Router();

// Ruta pentru trimiterea email-ului
router.post("/send", async (req, res) => {
  const { name, email, message } = req.body;

  // Validare simplă
  if (!name || !email || !message) {
    return res.status(400).json({
      success: false,
      error: "All fields are required",
    });
  }

  // Crează transportatorul Nodemailer
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, // Variabilă din .env
      pass: process.env.EMAIL_PASS, // App Password fără spații
    },
  });

  const mailOptions = {
    from: email,
    to: process.env.EMAIL_USER,
    subject: `📧 Message from ${name}`,
    text: message,
  };

  try {
    await transporter.sendMail(mailOptions);

    // Răspuns JSON pentru frontend
    res.status(200).json({
      success: true,
      message: "Email sent successfully!",
    });
  } catch (err) {
    console.error("Mail sending error:", err.message);
    res.status(500).json({
      success: false,
      error: err.message,
    });
  }
});

export default router;
