import os
import smtplib
from email.message import EmailMessage
import random
import string

# For production, these should be securely injected via environment variables
SMTP_SERVER = "smtp.gmail.com"
SMTP_PORT = 465
# Default to a mock print mechanism if no email is provided to avoid crashing
SMTP_EMAIL = os.environ.get("SMTP_EMAIL", "")
SMTP_PASSWORD = os.environ.get("SMTP_PASSWORD", "")

def generate_otp(length=6):
    return ''.join(random.choices(string.digits, k=length))

def send_otp_email(recipient_email, otp_code):
    if not SMTP_EMAIL or not SMTP_PASSWORD:
        # Fallback for local testing / immediate deployment without credentials
        print(f"\\n{'='*40}")
        print(f"MOCK EMAIL SENT TO: {recipient_email}")
        print(f"AURA MEDICAL OTP CODE: {otp_code}")
        print(f"{'='*40}\\n")
        return True

    try:
        msg = EmailMessage()
        msg.set_content(f"Your Aura Medical registration OTP is: {otp_code}\\n\\nThis code will expire in 10 minutes.")
        msg['Subject'] = "Aura Medical - Verification Code"
        msg['From'] = SMTP_EMAIL
        msg['To'] = recipient_email

        with smtplib.SMTP_SSL(SMTP_SERVER, SMTP_PORT) as server:
            server.login(SMTP_EMAIL, SMTP_PASSWORD)
            server.send_message(msg)
        return True
    except Exception as e:
        print(f"Failed to send email: {e}")
        return False
