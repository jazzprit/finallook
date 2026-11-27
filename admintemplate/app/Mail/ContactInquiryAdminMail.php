<?php

namespace App\Mail;

use App\Models\ContactMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactInquiryAdminMail extends Mailable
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
            subject: ' New Contact Inquiry: ' . $this->contactMessage->subject,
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
                .header { background: #0f172a; padding: 24px; text-align: center; border-bottom: 3px solid #ea580c; }
                .header h1 { color: #ffffff; margin: 0; font-size: 20px; font-weight: 900; letter-spacing: 2px; text-transform: uppercase; }
                .header p { color: #ea580c; margin: 5px 0 0 0; font-size: 12px; font-weight: 800; text-transform: uppercase; letter-spacing: 1.5px; }
                .body-content { padding: 28px; }
                .badge { display: inline-block; background-color: #fff7ed; color: #c2410c; border: 1px solid #ffedd5; font-size: 11px; font-weight: 800; text-transform: uppercase; padding: 4px 10px; border-radius: 9999px; margin-bottom: 16px; }
                .field { margin-bottom: 16px; }
                .label { font-size: 11px; font-weight: 800; text-transform: uppercase; color: #64748b; margin-bottom: 4px; }
                .value { font-size: 14px; font-weight: 700; color: #0f172a; }
                .message-box { background: #f8fafc; border: 2px solid #cbd5e1; padding: 16px; border-radius: 12px; font-size: 13px; line-height: 1.6; color: #334155; }
                .footer { background: #f1f5f9; padding: 16px; text-align: center; font-size: 11px; color: #64748b; font-weight: 700; border-top: 1px solid #e2e8f0; }
            </style>
        </head>
        <body>
            <div class='container'>
                <div class='header'>
                    <h1>FINAL LOOK BARBERSHOP</h1>
                    <p>New Contact Inquiry Received</p>
                </div>
                <div class='body-content'>
                    <span class='badge'>New Inquiry Notification</span>
                    <h2 style='margin: 0 0 20px 0; font-size: 18px; font-weight: 900;'>A customer submitted a message:</h2>

                    <div class='field'>
                        <div class='label'>Customer Name</div>
                        <div class='value'>" . htmlspecialchars($this->contactMessage->name) . "</div>
                    </div>

                    <div class='field'>
                        <div class='label'>Email & Phone</div>
                        <div class='value'>" . htmlspecialchars($this->contactMessage->email) . " (" . htmlspecialchars($this->contactMessage->phone ?? 'N/A') . ")</div>
                    </div>

                    <div class='field'>
                        <div class='label'>Subject</div>
                        <div class='value'>" . htmlspecialchars($this->contactMessage->subject) . "</div>
                    </div>

                    <div class='field'>
                        <div class='label'>Message Content</div>
                        <div class='message-box'>" . nl2br(htmlspecialchars($this->contactMessage->message)) . "</div>
                    </div>
                </div>
                <div class='footer'>
                    Final Look Barbershop Admin Console &bull; Log in to reply to this message.
                </div>
            </div>
        </body>
        </html>
        ";
    }
}
