<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\FiturPintar;
use Illuminate\Http\Request;

class FiturController extends Controller
{
    public function index()
    {
        try {
            $data = FiturPintar::all();

            return response()->json([
                'success' => true,
                'message' => 'Detail data SIPINTAR berhasil diambil',
                'data'    => $data
            ], 200);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Terjadi kesalahan pada server backend',
                'error'   => $e->getMessage()
            ], 500);
        }
    }
}