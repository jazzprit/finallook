<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class SettingController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Setting::all());
    }

    public function update(Request $request): JsonResponse
    {
        $request->validate([
            'settings' => 'required|array',
            'settings.*.setting_key' => 'required|string',
            'settings.*.setting_value' => 'nullable',
        ]);

        foreach ($request->settings as $item) {
            Setting::where('setting_key', $item['setting_key'])
                ->update(['setting_value' => $item['setting_value']]);
        }

        return response()->json(['message' => 'Settings updated successfully.']);
    }
}
