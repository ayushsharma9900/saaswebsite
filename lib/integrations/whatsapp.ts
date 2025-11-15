import axios from 'axios'

interface WhatsAppParams {
  to: string
  message: string
}

export async function sendWhatsApp({ to, message }: WhatsAppParams) {
  try {
    const response = await axios.post(
      `https://graph.facebook.com/v18.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`,
      {
        messaging_product: 'whatsapp',
        to: to.replace(/\D/g, ''),
        type: 'text',
        text: {
          body: message,
        },
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
          'Content-Type': 'application/json',
        },
      }
    )

    return {
      success: true,
      messageId: response.data.messages[0].id,
    }
  } catch (error: any) {
    throw new Error(`Failed to send WhatsApp message: ${error.response?.data?.error?.message || error.message}`)
  }
}
