"""
StageLink Email Service
=======================
Handles transactional and verification email dispatching using Django's
configured email backend with branded, responsive HTML templates.
"""

import logging
from django.core.mail import send_mail
from django.conf import settings

logger = logging.getLogger(__name__)


def send_verification_email(email: str, code: str, user_name: str = "Member", role: str = "candidate") -> bool:
    """
    Sends a 6-digit email verification code to the registered user.
    Uses HTML and plain text multipart email.
    """
    clean_name = user_name or "StageLink Member"
    role_label = "Production Studio Recruiter" if role == "recruiter" else "Artist / Candidate"
    subject = f"{code} is your StageLink email verification code"

    plain_message = (
        f"Hello {clean_name},\n\n"
        f"Thank you for signing up on StageLink as a {role_label}.\n\n"
        f"Your 6-digit email verification code is: {code}\n\n"
        f"This code will expire in 15 minutes. Please enter it on the verification page to activate your account.\n\n"
        f"If you did not register on StageLink, please ignore this email.\n\n"
        f"Best regards,\n"
        f"The StageLink Team\n"
        f"https://stagelink.com"
    )

    html_message = f"""
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="utf-8">
      <title>StageLink Verification Code</title>
    </head>
    <body style="margin: 0; padding: 24px; background-color: #0b0f19; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
      <table width="100%" border="0" cellspacing="0" cellpadding="0">
        <tr>
          <td align="center">
            <table width="100%" max-width="560" style="max-width: 560px; background-color: #ffffff; border-radius: 20px; overflow: hidden; box-shadow: 0 10px 30px rgba(0,0,0,0.15);">
              <!-- Header -->
              <tr>
                <td style="padding: 32px 32px 20px 32px; text-align: center; background: linear-gradient(135deg, #111214 0%, #1a1c22 100%);">
                  <div style="display: inline-block; width: 44px; height: 44px; line-height: 44px; background-color: #FA5A36; border-radius: 12px; color: #ffffff; font-size: 24px; font-weight: 900; text-align: center;">
                    S
                  </div>
                  <h1 style="margin: 12px 0 0 0; color: #ffffff; font-size: 22px; font-weight: 700; letter-spacing: -0.5px;">StageLink</h1>
                  <p style="margin: 4px 0 0 0; color: #94a3b8; font-size: 13px;">International Talent & Casting Network</p>
                </td>
              </tr>
              <!-- Body -->
              <tr>
                <td style="padding: 32px;">
                  <h2 style="margin: 0 0 12px 0; color: #0f172a; font-size: 20px; font-weight: 700;">Verify your email address</h2>
                  <p style="margin: 0 0 20px 0; color: #475569; font-size: 14px; line-height: 1.6;">
                    Hello <strong>{clean_name}</strong>,
                  </p>
                  <p style="margin: 0 0 24px 0; color: #475569; font-size: 14px; line-height: 1.6;">
                    Thank you for joining StageLink. Please use the following 6-digit verification code to confirm your email and activate your <strong>{role_label}</strong> account:
                  </p>
                  <!-- Verification Code Box -->
                  <div style="text-align: center; margin: 28px 0; padding: 20px; background-color: #fff1ee; border: 2px dashed #FA5A36; border-radius: 14px;">
                    <span style="font-family: 'Courier New', Courier, monospace; font-size: 34px; font-weight: 800; letter-spacing: 10px; color: #FA5A36; display: inline-block;">
                      {code}
                    </span>
                  </div>
                  <p style="margin: 0 0 16px 0; color: #64748b; font-size: 13px; line-height: 1.5; text-align: center;">
                    ⏱️ This verification code is valid for <strong>15 minutes</strong>.
                  </p>
                  <div style="border-top: 1px solid #f1f5f9; margin-top: 24px; padding-top: 20px;">
                    <p style="margin: 0; color: #94a3b8; font-size: 12px; line-height: 1.5;">
                      If you did not request this verification code, you can safely ignore this email. No changes will be made to your email address.
                    </p>
                  </div>
                </td>
              </tr>
              <!-- Footer -->
              <tr>
                <td style="background-color: #f8fafc; padding: 20px 32px; text-align: center; border-top: 1px solid #e2e8f0;">
                  <p style="margin: 0; color: #94a3b8; font-size: 12px;">
                    © 2026 StageLink. All rights reserved.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
    </html>
    """

    from_email = getattr(settings, 'DEFAULT_FROM_EMAIL', 'StageLink <verify@stagelink.com>')

    try:
        send_mail(
            subject=subject,
            message=plain_message,
            from_email=from_email,
            recipient_list=[email],
            html_message=html_message,
            fail_silently=False,
        )
        logger.info(f"Verification email successfully dispatched to {email}")
        return True
    except Exception as err:
        logger.warning(f"Could not send email to {email} via SMTP/Backend: {err}")
        return False
