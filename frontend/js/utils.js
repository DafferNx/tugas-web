export function validasiFormResep(data) {
    const errors = [];

    if (!data || typeof data !== 'object') {
        return { valid: false, errors: ['Data resep tidak valid.'] };
    }

    const title = (data.title || '').trim();
    const author = (data.author || '').trim();
    const category = (data.category || '').trim();
    const description = (data.description || '').trim();
    const ingredients = (data.ingredients || '').trim();
    const steps = (data.steps || '').trim();

    if (title.length < 3) {
        errors.push('Nama resep minimal 3 karakter.');
    }
    if (!author) {
        errors.push('Nama pembuat resep wajib diisi.');
    }
    if (!category) {
        errors.push('Kategori wajib dipilih.');
    }
    if (!description) {
        errors.push('Deskripsi wajib diisi.');
    }
    if (!ingredients) {
        errors.push('Daftar bahan wajib diisi.');
    }
    if (!steps) {
        errors.push('Langkah pengerjaan wajib diisi.');
    }

    return {
        valid: errors.length === 0,
        errors,
    };
}

export function filterResep(daftarResep, kataKunci = '', kategori = '') {
    if (!Array.isArray(daftarResep)) {
        return [];
    }

    const keyword = String(kataKunci || '').trim().toLowerCase();
    const kat = String(kategori || '').trim().toLowerCase();

    return daftarResep.filter((resep) => {
        const cocokKategori =
            kat === '' || (resep.category || '').toLowerCase() === kat;

        const cocokKataKunci =
            keyword === '' ||
            (resep.title || '').toLowerCase().includes(keyword) ||
            (resep.description || '').toLowerCase().includes(keyword) ||
            (resep.author || '').toLowerCase().includes(keyword);

        return cocokKategori && cocokKataKunci;
    });
}

export function parseDaftarBaris(teks) {
    if (typeof teks !== 'string') {
        return [];
    }

    return teks
        .split('\n')
        .map((baris) => baris.trim())
        .filter((baris) => baris.length > 0);
}