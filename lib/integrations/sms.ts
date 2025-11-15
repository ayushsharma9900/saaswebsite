import twilio from 'twilio'

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN
)

interface SMSParams {
  to: string
  message: string
}

export async function sendSMS({ to, message }: SMSParams) {
  try {
    const result = await client.messages.create({
      body: message,
      from: process.env.TWILIO_PHONE_NUMBER,
      to,
    })

    return {
      success: true,
      messageId: result.sid,
    }
  } catch (error: any) {
    throw new Error(`Failed to send SMS: ${error.message}`)
  }
}
