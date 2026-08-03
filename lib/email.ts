'use server';

async function getResendClient() {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  const { Resend } = await import('resend');
  return new Resend(apiKey);
}

export async function sendWelcomeEmail(email: string, username: string) {
  if (!email) return;
  const resend = await getResendClient();
  if (!resend) return;

  const isGeneric   = username.startsWith('anon_');
  const displayName = isGeneric ? 'Explorer' : username;

  try {
    await resend.emails.send({
      from:    'PullChain <hello@pullchain.fun>',
      to:      email,
      bcc:     'admin@pullchain.fun',
      subject: `Welcome to PullChain, ${displayName} 🧱`,
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:40px 20px;background:#050508;font-family:system-ui,sans-serif;color:#ffffff;">
  <div style="max-width:520px;margin:0 auto;">

    <div style="text-align:center;margin-bottom:32px;">
      <img src="https://pullchain.fun/logo-mark.png" alt="PullChain" width="48" height="48" style="display:block;margin:0 auto 10px;" />
      <div style="font-size:22px;font-weight:700;letter-spacing:-0.03em;">
        Pull<span style="color:#9D6FFF;">Chain</span><span style="color:#FACC15;">.</span>
      </div>
    </div>

    <div style="background:#0D0D14;border:1px solid rgba(124,58,237,0.2);padding:40px 32px;">

      <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#9D6FFF;margin-bottom:16px;">
        Welcome aboard
      </div>
      <h1 style="font-size:28px;font-weight:700;color:#ffffff;letter-spacing:-0.03em;line-height:1.1;margin:0 0 16px;">
        You're in.<br/>
        <span style="color:#9D6FFF;">Now pull some blocks.</span>
      </h1>
      <p style="font-size:14px;color:rgba(255,255,255,0.5);line-height:1.8;margin:0 0 28px;">
        PullChain is the first Jenga-powered Web3 education game. Pull blocks, answer crypto questions, earn soulbound NFT certificates on Base — no boring articles required.
      </p>

      <div style="height:1px;background:rgba(255,255,255,0.06);margin-bottom:28px;"></div>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
        <tr>
          <td width="32" valign="top">
            <div style="width:24px;height:24px;background:rgba(157,111,255,0.15);border:1px solid rgba(157,111,255,0.3);font-size:11px;font-weight:700;color:#9D6FFF;text-align:center;line-height:24px;">1</div>
          </td>
          <td style="padding-left:12px;">
            <div style="font-size:13px;font-weight:600;color:#ffffff;margin-bottom:4px;">Set up your profile</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.4);line-height:1.6;">Choose your username and make your mark on the leaderboard.</div>
            <a href="https://pullchain.fun/dashboard" style="display:inline-block;margin-top:6px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#9D6FFF;text-decoration:none;border-bottom:1px solid rgba(157,111,255,0.3);">Go to Dashboard →</a>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:20px;">
        <tr>
          <td width="32" valign="top">
            <div style="width:24px;height:24px;background:rgba(250,204,21,0.1);border:1px solid rgba(250,204,21,0.3);font-size:11px;font-weight:700;color:#FACC15;text-align:center;line-height:24px;">2</div>
          </td>
          <td style="padding-left:12px;">
            <div style="font-size:13px;font-weight:600;color:#ffffff;margin-bottom:4px;">Start learning</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.4);line-height:1.6;">Pick Easy, Medium, or Hard. Pull blocks. Answer questions. Earn on-chain proof of knowledge.</div>
            <a href="https://pullchain.fun/learn" style="display:inline-block;margin-top:6px;font-size:11px;letter-spacing:0.1em;text-transform:uppercase;color:#FACC15;text-decoration:none;border-bottom:1px solid rgba(250,204,21,0.3);">Start Playing →</a>
          </td>
        </tr>
      </table>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td width="32" valign="top">
            <div style="width:24px;height:24px;background:rgba(255,59,92,0.1);border:1px solid rgba(255,59,92,0.3);font-size:11px;font-weight:700;color:#FF3B5C;text-align:center;line-height:24px;">3</div>
          </td>
          <td style="padding-left:12px;">
            <div style="font-size:13px;font-weight:600;color:#ffffff;margin-bottom:4px;">Share with friends</div>
            <div style="font-size:12px;color:rgba(255,255,255,0.4);line-height:1.6;">Know someone trying to learn crypto? Send them to pullchain.fun — the best way to actually understand Web3.</div>
          </td>
        </tr>
      </table>

      <div style="height:1px;background:rgba(255,255,255,0.06);margin-bottom:28px;"></div>

      <table width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td align="center">
            <a href="https://pullchain.fun/learn"
              style="display:inline-block;padding:14px 40px;background:#7C3AED;color:#ffffff;font-size:14px;font-weight:600;letter-spacing:-0.01em;text-decoration:none;">
              Start Playing →
            </a>
          </td>
        </tr>
      </table>

    </div>

    <div style="padding:24px 0;text-align:center;">
      <p style="font-size:12px;color:rgba(255,255,255,0.25);margin:0 0 8px;">
        Follow us for updates, tips, and degen content
      </p>
      <a href="https://x.com/PullChainFun" style="font-size:13px;color:#9D6FFF;text-decoration:none;">
        @PullChainFun on X →
      </a>
    </div>

    <div style="text-align:center;padding-top:16px;border-top:1px solid rgba(255,255,255,0.04);">
      <p style="font-size:10px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.15);margin:0;">
        PullChain · Built on Base · pullchain.fun
      </p>
    </div>

  </div>
</body>
</html>
      `,
    });

  } catch (error) {
    console.error('Welcome email delivery failed', error instanceof Error ? error.name : 'unknown error');
  }
}

export async function sendFounderWelcomeEmail(email: string, username: string) {
  if (!email) return;
  const resend = await getResendClient();
  if (!resend) return;

  try {
    await resend.emails.send({
      from:    'Mojeeb Titilayo <mojeeb@pullchain.fun>',
      to:      email,
      subject: `Hey ${username}, welcome to PullChain 👋`,
      html: `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:40px 20px;background:#050508;font-family:system-ui,sans-serif;color:#ffffff;">
  <div style="max-width:520px;margin:0 auto;">

    <div style="text-align:center;margin-bottom:32px;">
      <img src="https://pullchain.fun/logo-mark.png" alt="PullChain" width="48" height="48" style="display:block;margin:0 auto 10px;" />
      <div style="font-size:22px;font-weight:700;letter-spacing:-0.03em;">
        Pull<span style="color:#9D6FFF;">Chain</span><span style="color:#FACC15;">.</span>
      </div>
    </div>

    <div style="background:#0D0D14;border:1px solid rgba(124,58,237,0.2);padding:40px 32px;">

      <div style="font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#9D6FFF;margin-bottom:16px;">
        A note from the founder
      </div>
      <h1 style="font-size:26px;font-weight:700;color:#ffffff;letter-spacing:-0.03em;line-height:1.1;margin:0 0 24px;">
        Hey ${username},<br/>
        <span style="color:#9D6FFF;">glad you're here.</span>
      </h1>

      <p style="font-size:15px;color:rgba(255,255,255,0.6);line-height:1.8;margin:0 0 20px;">
        I'm Mojeeb — the founder of PullChain. I built this because I believe learning crypto shouldn't feel like reading a textbook.
      </p>
      <p style="font-size:15px;color:rgba(255,255,255,0.6);line-height:1.8;margin:0 0 20px;">
        PullChain is the first Jenga-powered Web3 education game on Base. Pull blocks, answer real questions, earn soulbound NFT certificates — proof that you actually know your stuff.
      </p>
      <p style="font-size:15px;color:rgba(255,255,255,0.6);line-height:1.8;margin:0 0 28px;">
        You've set up your profile. Now it's time to play. 👇
      </p>

      <div style="height:1px;background:rgba(255,255,255,0.06);margin-bottom:28px;"></div>

      <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
        <tr>
          <td align="center">
            <a href="https://pullchain.fun/learn"
              style="display:inline-block;padding:14px 40px;background:#7C3AED;color:#ffffff;font-size:14px;font-weight:600;letter-spacing:-0.01em;text-decoration:none;">
              Start Playing →
            </a>
          </td>
        </tr>
      </table>

      <div style="height:1px;background:rgba(255,255,255,0.06);margin-bottom:24px;"></div>

      <p style="font-size:13px;color:rgba(255,255,255,0.4);line-height:1.8;margin:0;">
        If you ever have feedback, ideas, or just want to talk crypto — reply to this email. I read every message personally.
      </p>

      <div style="margin-top:32px;padding-top:24px;border-top:1px solid rgba(255,255,255,0.06);">
        <p style="font-size:14px;color:rgba(255,255,255,0.6);margin:0;">
          — Mojeeb Titilayo<br/>
          <span style="color:#9D6FFF;">Founder, PullChain · BlindspotLab</span>
        </p>
      </div>

    </div>

    <div style="padding:24px 0;text-align:center;">
      <p style="font-size:12px;color:rgba(255,255,255,0.25);margin:0 0 8px;">
        Follow us for updates, tips, and degen content
      </p>
      <a href="https://x.com/PullChainFun" style="font-size:13px;color:#9D6FFF;text-decoration:none;">
        @PullChainFun on X →
      </a>
    </div>

    <div style="text-align:center;padding-top:16px;border-top:1px solid rgba(255,255,255,0.04);">
      <p style="font-size:10px;letter-spacing:0.12em;text-transform:uppercase;color:rgba(255,255,255,0.15);margin:0;">
        PullChain · Built on Base · pullchain.fun
      </p>
    </div>

  </div>
</body>
</html>
      `,
    });

  } catch (error) {
    console.error('Founder welcome email delivery failed', error instanceof Error ? error.name : 'unknown error');
  }
}
