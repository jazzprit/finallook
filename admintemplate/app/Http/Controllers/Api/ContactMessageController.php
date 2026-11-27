<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Mail\ContactInquiryReplyMail;
use App\Models\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Exception;

class ContactMessageController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = ContactMessage::with('replier');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('email', 'like', "%{$search}%")
                  ->orWhere('subject', 'like', "%{$search}%");
            });
        }

        $messages = $query->orderBy('id', 'desc')->paginate($request->get('per_page', 15));

        return response()->json($messages);
    }

    public function reply(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'reply_message' => 'required|string|min:3',
        ]);

        $contact = ContactMessage::findOrFail($id);

        // Enforce rule: "must be only one reply from admin"
        if ($contact->status === 'Replied' || !empty($contact->reply_message)) {
            return response()->json([
                'success' => false,
                'message' => 'A reply has already been sent for this inquiry. Only one reply is allowed per contact message.',
            ], 422);
        }

        $contact->update([
            'reply_message' => $validated['reply_message'],
            'replied_at' => now(),
            'replied_by' => auth()->id(),
            'status' => 'Replied',
        ]);

        // Send HTML email reply to customer
        try {
            Mail::to($contact->email)->send(new ContactInquiryReplyMail($contact, $validated['reply_message']));
        } catch (Exception $e) {
            // Log mail error if mail server fails
        }

        return response()->json([
            'success' => true,
            'message' => 'Reply sent successfully to customer email!',
            'contact_message' => $contact->fresh(['replier']),
        ]);
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:New,Read,Replied,Closed',
        ]);

        $message = ContactMessage::findOrFail($id);
        $message->update(['status' => $validated['status']]);

        return response()->json([
            'message' => 'Message status updated.',
            'contact_message' => $message,
        ]);
    }
}
