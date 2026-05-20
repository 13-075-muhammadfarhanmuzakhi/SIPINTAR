<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class FiturPintar extends Model
{
    use HasFactory;

    protected $table = 'fitur_pintars';

    protected $fillable = [
        'judul',
        'deskripsi',
        'kategori',
    ];
}