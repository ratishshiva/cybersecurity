import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendSecurityAlertEmail({ email, risk, message }) {
  try {
    await resend.emails.send({
      from: "onboarding@resend.dev",
      to: email,
      subject: `🚨 Security Alert (${risk})`,
      html: `
        <h2>Security Alert</h2>
        <p><b>Risk:</b> ${risk}</p>
        <p>${message}</p>
      `
    });
  } catch (err) {
    console.error("Email send error:", err);
  }
}