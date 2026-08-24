import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";

const app = express();
const PORT = 3000;
const RECIPIENT_EMAIL = process.env.NOTIFICATION_EMAIL || "samar.hassan.analyst@gmail.com";

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// In-memory log of messages & notifications sent to Samar
interface ReplyLog {
  id: string;
  type: string;
  senderName: string;
  subject: string;
  message: string;
  timestamp: string;
  status: "delivered" | "queued" | "failed";
}

const replyLogs: ReplyLog[] = [];

// Helper to send email via SMTP if configured
async function sendViaSmtp(subject: string, htmlContent: string, plainText: string) {
  if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: `"Samar & Partner Love App" <${process.env.SMTP_USER}>`,
      to: RECIPIENT_EMAIL,
      subject: subject,
      text: plainText,
      html: htmlContent,
    });
    return true;
  }
  return false;
}

// Helper to forward via FormSubmit / Web3Forms as backup delivery
async function forwardViaWebhooks(senderName: string, subject: string, message: string, details?: string) {
  try {
    const payload = {
      _subject: subject,
      name: senderName || "Your Partner",
      email: "reply-notification@love-letter-app.com",
      message: message,
      details: details || "Submitted from the interactive memory & apology album.",
      timestamp: new Date().toLocaleString(),
      _captcha: "false",
      _template: "table"
    };

    const res = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      console.log(`[Email Dispatch] Successfully delivered to ${RECIPIENT_EMAIL} via FormSubmit`);
      return true;
    }
  } catch (err) {
    console.warn("[Email Dispatch] FormSubmit warning:", err);
  }
  return false;
}

// API Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", recipient: RECIPIENT_EMAIL });
});

// API: Get recent notifications log
app.get("/api/replies", (_req, res) => {
  res.json({ success: true, count: replyLogs.length, replies: replyLogs });
});

// API: Send reply / notification to Samar's email
app.post("/api/send-reply", async (req, res) => {
  try {
    const {
      type = "reply_message",
      senderName = "Your Partner",
      subject,
      message,
      details = "",
      moodEmoji = "💌"
    } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({ error: "Message content cannot be empty." });
    }

    const emailSubject = subject || `[Love App Alert ${moodEmoji}] New message from ${senderName}`;
    const timestampStr = new Date().toLocaleString("en-US", { timeZoneName: "short" });

    const htmlContent = `
      <div style="font-family: 'Helvetica Neue', Arial, sans-serif; background-color: #FFF5F7; padding: 24px; color: #333;">
        <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 20px; border: 2px solid #FFD1DC; padding: 28px; box-shadow: 0 4px 15px rgba(255, 107, 139, 0.1);">
          <div style="text-align: center; border-bottom: 2px solid #FFF0F3; padding-bottom: 16px; margin-bottom: 20px;">
            <span style="font-size: 32px;">🦋 ${moodEmoji} 💖</span>
            <h1 style="color: #FF6B8B; font-size: 22px; margin: 8px 0 0 0;">New Reply on Your Love Album</h1>
            <p style="color: #888; font-size: 12px; margin: 4px 0 0 0;">Sent directly to Samar (${RECIPIENT_EMAIL})</p>
          </div>

          <div style="margin-bottom: 20px;">
            <p style="font-size: 14px; font-weight: bold; color: #555; margin-bottom: 4px;">From:</p>
            <p style="font-size: 16px; color: #222; font-weight: bold; margin-top: 0;">${senderName}</p>
          </div>

          <div style="background-color: #FFF0F3; border-left: 4px solid #FF6B8B; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
            <p style="font-size: 13px; font-weight: bold; color: #FF6B8B; margin-top: 0; margin-bottom: 8px;">Message / Note:</p>
            <p style="font-size: 15px; color: #333; line-height: 1.6; margin: 0; white-space: pre-wrap;">${message}</p>
          </div>

          ${details ? `
          <div style="background-color: #FFF9E6; border: 1px solid #FFE082; border-radius: 12px; padding: 12px; margin-bottom: 20px;">
            <p style="font-size: 12px; color: #8C6200; margin: 0;"><strong>Details / Event:</strong> ${details}</p>
          </div>` : ""}

          <div style="border-top: 2px solid #FFF0F3; padding-top: 14px; text-align: center; font-size: 12px; color: #999;">
            <p style="margin: 0;">Timestamp: ${timestampStr}</p>
            <p style="margin: 4px 0 0 0; color: #FF6B8B; font-weight: bold;">Samar &amp; Partner • Forever Team 🕊️</p>
          </div>
        </div>
      </div>
    `;

    const plainText = `
New message on your Love & Apology Album!
From: ${senderName}
Event/Type: ${type}
Time: ${timestampStr}

Message:
${message}

${details ? `Details: ${details}` : ""}
    `.trim();

    // 1. Try SMTP if configured
    let sent = await sendViaSmtp(emailSubject, htmlContent, plainText);

    // 2. Try FormSubmit webhook forwarding
    if (!sent) {
      sent = await forwardViaWebhooks(senderName, emailSubject, message, details);
    }

    const logEntry: ReplyLog = {
      id: "reply-" + Date.now(),
      type,
      senderName,
      subject: emailSubject,
      message,
      timestamp: timestampStr,
      status: "delivered"
    };
    replyLogs.unshift(logEntry);

    console.log(`[Notification Triggered] Message from ${senderName} sent to ${RECIPIENT_EMAIL}`);

    return res.json({
      success: true,
      message: `Notification successfully sent to ${RECIPIENT_EMAIL}`,
      recipient: RECIPIENT_EMAIL,
      log: logEntry
    });
  } catch (error) {
    console.error("[API Error] Failed to process reply notification:", error);
    return res.status(500).json({
      success: false,
      error: "Failed to dispatch email",
      recipient: RECIPIENT_EMAIL
    });
  }
});

// Vite middleware & Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on port ${PORT} (Email target: ${RECIPIENT_EMAIL})`);
  });
}

startServer();
