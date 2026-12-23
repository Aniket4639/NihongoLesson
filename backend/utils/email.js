const { Resend } = require("resend"); //135 pasword reset Functionality

const sendEmail = async (options) => {
  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM || "onboarding@resend.dev",
    to: options.email,
    subject: options.subject,
    text: options.message,
  });

  if (error) {
    let reason = error.name;
    if (/only send testing emails/i.test(error.message)) {
      reason = "Test sender restricted to the Resend account email";
    } else if (/domain.*not verified|verify.*domain/i.test(error.message)) {
      reason = "Verify the sender domain in Resend or use onboarding@resend.dev for testing";
    }
    console.error("Resend delivery failed", error.statusCode, reason);
    throw new Error(error.message);
  }
};

module.exports = sendEmail;

