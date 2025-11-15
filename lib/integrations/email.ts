import { Resend } from 'resend'

const resend = new Resend(process.env.RESEND_API_KEY)

interface EmailParams {
  to: string
  subject: string
  body: string
  from?: string
}

export async function sendEmail({ to, subject, body, from }: EmailParams) {
  try {
    const data = await resend.emails.send({
      from: from || 'noreply@flowmate.app',
      to: [to],
      subject,
      html: body,
    })

    return {
      success: true,
      messageId: data.id,
    }
  } catch (error: any) {
    throw new Error(`Failed to send email: ${error.message}`)
  }
}
