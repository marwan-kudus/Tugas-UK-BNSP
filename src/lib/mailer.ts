import nodemailer from 'nodemailer';

export function getTransport() {
  const host = process.env.SMTP_HOST!;
  const port = Number(process.env.SMTP_PORT ?? '587');
  const user = process.env.SMTP_USER!;
  const pass = process.env.SMTP_PASS!;
  return nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });
}

export async function sendContactEmail(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}) {
  const transporter = getTransport();
  const from = process.env.SMTP_FROM!;
  const to = process.env.SMTP_TO!;
  await transporter.sendMail({
    from,
    to,
    subject: `[Kontak] ${input.subject} — ${input.name}`,
    replyTo: input.email,
    text: `${input.name} <${input.email}>\n\n${input.message}`,
  });
}
