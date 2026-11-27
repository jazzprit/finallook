<?php

namespace App\Mail;

use App\Models\ContactMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactInquiryConfirmationMail extends Mailable
{
    use Queueable, SerializesModels;

    public ContactMessage $contactMessage;

    public function __construct(ContactMessage $contactMessage)
    {
        $this->contactMessage = $contactMessage;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'We Received Your Message - Final Look Barbershop',
        );
    }

    public function content(): Content
    {
        return new Content(
            htmlString: $this->buildHtml(),
        );
    }

    private function buildHtml(): string
    {
        return "
        <!DOCTYPE html>
        <html>
        <head>
            <meta charset='utf-8'>
            <style>
                body { font-family: 'Segoe UI', Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 20px; color: #0f172a; }
                .container { max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 16px; border: 2px solid #e2e8f0; overflow: hidden; box-shadow: 0 4px 6px -1px rgba(0,0,0,0.1); }
                .header { background: #0f172a; padding: 28px; text-align: center; border-bottom: 3px solid #ea580c; }
                .header h1 { color: #ffffff; margin: 0; font-size: 22px; font-weight: 900; letter-spacing: 2px; text-transform: uppercase; }
                .header p { color: #ea580c; margin: 5px 0 0 0; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; }
                .body-content { padding: 32px; }
                .greeting { font-size: 18px; font-weight: 900; color: #0f172a; margin-bottom: 12px; }
                .text { font-size: 14px; line-height: 1.6; color: #334155; font-weight: 600; margin-bottom: 20px; }
                .notice-box { background: #fff7ed; border-left: 4px solid #ea580c; padding: 16px; border-radius: 8px; font-size: 13px; font-weight: 700; color: #9a3412; margin-bottom: 24px; }
                .summary-box { background: #f8fafc; border: 2px solid #e2e8f0; padding: 16px; border-radius: 12px; font-size: 13px; color: #475569; }
                .footer { background: #f1f5f9; padding: 20px; text-align: center; font-size: 11px; color: #64748b; font-weight: 700; border-top: 1px solid #e2e8f0; }
            </style>
        </head>
        <body>
            <div class='container'>
                <div class='header'>
                    <h1>FINAL LOOK BARBERSHOP</h1>
                    <p>Contact Request Confirmation</p>
                </div>
                <div class='body-content'>
                    <div class='greeting'>Hello " . htmlspecialchars($this->contactMessage->name) . ",</div>
                    <p class='text'>Thank you for contacting <strong>Final Look Barbershop</strong>! We have successfully received your inquiry and our management team is reviewing your message.</p>

                    <div class='notice-box'>
                        ⏰ <strong>Response Guaranteed:</strong> Our team will get back to you within 24 hours.
                    </div>

                    <div class='summary-box'>
                        <div style='font-weight: 800; text-transform: uppercase; font-size: 11px; color: #64748b; margin-bottom: 6px;'>Your Inquiry Details</div>
                        <div><strong>Subject:</strong> " . htmlspecialchars($this->contactMessage->subject) . "</div>
                        <div style='margin-top: 6px;'><strong>Message:</strong> " . nl2br(htmlspecialchars($this->contactMessage->message)) . "</div>
                    </div>
                </div>
                <div class='footer'>
                    &copy; " . date('Y') . " Final Look Barbershop &bull; All Rights Reserved.
                </div>
            </div>
        </body>
        </html>
        ";
    }
}
