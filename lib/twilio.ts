import twilio from 'twilio';

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const twilioPhone = process.env.TWILIO_PHONE_NUMBER;

if (!accountSid || !authToken || !twilioPhone) {
  throw new Error('Twilio environment variables are not set');
}

const client = twilio(accountSid, authToken);

export async function sendOTP(phone: string, otp: string): Promise<void> {
  try {
    await client.messages.create({
      body: `Your OTP code is ${otp}`,
      from: twilioPhone,
      to: phone,
    });
    console.log(`OTP sent to ${phone}`);
  } catch (error) {
    console.error('Error sending OTP:', error);
    throw error;
  }
}

export function generateOTP(length: number = 6): string {
  return Math.floor(100000 + Math.random() * 900000).toString().substring(0, length);
}