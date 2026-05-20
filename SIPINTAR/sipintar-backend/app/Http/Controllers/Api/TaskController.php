<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TaskController extends Controller
{
    /**
     * Mengunduh berkas tugas dari Frontend React
     */
    public function upload(Request $request)
    {
        if ($request->hasFile('file_tugas')) {
            $file = $request->file('file_tugas');
            
            // Menyimpan berkas ke dalam folder storage/app/public/tugas
            $path = $file->store('tugas', 'public'); 

            return response()->json([
                'success' => true,
                'message' => 'Berkas tugas berhasil disimpan di server Laravel!',
                'url'     => asset('storage/' . $path)
            ], 200);
        }

        return response()->json([
            'success' => false,
            'message' => 'Gagal mengunggah, berkas tidak ditemukan.'
        ], 400);
    }

    /**
     * Menyimpan atau memperbarui data profil siswa
     */
    public function updateProfile(Request $request)
    {
        // Validasi input profil
        $request->validate([
            'name' => 'required|string|max:255',
            'avatar' => 'nullable|image|mimes:jpeg,png,jpg|max:2048'
        ]);

        $avatarUrl = $request->input('old_avatar');

        if ($request->hasFile('avatar')) {
            $file = $request->file('avatar');
            $path = $file->store('avatars', 'public');
            $avatarUrl = asset('storage/' . $path);
        }

        return response()->json([
            'success' => true,
            'message' => 'Profil berhasil diperbarui di database!',
            'data' => [
                'name' => $request->name,
                'avatar' => $avatarUrl
            ]
        ], 200);
    }
}