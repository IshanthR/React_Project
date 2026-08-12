require("dotenv").config();

const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");

const app = express();

app.use(cors());
app.use(express.json());

/* =========================
   OTP STORAGE
========================= */

const otpStore = new Map();

/* =========================
   GMAIL TRANSPORTER
========================= */

const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASSWORD,
  },
});

/* =========================
   TEST EMAIL CONNECTION
========================= */

transporter.verify((error, success) => {
  if (error) {
    console.log("❌ Gmail connection failed");
    console.log(error.message);
  } else {
    console.log("✅ Gmail connection successful");
  }
});

/* =========================
   HOME
========================= */

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "ShopEasy backend is running",
  });
});

/* =========================
   SEND OTP
========================= */

app.post("/api/send-otp", async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        success: false,
        message: "Email is required",
      });
    }

    const cleanEmail = email.trim().toLowerCase();

    /* Generate 6 digit OTP */

    const otp = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    /* OTP expires after 5 minutes */

    const expiresAt =
      Date.now() + 5 * 60 * 1000;

    otpStore.set(cleanEmail, {
      otp,
      expiresAt,
    });

    console.log(
      `OTP generated for ${cleanEmail}: ${otp}`
    );

    /* Email */

    const mailOptions = {
      from: `"ShopEasy" <${process.env.EMAIL_USER}>`,

      to: cleanEmail,

      subject: "ShopEasy Login OTP",

      html: `
        <div style="
          font-family: Arial, sans-serif;
          max-width: 500px;
          margin: auto;
          padding: 30px;
          border: 1px solid #eee;
          border-radius: 15px;
        ">

          <h2 style="color:#7657ff;">
            ShopEasy
          </h2>

          <p>
            Hello,
          </p>

          <p>
            Your OTP for logging into
            <strong>ShopEasy</strong> is:
          </p>

          <div style="
            background:#f3efff;
            padding:20px;
            text-align:center;
            border-radius:10px;
            margin:20px 0;
          ">

            <span style="
              font-size:32px;
              font-weight:bold;
              letter-spacing:8px;
              color:#7657ff;
            ">
              ${otp}
            </span>

          </div>

          <p>
            This OTP is valid for
            <strong>5 minutes</strong>.
          </p>

          <p style="color:#777;">
            If you did not request this OTP,
            you can safely ignore this email.
          </p>

          <hr />

          <p style="
            font-size:12px;
            color:#999;
          ">
            © 2026 ShopEasy
          </p>

        </div>
      `,
    };

    /* Send email */

    await transporter.sendMail(mailOptions);

    console.log(
      `✅ OTP sent successfully to ${cleanEmail}`
    );

    res.json({
      success: true,
      message: "OTP sent successfully",
    });

  } catch (error) {

    console.error(
      "❌ OTP sending failed:"
    );

    console.error(error);

    res.status(500).json({
      success: false,
      message:
        "Failed to send OTP. Check backend terminal.",
    });
  }
});

/* =========================
   VERIFY OTP
========================= */

app.post("/api/verify-otp", (req, res) => {

  try {

    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required",
      });
    }

    const cleanEmail =
      email.trim().toLowerCase();

    const storedData =
      otpStore.get(cleanEmail);

    /* OTP doesn't exist */

    if (!storedData) {
      return res.status(400).json({
        success: false,
        message:
          "OTP not found. Please request a new OTP.",
      });
    }

    /* OTP expired */

    if (
      Date.now() >
      storedData.expiresAt
    ) {

      otpStore.delete(cleanEmail);

      return res.status(400).json({
        success: false,
        message:
          "OTP expired. Please request a new OTP.",
      });
    }

    /* Wrong OTP */

    if (storedData.otp !== otp) {

      return res.status(400).json({
        success: false,
        message:
          "Invalid OTP. Please try again.",
      });
    }

    /* Successful login */

    otpStore.delete(cleanEmail);

    console.log(
      `✅ OTP verified for ${cleanEmail}`
    );

    res.json({
      success: true,
      message: "Login successful",
      email: cleanEmail,
    });

  } catch (error) {

    console.error(
      "OTP verification error:",
      error
    );

    res.status(500).json({
      success: false,
      message:
        "OTP verification failed",
    });
  }
});

/* =========================
   START SERVER
========================= */

const PORT =
  process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(
    `🚀 ShopEasy backend running on port ${PORT}`
  );
});