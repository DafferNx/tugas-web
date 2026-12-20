import { validasiFormResep, filterResep, parseDaftarBaris } from './utils.js';

const IS_LOCAL =
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1';
const API_BASE_URL = IS_LOCAL
  ? ''
  : 'https://tugas-web-103022400112.onrender.com';

const API_URL = API_BASE_URL + '/recipes';
const AI_API_URL = API_BASE_URL + '/ai/generate-recipe';
const AI_ACCESS_TOKEN = 'dapurkita-dev-token';
let semuaResepCache = [];

function debounce(fn, delay = 300) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn.apply(this, args), delay);
  };
}

function renderDaftarResep(daftarResep, totalSemua) {
  const wadah = document.getElementById('daftar-resep');
  if (!wadah) return;

  document.getElementById('info-jumlah').textContent =
    'Menampilkan ' + daftarResep.length + ' dari total ' + totalSemua + ' resep.';

  wadah.innerHTML = '';

  daftarResep.forEach(function (resep, index) {
    const kartu = document.createElement('div');
    kartu.className = 'card';

    const lazyAttr = index > 0 ? ' loading="lazy"' : '';
    const gambarHtml = resep.imageUrl
      ? '<img src="' +
      resep.imageUrl +
      '" alt="' +
      resep.title +
      '"' +
      lazyAttr +
      ' decoding="async" width="400" height="250">'
      : '';

    kartu.innerHTML =
      '<article>' +
      gambarHtml +
      '<h3>' + resep.title + '</h3>' +
      '<p>Oleh: ' + resep.author + ' | Kategori: ' + resep.category + '</p>' +
      '<p>' + resep.description + '</p>' +
      '<p><a href="detail.html?id=' + resep.id + '">Lihat Detail Resep</a></p>' +
      '</article>';

    wadah.appendChild(kartu);
  });
}

function terapkanFilterBeranda() {
  const kategori = document.getElementById('filter-kategori')?.value || '';
  const kataKunci = document.getElementById('cari-resep')?.value || '';
  const hasil = filterResep(semuaResepCache, kataKunci, kategori);
  renderDaftarResep(hasil, semuaResepCache.length);
}

async function muatBeranda() {
  const wadah = document.getElementById('daftar-resep');
  if (!wadah) return;

  const responseAPI = await fetch(API_URL);
  semuaResepCache = await responseAPI.json();
  terapkanFilterBeranda();
}

async function muatMenuSaya() {
  const wadah = document.getElementById('daftar-resep-saya');
  if (!wadah) return;

  const response = await fetch(API_URL);
  const daftarResep = await response.json();

  wadah.innerHTML = '';

  daftarResep.forEach(function (resep) {
    const kartu = document.createElement('div');
    kartu.className = 'card';
    kartu.innerHTML =
      '<article>' +
      '<h3>' + resep.title + '</h3>' +
      '<p>Oleh: ' + resep.author + ' | Kategori: ' + resep.category + '</p>' +
      '<p>' +
      '<a href="detail.html?id=' + resep.id + '">Lihat Resep</a> ' +
      '<button type="button" class="btn-kecil" onclick="editResep(' + resep.id + ')">Edit</button> ' +
      '<button type="button" class="btn-kecil" onclick="hapusResep(' + resep.id + ')">Hapus</button>' +
      '</p>' +
      '</article>';

    wadah.appendChild(kartu);
  });
}

function tampilkanPesan(teks) {
  const pesan = document.getElementById('pesan-menu');
  if (!pesan) return;
  pesan.textContent = teks;
  pesan.style.display = 'block';
}

async function editResep(id) {
  const response = await fetch(API_URL + '/' + id);
  const resep = await response.json();

  document.getElementById('id-resep').value = resep.id;
  document.getElementById('nama-resep').value = resep.title;
  document.getElementById('pembuat-resep').value = resep.author;
  document.getElementById('kategori-menu').value = resep.category;
  document.getElementById('deskripsi-resep').value = resep.description;
  document.getElementById('bahan-resep').value = resep.ingredients;
  document.getElementById('langkah-resep').value = resep.steps;

  document.getElementById('judul-form').textContent = 'Edit Resep';
  document.getElementById('tombol-simpan').textContent = 'Simpan Perubahan';
}

async function hapusResep(id) {
  await fetch(API_URL + '/' + id, {
    method: 'DELETE',
  });
  tampilkanPesan('Resep berhasil dihapus.');
  muatMenuSaya();
}

