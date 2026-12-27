import nodemailer from 'nodemailer';
import ENV from './env.js';

// Nodemailer
const sendEmail = async (options) => {
  const transporter = nodemailer.createTransport({
    host: ENV.EMAIL_HOST,
    port: ENV.EMAIL_PORT,
    secure: true,
    auth: {
      user: ENV.EMAIL_USER,
      pass: ENV.EMAIL_PASSWORD,
    },
  });

  const mailOpts = {
    from: 'ConvoChat <convochat@gmail.com>',
    to: options.email,
    subject: options.subject,
    html: options.html
  };

  await transporter.sendMail(mailOpts);
};

export const helloTemplate = (username) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to ConvoChat</title>
</head>
<body style="margin: 0; padding: 0; background-color: #eef2f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #1e293b; line-height: 1.6;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #eef2f6; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 600px; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e2e8f0;">
          
          <!-- Header -->
          <tr>
            <td style="background-color: #0f172a; padding: 36px 32px; text-align: left; border-bottom: 4px solid #10b981;">
              <div style="display: inline-block; background-color: #10b981; color: #0f172a; font-size: 11px; font-weight: 700; letter-spacing: 0.08em; text-transform: uppercase; padding: 5px 10px; border-radius: 999px; margin-bottom: 14px;">
                Account Ready
              </div>
              <h1 style="margin: 0; font-size: 26px; line-height: 1.25; font-weight: 700; color: #f8fafc;">
                Welcome to ConvoChat
              </h1>
              <p style="margin: 8px 0 0; font-size: 14px; color: #94a3b8;">
                Fast, focused conversations built for teams and everyday chats.
              </p>
            </td>
          </tr>

          <!-- Body -->
          <tr>
            <td style="padding: 32px;">
              <p style="margin: 0 0 16px; font-size: 16px; color: #0f172a;">
                Hi <strong>${username}</strong>,
              </p>
              <p style="margin: 0 0 24px; font-size: 15px; color: #475569;">
                Your ConvoChat workspace is set up and ready. Whether you are coordinating a project or catching up with people you trust, everything is organized in one place.
              </p>

              <!-- Checklist Card -->
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 28px;">
                <tr>
                  <td style="padding: 20px 24px;">
                    <p style="margin: 0 0 12px; font-size: 13px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.05em; color: #0f172a;">
                      Quick Onboarding
                    </p>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="font-size: 14px; color: #334155;">
                      <tr>
                        <td style="padding: 6px 0;"><strong style="color: #059669;">01.</strong> Complete your profile and availability status</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0;"><strong style="color: #059669;">02.</strong> Invite teammates or connect your contacts</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0;"><strong style="color: #059669;">03.</strong> Create a channel or start a direct thread</td>
                      </tr>
                      <tr>
                        <td style="padding: 6px 0;"><strong style="color: #059669;">04.</strong> Share files, media, and links with instant search</td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>

              <!-- CTA Button -->
              <table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin: 0 0 28px;">
                <tr>
                  <td align="center" style="background-color: #059669; border-radius: 8px;">
                    <a href="${ENV.CLIENT_URL}" target="_blank" rel="noopener noreferrer" style="display: inline-block; padding: 13px 26px; font-size: 15px; font-weight: 600; color: #ffffff; text-decoration: none;">
                      Launch ConvoChat
                    </a>
                  </td>
                </tr>
              </table>

              <p style="margin: 0 0 6px; font-size: 14px; color: #475569;">
                Questions or feedback? Reply to this email or reach out to our support team anytime.
              </p>
              <p style="margin: 20px 0 0; font-size: 14px; color: #0f172a;">
                Best regards,<br>
                <strong>The ConvoChat Team</strong>
              </p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f8fafc; padding: 20px 32px; border-top: 1px solid #e2e8f0; text-align: center; font-size: 12px; color: #64748b;">
              <p style="margin: 0 0 8px;">© 2026 ConvoChat. All rights reserved.</p>
              <p style="margin: 0;">
                <a href="${ENV.CLIENT_URL}/privacy" style="color: #059669; text-decoration: none; margin: 0 8px;">Privacy</a>
                <a href="${ENV.CLIENT_URL}/terms" style="color: #059669; text-decoration: none; margin: 0 8px;">Terms</a>
                <a href="${ENV.CLIENT_URL}/support" style="color: #059669; text-decoration: none; margin: 0 8px;">Support</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

export default sendEmail;