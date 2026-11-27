<?php

namespace App\Mail;

use App\Models\ContactMessage;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ContactInquiryReplyMail extends Mailable
{
    use Queueable, SerializesModels;

    public ContactMessage $contactMessage;
    public string $replyMessage;

    public function __construct(ContactMessage $contactMessage, string $replyMessage)
    {
        $this->contactMessage = $contactMessage;
        $this->replyMessage = $replyMessage;
    }

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Response from Final Look Barbershop: ' . $this->contactMessage->subject,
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
                .greeting { font-size: 18px; font-weight: 900; color: #0f172a; margin-bottom: 16px; }
                .reply-box { background: #f8fafc; border: 2px solid #ea580c; padding: 20px; border-radius: 14px; font-size: 14px; line-height: 1.6; color: #0f172a; font-weight: 600; margin-bottom: 24px; }
                .quote-box { background: #f1f5f9; border-left: 4px solid #94a3b8; padding: 14px; border-radius: 6px; font-size: 12px; color: #475569; margin-top: 20px; }
                .footer { background: #f1f5f9; padding: 20px; text-align: center; font-size: 11px; color: #64748b; font-weight: 700; border-top: 1px solid #e2e8f0; }
            </style>
        </head>
        <body>
            <div class='container'>
                <div class='header'>
                    <h1>FINAL LOOK BARBERSHOP</h1>
                    <p>Response to Your Inquiry</p>
                </div>
                <div class='body-content'>
                    <div class='greeting'>Hello " . htmlspecialchars($this->contactMessage->name) . ",</div>
                    <p style='font-size: 14px; color: #475569; font-weight: 600; margin-bottom: 16px;'>Thank you for reaching out to us. Here is our official response regarding your inquiry:</p>

                    <div class='reply-box'>
                        " . nl2br(htmlspecialchars($this->replyMessage)) . "
                    </div>

                    <div class='quote-box'>
                        <div style='font-weight: 800; text-transform: uppercase; font-size: 10px; color: #64748b; margin-bottom: 4px;'>Your Original Message:</div>
                        <div>\"" . htmlspecialchars($this->contactMessage->message) . "\"</div>
                    </div>
                </div>
                <div class='footer'>
                    &copy; " . date('Y') . " Final Look Barbershop &bull; Thank you for choosing us!
                </div>
            </div>
        </body>
        </html>
        ";
    }
}
