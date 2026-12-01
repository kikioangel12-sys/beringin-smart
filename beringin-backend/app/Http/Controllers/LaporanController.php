<?php

namespace App\Http\Controllers;

use App\Models\Laporan;
use Illuminate\Http\Request;

class LaporanController extends Controller
{
    // Menampilkan daftar laporan
    public function index(Request $request)
    {
        $user = $request->user();

        if ($user->role === 'petugas') {
            $laporans = Laporan::with('user')
                ->latest()
                ->get();
        } else {
            $laporans = Laporan::where('user_id', $user->id)
                ->latest()
                ->get();
        }

        return response()->json([
            'message' => 'Daftar laporan berhasil diambil',
            'data' => $laporans,
        ]);
    }

    // Menambahkan laporan baru
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nama' => 'required|string|max:255',
            'lokasi' => 'required|string|max:255',
            'kategori' => 'required|string|max:255',
            'deskripsi' => 'required|string',
        ]);

        $laporan = Laporan::create([
            'user_id' => $request->user()->id,
            'nama' => $validated['nama'],
            'lokasi' => $validated['lokasi'],
            'kategori' => $validated['kategori'],
            'deskripsi' => $validated['deskripsi'],
            'status' => 'Menunggu',
        ]);

        return response()->json([
            'message' => 'Laporan berhasil ditambahkan',
            'data' => $laporan,
        ], 201);
    }

    // Melihat detail laporan
    public function show(Request $request, Laporan $laporan)
    {
        $user = $request->user();

        if ($user->role !== 'petugas' && $laporan->user_id != $user->id) {
            return response()->json([
                'message' => 'Anda tidak memiliki akses ke laporan ini',
            ], 403);
        }

        return response()->json([
            'message' => 'Detail laporan berhasil diambil',
            'data' => $laporan->load('user'),
        ]);
    }

    // Mengubah status laporan (khusus petugas)
    public function updateStatus(Request $request, Laporan $laporan)
    {
        if ($request->user()->role !== 'petugas') {
            return response()->json([
                'message' => 'Hanya petugas yang dapat mengubah status laporan',
            ], 403);
        }

        $validated = $request->validate([
            'status' => 'required|in:Menunggu,Sedang Diproses,Selesai',
        ]);

        $laporan->update([
            'status' => $validated['status'],
        ]);

        return response()->json([
            'message' => 'Status laporan berhasil diperbarui',
            'data' => $laporan,
        ]);
    }

    // Menghapus laporan
    public function destroy(Request $request, Laporan $laporan)
    {
        $user = $request->user();

        if ($user->role !== 'petugas' && $laporan->user_id != $user->id) {
            return response()->json([
                'message' => 'Anda tidak memiliki akses untuk menghapus laporan ini',
            ], 403);
        }

        $laporan->delete();

        return response()->json([
            'message' => 'Laporan berhasil dihapus',
        ]);
    }
}
