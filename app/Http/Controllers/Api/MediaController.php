<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Media;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MediaController extends Controller
{
    public function index()
    {
        $media = Media::all();
        return response()->json([
            'media' => $media
        ]);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'whatsapp' => 'nullable',
            'facebook' => 'nullable',
            'instagram' => 'nullable',
            'tiktok' => 'nullable',
            'phone' => 'nullable'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        $whatsapp = $request->whatsapp ?: '#';
        $facebook = $request->facebook ?: '#';
        $instagram = $request->instagram ?: '#';
        $tiktok = $request->tiktok ?: '#';
        $phone = $request->phone ?: '#';

        Media::create([
            'whatsapp' => $whatsapp,
            'facebook' => $facebook,
            'instagram' => $instagram,
            'tiktok' => $tiktok,
            'phone' => $phone
        ]);

        return response()->json([
            'message' => 'created successfully'
        ]);
    }

    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'whatsapp' => 'nullable',
            'facebook' => 'nullable',
            'instagram' => 'nullable',
            'tiktok' => 'nullable',
            'phone' => 'nullable',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 'error',
                'errors' => $validator->errors()
            ], 422);
        }

        $whatsapp = $request->whatsapp ?: '#';
        $facebook = $request->facebook ?: '#';
        $instagram = $request->instagram ?: '#';
        $tiktok = $request->tiktok ?: '#';
        $phone = $request->phone ?: '#';

        $media = Media::findOrFail($id);
        $media->update([
            'whatsapp' => $whatsapp,
            'facebook' => $facebook,
            'instagram' => $instagram,
            'tiktok' => $tiktok,
            'phone' => $phone
        ]);

        return response()->json([
            'message' => 'updated successfully'
        ]);
    }

    public function destroy($id)
    {
        $media = Media::findOrFail($id);
        $media->delete();
        return response()->json([
            'message' => 'deleted successfully'
        ]);
    }
}
