<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;

class UserController extends Controller
{
    /**
     * Ambil data profil
     */
    public function show($nomorInduk)
    {
        $user = User::where('nomor_induk', $nomorInduk)
                    ->orWhere('nomorInduk', $nomorInduk)
                    ->first();

        if (!$user) {
            $user = User::create([
                'nama'        => 'Muhammad Farhan Muzakhi',
                'nomor_induk' => $nomorInduk,
                'nomorInduk'  => $nomorInduk,
                'prodi'       => 'Teknik Informatika',
                'email'       => 'nmad.123140075@studentitera.ac.id',
                'telepon'     => '082184054750',
                'alamat'      => 'lampung, kota metro',
                'foto'        => ''
            ]);
        }

        return response()->json([
            'success' => true,
            'user'    => $user
        ], 200);
    }

    /**
     * Simpan Perubahan Profil
     */
    public function update(Request $request, $nomorInduk)
    {
        $user = User::where('nomor_induk', $nomorInduk)
                    ->orWhere('nomorInduk', $nomorInduk)
                    ->first();

        if (!$user) {
            return response()->json(['success' => false, 'message' => 'User tidak ditemukan.'], 404);
        }

        // Ambil data dari form React
        $user->nama    = $request->input('nama')    ?? $user->nama;
        $user->prodi   = $request->input('prodi')   ?? $user->prodi;
        $user->email   = $request->input('email')   ?? $user->email;
        $user->telepon = $request->input('telepon') ?? $user->telepon;
        $user->alamat  = $request->input('alamat')  ?? $user->alamat;
        
        if ($request->has('foto')) {
            $user->foto = $request->input('foto');
        }

        $user->save();

        return response()->json([
            'success' => true,
            'message' => 'Profil berhasil diperbarui!',
            'user'    => $user
        ], 200);
    }
}