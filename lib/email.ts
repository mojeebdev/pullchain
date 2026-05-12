
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendWelcomeEmail(email: string, username: string) {
  if (!email) return;

  const isGeneric = username.startsWith('anon_');
  const displayName = isGeneric ? "Explorer" : username;

  try {
    await resend.emails.send({
      from: 'PullChain <hello@pullchain.fun>',
      to: email,
      bcc: 'admin@pullchain.fun',
      subject: `Welcome to PullChain, ${displayName} 🧱`,
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="utf-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
        </head>
        <body style="margin:0;padding:40px 20px;background:#050508;font-family:system-ui,sans-serif;color:#ffffff;">
          <div style="max-width:520px;margin:0 auto;background:#0D0D14;border:1px solid #7C3AED33;border-radius:16px;padding:40px;">

            <div style="text-align:center;margin-bottom:32px;">
              <h1 style="font-size:28px;font-weight:700;margin:0 0 8px;">Welcome to PullChain</h1>
              <p style="color:#9D6FFF;font-size:15px;">Pull blocks. Master crypto.</p>
            </div>

            <p style="font-size:16px;line-height:1.7;color:#d1d5db;margin-bottom:32px;">
              Hey ${displayName},<br><br>
              You're now part of the most fun way to learn Web3.
            </p>

            <a href="https://pullchain.fun/learn" 
               style="display:block;background:#7C3AED;color:#fff;padding:16px 32px;text-align:center;border-radius:12px;font-weight:600;text-decoration:none;margin-bottom:32px;">
              Start Playing Now →
            </a>

            ${isGeneric ? `
            <div style="background:#1f1f28;padding:16px;border-radius:12px;font-size:14px;margin-bottom:32px;">
              💡 <strong>Pro tip:</strong> Go to your <a href="https://pullchain.fun/dashboard" style="color:#FACC15;">Dashboard</a> and set a cool username.
            </div>` : ''}

            <!-- Follow on X -->
            <div style="text-align:center;margin-top:24px;">
              <p style="font-size:13px;color:#888;margin-bottom:8px;">
                Follow us for updates, tips & degen moments
              </p>
              <a href="https://x.com/PullChainFun" 
                 style="color:#9D6FFF;font-weight:600;text-decoration:none;font-size:15px;">
                @PullChainFun on X →
              </a>
            </div>

            <!-- Support -->
            <div style="text-align:center;margin-top:40px;font-size:12px;color:#555;">
              Need help? Reach out anytime at <a href="mailto:hello@pullchain.fun" style="color:#9D6FFF;">hello@pullchain.fun</a>
            </div>

          </div>
        </body>
        </html>
      `,
    });

    console.log(`✅ Welcome email sent to ${email}`);
  } catch (error) {
    console.error('Failed to send welcome email:', error);
  }
}