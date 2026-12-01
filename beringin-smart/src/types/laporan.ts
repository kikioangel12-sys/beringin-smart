export interface Laporan {
  id: number;
  nama: string;
  lokasi: string;
  kategori: string;
  deskripsi: string;
  created_at: string;
  status: 'Menunggu' | 'Sedang Diproses' | 'Selesai';
}
