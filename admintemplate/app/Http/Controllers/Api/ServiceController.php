<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ServiceController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $query = Service::withCount('masters');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }

        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('name', 'like', "%{$search}%")
                  ->orWhere('description', 'like', "%{$search}%");
            });
        }

        // Ensure display orders are sequential and contiguous (1, 2, 3, ...)
        $this->normalizeDisplayOrders();

        $services = $query->orderBy('display_order', 'asc')->get();

        return response()->json($services);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => 'required|string|max:150',
            'duration_minutes' => 'required|integer|min:5',
            'price' => 'required|numeric|min:0',
            'buffer_minutes' => 'nullable|integer|min:0',
            'description' => 'nullable|string',
            'photo' => 'nullable|string',
            'display_order' => 'nullable|integer',
            'status' => 'required|in:Active,Inactive',
        ]);

        $maxOrder = Service::max('display_order') ?? 0;
        $targetOrder = isset($validated['display_order']) && $validated['display_order'] > 0 
            ? (int)$validated['display_order'] 
            : ($maxOrder + 1);

        if ($targetOrder > $maxOrder + 1) {
            $targetOrder = $maxOrder + 1;
        }

        // Shift existing services at or after targetOrder by +1 to prevent duplicates
        Service::where('display_order', '>=', $targetOrder)->increment('display_order');

        $validated['display_order'] = $targetOrder;
        $validated['slug'] = Str::slug($validated['name']) . '-' . rand(100, 999);
        $validated['created_by'] = $request->user()->id;

        $service = Service::create($validated);

        // Normalize all display orders to 1, 2, 3, ...
        $this->normalizeDisplayOrders();

        return response()->json([
            'message' => 'Service created successfully with display order reordering.',
            'service' => $service->fresh(),
        ], 201);
    }

    public function show(int $id): JsonResponse
    {
        $service = Service::with('masters')->findOrFail($id);
        return response()->json($service);
    }

    public function update(Request $request, int $id): JsonResponse
    {
        $service = Service::findOrFail($id);
        $oldOrder = (int)$service->display_order;

        $validated = $request->validate([
            'name' => 'required|string|max:150',
            'duration_minutes' => 'required|integer|min:5',
            'price' => 'required|numeric|min:0',
            'buffer_minutes' => 'nullable|integer|min:0',
            'description' => 'nullable|string',
            'photo' => 'nullable|string',
            'display_order' => 'nullable|integer',
            'status' => 'required|in:Active,Inactive',
        ]);

        $maxOrder = Service::max('display_order') ?? 1;
        $newOrder = isset($validated['display_order']) && $validated['display_order'] > 0 
            ? (int)$validated['display_order'] 
            : $oldOrder;

        if ($newOrder > $maxOrder) {
            $newOrder = $maxOrder;
        }

        // Reorder display positions if order changed
        if ($newOrder !== $oldOrder) {
            if ($newOrder < $oldOrder) {
                // Moving service UP: increment services between newOrder and oldOrder - 1
                Service::where('id', '!=', $service->id)
                    ->where('display_order', '>=', $newOrder)
                    ->where('display_order', '<', $oldOrder)
                    ->increment('display_order');
            } else {
                // Moving service DOWN: decrement services between oldOrder + 1 and newOrder
                Service::where('id', '!=', $service->id)
                    ->where('display_order', '>', $oldOrder)
                    ->where('display_order', '<=', $newOrder)
                    ->decrement('display_order');
            }
        }

        $validated['display_order'] = $newOrder;
        $validated['updated_by'] = $request->user()->id;

        $service->update($validated);

        // Normalize all display orders to 1, 2, 3, ...
        $this->normalizeDisplayOrders();

        return response()->json([
            'message' => 'Service updated successfully with display order reordering.',
            'service' => $service->fresh(),
        ]);
    }

    public function destroy(int $id): JsonResponse
    {
        $service = Service::findOrFail($id);
        $deletedOrder = (int)$service->display_order;

        $service->delete();

        // Shift down all services with higher display orders by -1
        Service::where('display_order', '>', $deletedOrder)->decrement('display_order');

        // Normalize all display orders to 1, 2, 3, ...
        $this->normalizeDisplayOrders();

        return response()->json(['message' => 'Service deleted successfully.']);
    }

    /**
     * Helper to guarantee contiguous display orders (1, 2, 3, 4...) with zero duplicates or gaps.
     */
    private function normalizeDisplayOrders(): void
    {
        $services = Service::orderBy('display_order', 'asc')->orderBy('id', 'asc')->get();
        foreach ($services as $index => $s) {
            $expectedOrder = $index + 1;
            if ((int)$s->display_order !== $expectedOrder) {
                $s->update(['display_order' => $expectedOrder]);
            }
        }
    }
}