async function muatDetail() {
  const wadah = document.getElementById('isi-detail');
  if (!wadah) return;

  const params = new URLSearchParams(window.location.search);
  const id = params.get('id') || 1;

  const response = await fetch(API_URL + '/' + id);
  const resep = await response.json();

  const daftarBahan = parseDaftarBaris(resep.ingredients)
    .map(function (item) {
      return '<li>' + item + '</li>';
    })
    .join('');

  const daftarLangkah = parseDaftarBaris(resep.steps)
    .map(function (item) {
      return '<li>' + item + '</li>';
    })
    .join('');

  const gambarHtml = resep.imageUrl
    ? '<img src="' + resep.imageUrl + '" alt="' + resep.title + '">'
    : '';

  wadah.innerHTML =
    '<article>' +
    '<h2>' + resep.title + '</h2>' +
    '<p>Oleh: ' + resep.author + ' | Kategori: ' + resep.category + '</p>' +
    gambarHtml +
    '<section>' +
    '<h3>Deskripsi</h3>' +
    '<p>' + resep.description + '</p>' +
    '</section>' +
    '<section>' +
    '<h3>Daftar Bahan-Bahan</h3>' +
    '<ul class="bahan-list">' + daftarBahan + '</ul>' +
    '</section>' +
    '<section>' +
    '<h3>Langkah-Langkah Pengerjaan</h3>' +
    '<ol class="langkah-list">' + daftarLangkah + '</ol>' +
    '</section>' +
    '</article>';
}

document.addEventListener('DOMContentLoaded', function () {
  const filterKategori = document.getElementById('filter-kategori');
  const inputCari = document.getElementById('cari-resep');

  if (filterKategori) {
    muatBeranda();
    filterKategori.addEventListener('change', terapkanFilterBeranda);
  }

  if (inputCari) {
    const cariDebounced = debounce(terapkanFilterBeranda, 300);
    inputCari.addEventListener('input', cariDebounced);
  }

  const tombolAi = document.getElementById('tombol-ai');
  if (tombolAi) {
    tombolAi.addEventListener('click', async function () {
      const inputPrompt = document.getElementById('prompt-ai');
      const statusAi = document.getElementById('status-ai');
      const prompt = (inputPrompt?.value || '').trim();

      if (prompt.length < 3) {
        statusAi.textContent = 'Masukkan prompt resep minimal 3 karakter.';
        statusAi.style.color = '#b91c1c';
        return;
      }

      tombolAi.disabled = true;
      tombolAi.textContent = 'Memproses dengan AI...';
      statusAi.textContent = 'Sedang membuat draf resep...';
      statusAi.style.color = '#334155';

      try {
        const response = await fetch(AI_API_URL, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: 'Bearer ' + AI_ACCESS_TOKEN,
          },
          body: JSON.stringify({ text: prompt }),
        });

        const data = await response.json();

        if (!response.ok) {
          const pesanError = Array.isArray(data.message)
            ? data.message.join(', ')
            : data.message || 'Gagal menghasilkan draf resep dari AI.';
          statusAi.textContent = 'Error: ' + pesanError;
          statusAi.style.color = '#b91c1c';
          return;
        }

        document.getElementById('id-resep').value = '';
        document.getElementById('nama-resep').value = data.title || '';
        document.getElementById('kategori-menu').value =
          data.category || 'Makanan Utama';
        document.getElementById('deskripsi-resep').value =
          data.description || '';
        document.getElementById('bahan-resep').value = data.ingredients || '';
        document.getElementById('langkah-resep').value = data.steps || '';
        document.getElementById('judul-form').textContent = 'Tambah Resep Baru';
        document.getElementById('tombol-simpan').textContent =
          'Simpan dan Publikasikan Resep';

        statusAi.textContent =
          'Draf resep dari AI berhasil diisi ke form di bawah. Silakan periksa/edit terlebih dahulu lalu klik "Simpan dan Publikasikan Resep".';
        statusAi.style.color = '#15803d';
      } catch (err) {
        statusAi.textContent =
          'Gagal menghubungi server. Pastikan backend sedang berjalan.';
        statusAi.style.color = '#b91c1c';
      } finally {
        tombolAi.disabled = false;
        tombolAi.textContent = 'Buat Draf dengan AI';
      }
    });
  }

  const formResep = document.getElementById('form-resep');
  if (formResep) {
    muatMenuSaya();

    formResep.addEventListener('submit', async function (event) {
      event.preventDefault();

      const id = document.getElementById('id-resep').value;
      const dataResep = {
        title: document.getElementById('nama-resep').value,
        author: document.getElementById('pembuat-resep').value,
        category: document.getElementById('kategori-menu').value,
        description: document.getElementById('deskripsi-resep').value,
        ingredients: document.getElementById('bahan-resep').value,
        steps: document.getElementById('langkah-resep').value,
      };

      const hasilValidasi = validasiFormResep(dataResep);
      if (!hasilValidasi.valid) {
        tampilkanPesan(hasilValidasi.errors.join(' '));
        return;
      }

      if (id) {
        await fetch(API_URL + '/' + id, {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dataResep),
        });
        tampilkanPesan('Resep berhasil diperbarui.');
      } else {
        await fetch(API_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(dataResep),
        });
        tampilkanPesan('Resep baru berhasil disimpan.');
      }

      formResep.reset();
      document.getElementById('id-resep').value = '';
      document.getElementById('judul-form').textContent = 'Tambah Resep Baru';
      document.getElementById('tombol-simpan').textContent =
        'Simpan dan Publikasikan Resep';
      muatMenuSaya();
    });
  }

  if (document.getElementById('isi-detail')) {
    muatDetail();
  }
});

window.editResep = editResep;
window.hapusResep = hapusResep;
