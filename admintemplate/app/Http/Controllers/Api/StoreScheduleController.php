<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\MasterWorkingHour;
use App\Models\StoreDay;
use App\Models\StoreWorkingHour;
use App\Models\User;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class StoreScheduleController extends Controller
{
    // Store Working Hours
    public function getStoreHours(): JsonResponse
    {
        return response()->json(StoreWorkingHour::orderBy('day_of_week', 'asc')->get());
    }

    public function updateStoreHours(Request $request): JsonResponse
    {
        $request->validate([
            'hours' => 'required|array',
            'hours.*.day_of_week' => 'required|integer|between:0,6',
            'hours.*.is_open' => 'required|boolean',
            'hours.*.opening_time' => 'required',
            'hours.*.closing_time' => 'required',
        ]);

        foreach ($request->hours as $item) {
            StoreWorkingHour::updateOrCreate([
                'day_of_week' => $item['day_of_week'],
            ], [
                'is_open' => $item['is_open'],
                'opening_time' => $item['opening_time'],
                'closing_time' => $item['closing_time'],
                'updated_by' => $request->user()->id,
            ]);
        }

        return response()->json(['message' => 'Store working hours updated successfully.']);
    }

    // Master Working Hours
    public function getMasterHours(int $masterId): JsonResponse
    {
        return response()->json(MasterWorkingHour::where('master_id', $masterId)->orderBy('day_of_week', 'asc')->get());
    }

    public function updateMasterHours(Request $request, int $masterId): JsonResponse
    {
        $request->validate([
            'hours' => 'required|array',
            'hours.*.day_of_week' => 'required|integer|between:0,6',
            'hours.*.is_working' => 'required|boolean',
            'hours.*.opening_time' => 'required',
            'hours.*.closing_time' => 'required',
        ]);

        foreach ($request->hours as $item) {
            MasterWorkingHour::updateOrCreate([
                'master_id' => $masterId,
                'day_of_week' => $item['day_of_week'],
            ], [
                'is_working' => $item['is_working'],
                'opening_time' => $item['opening_time'],
                'closing_time' => $item['closing_time'],
                'updated_by' => $request->user()->id,
            ]);
        }

        return response()->json(['message' => 'Master working hours updated successfully.']);
    }

    // Store Days (Schedule Exceptions)
    public function getStoreDays(Request $request): JsonResponse
    {
        $query = StoreDay::with('master');

        if ($request->filled('owner_type')) {
            $query->where('owner_type', $request->owner_type);
        }

        if ($request->filled('owner_id')) {
            $query->where('owner_id', $request->owner_id);
        }

        return response()->json($query->orderBy('id', 'desc')->get());
    }

    public function storeStoreDay(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'owner_type' => 'required|in:STORE,MASTER',
            'owner_id' => 'nullable|required_if:owner_type,MASTER|exists:users,id',
            'type' => 'required|in:SINGLE,MULTIPLE',
            'from_date' => 'required|date',
            'to_date' => 'required|date|after_or_equal:from_date',
            'description' => 'nullable|string',
            'status' => 'required|in:Active,Inactive',
        ]);

        $validated['created_by'] = $request->user()->id;

        $storeDay = StoreDay::create($validated);

        return response()->json([
            'message' => 'Store day exception created successfully.',
            'store_day' => $storeDay->load('master'),
        ], 201);
    }

    public function deleteStoreDay(int $id): JsonResponse
    {
        $storeDay = StoreDay::findOrFail($id);
        $storeDay->delete();

        return response()->json(['message' => 'Store day exception deleted successfully.']);
    }
}
