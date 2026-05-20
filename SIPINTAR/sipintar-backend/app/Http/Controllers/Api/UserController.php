<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UserController extends Controller
{
    public function show($nomorInduk)
    {
        try {
            $user = DB::table('users')
                      ->where('nomor_induk', $nomorInduk)
                      ->first();

            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User tidak ditemukan.'
                ], 404);
            }

            return response()->json([
                'success' => true,
                'user'    => $user
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }

    public function update(Request $request, $nomorInduk)
    {
        try {
            $user = DB::table('users')
                      ->where('nomor_induk', $nomorInduk)
                      ->first();

            if (!$user) {
                return response()->json([
                    'success' => false,
                    'message' => 'User tidak ditemukan.'
                ], 404);
            }

            DB::table('users')
              ->where('nomor_induk', $nomorInduk)
              ->update([
                  'nama'    => $request->input('nama')    ?? $user->nama,
                  'prodi'   => $request->input('prodi')   ?? $user->prodi,
                  'email'   => $request->input('email')   ?? $user->email,
                  'telepon' => $request->input('telepon') ?? $user->telepon,
                  'alamat'  => $request->input('alamat')  ?? $user->alamat,
              ]);

            $updated = DB::table('users')
                         ->where('nomor_induk', $nomorInduk)
                         ->first();

            return response()->json([
                'success' => true,
                'message' => 'Profil berhasil diperbarui!',
                'user'    => $updated
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => $e->getMessage()
            ], 500);
        }
    }
}