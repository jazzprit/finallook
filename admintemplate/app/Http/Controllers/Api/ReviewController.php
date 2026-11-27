<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Review::with(['customer', 'master']);

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('rating')) {
            $query->where('rating', $request->rating);
        }

        $reviews = $query->orderBy('id', 'desc')->paginate($request->get('per_page', 15));

        return response()->json($reviews);
    }

    public function updateStatus(Request $request, int $id): JsonResponse
    {
        $validated = $request->validate([
            'status' => 'required|in:Pending,Approved,Rejected,Hidden',
        ]);

        $review = Review::findOrFail($id);
        $updateData = ['status' => $validated['status']];

        if ($validated['status'] === 'Approved') {
            $updateData['approved_at'] = now();
            $updateData['approved_by'] = $request->user()->id;
        }

        $review->update($updateData);

        return response()->json([
            'message' => "Review status updated to {$validated['status']}.",
            'review' => $review->fresh(['customer', 'master']),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $review = Review::findOrFail($id);
        $review->delete();

        return response()->json(['message' => 'Review deleted successfully.']);
    }
}
