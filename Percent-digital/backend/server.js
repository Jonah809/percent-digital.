
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
Require("dotenv").config();

const app = express();

/* MIDDLEWARE */
app.use(cors());
app.use(express.json());

/* TEST ROUTE */
app.get("/", (req, res) => {
  res.send("Percent Digital Solutions API is running");
});

/* CONTACT FORM ROUTE */
app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;

  If (!name || !email || !message)
    return res.status(400).json({
      success: false,
      error: "All fields are required"
    });
  

  try {
    const transporter = nodemailer.createTransport({
      Service: "gmail",
      Auth: {
        User: process.env.EMAIL,
        Pass: process.env.EMAIL_PASSWORD
      }
    });

    await transporter.sendMail({
      From: `”Website Contact” <${process.env.EMAIL}>`,
      To: process.env.EMAIL,
      Subject: "New Contact Form Message",
      Text: `
Name: ${name}
Email: ${email}

Message:
${message}
      `
    });

    Res.json({ success: true });

  } catch (error) {
    Console.error(error);
    Res.status(500).json({
      Success: false,
      Error: "Message not sent"
    });
  }
});

