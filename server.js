const express = require("express");
const cors = require("cors");
const path = require("path");
const { Resend } = require("resend");

const app = express();
const resend = new Resend(process.env.RESEND_API_KEY);

app.use(cors({ origin: "*" }));
app.use(express.json());

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

app.use(express.static(path.join(__dirname)));

app.post("/contact", async (req, res) => {
  const { name, email, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ message: "All fields are required." });
  }

  try {
    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "kmohaneesh@gmail.com",
      subject: `New Message from ${name} – Portfolio Contact`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #f9f9f9; border-radius: 8px;">
          <h2 style="color: #d4af37; border-bottom: 2px solid #d4af37; padding-bottom: 8px;">📩 New Portfolio Message</h2>
          <table style="width:100%; border-collapse: collapse; margin-top: 16px;">
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #333; width: 100px;">Name</td>
              <td style="padding: 10px; color: #555;">${name}</td>
            </tr>
            <tr style="background:#fff;">
              <td style="padding: 10px; font-weight: bold; color: #333;">Email</td>
              <td style="padding: 10px;"><a href="mailto:${email}" style="color: #d4af37;">${email}</a></td>
            </tr>
            <tr>
              <td style="padding: 10px; font-weight: bold; color: #333;">Message</td>
              <td style="padding: 10px; color: #555;">${message}</td>
            </tr>
          </table>
          <p style="margin-top: 24px; font-size: 12px; color: #999;">Sent from your portfolio contact form</p>
        </div>
      `
    });

    console.log(`✅ Email sent from ${name} (${email})`);
    res.status(200).json({ message: "Message sent successfully!" });

  } catch (err) {
    console.error("❌ Email error:", err);
    res.status(500).json({ message: "Failed to send email." });
  }
});

app.listen(process.env.PORT || 3000, () => console.log("✅ Server running on http://localhost:3000"));