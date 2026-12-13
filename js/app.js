import { validasiFormResep, filterResep, parseDaftarBaris } from './utils.js';

const API_URL = '/recipes';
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

  daftarResep.forEach(function (resep) {
    const kartu = document.createElement('div');
    kartu.className = 'card';

    // Optimisasi 2: Lazy loading & dimensi eksplisit untuk mencegah CLS
    const gambarHtml = resep.imageUrl
      ? '<img src="' +
      resep.imageUrl +
      '" alt="' +
      resep.title +
      '" loading="lazy" decoding="async" width="400" height="250">'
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

  const response = await fetch(url);
  const daftarResep = await response.json();

  const resCount = await fetch(API_URL + '/count');
  const dataCount = await resCount.json();
  document.getElementById('info-jumlah').textContent =
    'Menampilkan ' + daftarResep.length + ' dari total ' + dataCount.total + ' resep.';

  wadah.innerHTML = '';

  daftarResep.forEach(function (resep) {
    const kartu = document.createElement('div');
    kartu.className = 'card';

    const gambarHtml = resep.imageUrl
      ? '<img src="' + resep.imageUrl + '" alt="' + resep.title + '">'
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

  const daftarBahan = resep.ingredients
    .split('\n')
    .map(function (item) {
      return '<li>' + item + '</li>';
    })
    .join('');

  const daftarLangkah = resep.steps
    .split('\n')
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
