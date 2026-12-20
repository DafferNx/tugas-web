import { describe, it, expect } from "vitest";
import { validasiFormResep, filterResep, parseDaftarBaris } from "../frontend/js/utils";

describe('validasiFormResep', () => {
    it('harus mengembalikan valid true untuk data resep yang lengkap (happy path)',
        () => {
            const dataValid = {
                title: 'Nasi Goreng Spesial',
                author: 'Budi',
                category: 'Makanan Utama',
                description: 'Nasi goreng enak dan gurih',
                ingredients: 'Nasi\nTelur\nKecap',
                steps: 'Panaskan minyak\nMasukkan nasi',
            };

            const hasil = validasiFormResep(dataValid);

            expect(hasil.valid).toBe(true);
            expect(hasil.errors).toHaveLength(0);
        }
    );

    it('harus menolak jika judul kurang dari 3 karakter atau field kosong (edge case)',
        () => {
            const dataTidakLengkap = {
                title: 'Es',
                author: '   ',
                category: 'Minuman',
                description: '',
                ingredients: 'Air',
                steps: 'Tuang',
            };

            const hasil = validasiFormResep(dataTidakLengkap);

            expect(hasil.valid).toBe(false);
            expect(hasil.errors).toContain('Nama resep minimal 3 karakter.');
            expect(hasil.errors).toContain('Nama pembuat resep wajib diisi.');
            expect(hasil.errors).toContain('Deskripsi wajib diisi.');
        }
    );

    it('harus menangani input null atau bukan objek tanpa error (input tidak valid)',
        () => {
            const dataNull = null;

            const hasil = validasiFormResep(dataNull);

            expect(hasil.valid).toBe(false);
            expect(hasil.errors).toContain('Data resep tidak valid.');
        }
    );
});

describe('filterResep', () => {
    const sampleResep = [
        {
            id: 1,
            title: 'Nasi Goreng',
            author: 'Andi',
            category: 'Makanan Utama',
            description: 'Nasi goreng kampung',
        },
        {
            id: 2,
            title: 'Es Teh Manis',
            author: 'Siti',
            category: 'Minuman',
            description: 'Segar diminum siang hari',
        },
        {
            id: 3,
            title: 'Pisang Goreng',
            author: 'Andi',
            category: 'Camilan',
            description: 'Camilan sore renyah',
        },
    ];

    it('harus memfilter berdasarkan kata kunci dan kategori secara case-insensitive (happy path)',
        () => {
            const kataKunci = 'goreng';
            const kategori = 'Makanan Utama';

            const hasil = filterResep(sampleResep, kataKunci, kategori);

            expect(hasil).toHaveLength(1);
            expect(hasil[0].title).toBe('Nasi Goreng');
        }
    );

    it('harus mengembalikan semua resep jika kata kunci dan kategori kosong (edge case)',
        () => {
            const kataKunci = '';
            const kategori = '';

            const hasil = filterResep(sampleResep, kataKunci, kategori);

            expect(hasil).toHaveLength(3);
        }
    );

    it('harus mengembalikan array kosong jika input bukan array (input tidak valid)',
        () => {
            const inputSalah = null;

            const hasil = filterResep(inputSalah, 'nasi', '');

            expect(hasil).toEqual([]);
        }
    );
});

describe('parseDaftarBaris', () => {
    it('harus memecah teks multi-baris menjadi array bersih (happy path)',
        () => {
            const teks = '2 butir telur\n1 sdm kecap\nGaram secukupnya';

            const hasil = parseDaftarBaris(teks);

            expect(hasil).toEqual([
                '2 butir telur',
                '1 sdm kecap',
                'Garam secukupnya',
            ]);
        }
    );

    it('harus mengabaikan baris kosong dan spasi berlebih (edge case)',
        () => {
            const teks = '  Gula  \n\n   \n  Garam \n';

            const hasil = parseDaftarBaris(teks);

            expect(hasil).toEqual(['Gula', 'Garam']);
        }
    );

    it('harus mengembalikan array kosong jika input bukan string (input tidak valid)',
        () => {
            const inputSalah = undefined;

            const hasil = parseDaftarBaris(inputSalah);

            expect(hasil).toEqual([]);
        }
    );
});