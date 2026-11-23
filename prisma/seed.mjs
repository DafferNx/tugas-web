import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const initialRecipes = [
  {
    title: 'Nasi Goreng Spesial Nusantara',
    author: 'Siti Rahma',
    category: 'Makanan Utama',
    description:
      'Nasi goreng gurih dengan bumbu rempah pilihan, suwiran ayam, dan telur mata sapi khas Nusantara.',
    ingredients: [
      '2 piring nasi putih dingin',
      '2 siung bawang putih, cincang halus',
      '3 siung bawang merah, iris tipis',
      '2 buah cabai merah besar, iris serong',
      '1 butir telur ayam',
      '100 gram dada ayam suwir',
      '2 sendok makan kecap manis',
      '1 sendok teh garam & 1/2 sendok teh kaldu bubuk',
    ].join('\n'),
    steps: [
      'Panaskan minyak goreng di atas wajan dengan api sedang.',
      'Tumis bawang merah, bawang putih, dan cabai merah hingga harum dan matang.',
      'Sisihkan bumbu ke pinggir wajan, masukkan telur dan buat orak-arik hingga matang.',
      'Masukkan nasi putih dan suwiran ayam, aduk rata bersama bumbu.',
      'Tambahkan kecap manis, garam, dan kaldu bubuk. Aduk hingga warna merata dan beraroma sedap.',
      'Koreksi rasa, angkat, dan sajikan hangat dengan telur mata sapi serta acar.',
    ].join('\n'),
    prepTime: 10,
    cookTime: 15,
    servings: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
  },
  {
    title: 'Ayam Krispi Saus Pedas Manis',
    author: 'Budi Santoso',
    category: 'Makanan Utama',
    description:
      'Ayam goreng tepung yang renyah di luar, juicy di dalam, disiram saus pedas manis spesial.',
    ingredients: [
      '350 gram fillet paha ayam, potong dadu',
      '150 gram tepung bumbu serbaguna',
      '3 siung bawang putih cincang',
      '3 sendok makan saus sambal',
      '2 sendok makan saus tomat',
      '1 sendok makan madu atau gula pasir',
      '1 batang daun bawang, iris halus',
    ].join('\n'),
    steps: [
      'Balurkan potongan ayam ke adonan tepung basah lalu ke tepung kering hingga keriting.',
      'Goreng ayam dalam minyak panas hingga berwarna kuning keemasan dan renyah, tiriskan.',
      'Tumis bawang putih hingga harum, masukkan saus sambal, saus tomat, madu, dan sedikit air.',
      'Masak saus hingga mengental, lalu masukkan ayam krispi dan aduk cepat hingga terbalut rata.',
      'Taburi irisan daun bawang dan sajikan segera.',
    ].join('\n'),
    prepTime: 15,
    cookTime: 20,
    servings: 3,
    imageUrl:
      'https://images.unsplash.com/photo-1562967914-608f82629710?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
  },
  {
    title: 'Soto Ayam Lamongan Kuah Koya',
    author: 'Chef Hendra',
    category: 'Makanan Utama',
    description:
      'Soto ayam berkuah kuning segar dengan taburan bubuk koya kerupuk udang yang gurih.',
    ingredients: [
      '500 gram ayam kampung',
      '1,5 liter air kaldu',
      '6 siung bawang merah & 4 siung bawang putih',
      '3 cm kunyit bakar & 2 cm jahe',
      '2 batang serai & 3 lembar daun jeruk',
      'Soun, kol iris, telur rebus, dan bubuk koya',
    ].join('\n'),
    steps: [
      'Rebus ayam hingga empuk untuk membuat kaldu, angkat ayam lalu goreng sebentar dan suwir-suwir.',
      'Haluskan bawang merah, bawang putih, kunyit, dan jahe, lalu tumis bersama serai dan daun jeruk.',
      'Masukkan bumbu tumis ke dalam kuah kaldu ayam, bumbui dengan garam, gula, dan merica.',
      'Tata soun, kol, dan suwiran ayam di mangkuk, siram kuah panas, lalu taburi koya dan bawang goreng.',
    ].join('\n'),
    prepTime: 20,
    cookTime: 35,
    servings: 4,
    imageUrl:
      'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
  },
  {
    title: 'Klepon Gula Merah Lumer',
    author: 'Dewi Lestari',
    category: 'Makanan Penutup',
    description:
      'Jajanan tradisional bola tepung ketan pandan berisi gula merah cair dengan baluran kelapa parut.',
    ingredients: [
      '200 gram tepung ketan putih',
      '175 ml air hangat + pasta pandan',
      '100 gram gula merah, sisir halus',
      '150 gram kelapa parut kukus + 1/4 sdt garam',
    ].join('\n'),
    steps: [
      'Campurkan tepung ketan dengan air pandan hangat sedikit demi sedikit hingga kalis dan bisa dipulung.',
      'Ambil sedikit adonan, pipihkan, isi dengan gula merah sisir, lalu bulatkan rapat.',
      'Rebus bola klepon dalam air mendidih hingga mengapung tanda sudah matang.',
      'Angkat, tiriskan, lalu gulingkan di atas kelapa parut kukus hingga rata.',
    ].join('\n'),
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    imageUrl:
      'https://images.unsplash.com/photo-1551024709-8f23befc6f87?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
  },
  {
    title: 'Es Teh Manis Melati Lemon',
    author: 'Rangga Kuliner',
    category: 'Minuman',
    description:
      'Perpaduan teh melati wangi dengan perasan jeruk lemon segar dan madu alami.',
    ingredients: [
      '2 kantong teh melati pilihan',
      '300 ml air panas',
      '2 sendok makan madu atau gula cair',
      '1/2 buah jeruk lemon, ambil airnya',
      'Es batu secukupnya',
    ].join('\n'),
    steps: [
      'Seduh teh melati dengan air panas selama 3-4 menit hingga pekat dan harum.',
      'Tambahkan madu atau gula cair, aduk hingga larut dan biarkan hangat.',
      'Tuang air perasan lemon, masukkan es batu ke gelas saji, dan hias dengan irisan lemon.',
    ].join('\n'),
    prepTime: 5,
    cookTime: 5,
    servings: 2,
    imageUrl:
      'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
  },
  {
    title: 'Pisang Goreng Crispy Keju Cokelat',
    author: 'Ahmad Fadhil',
    category: 'Camilan',
    description:
      'Pisang kepok manis berbalut tepung krispi dengan taburan keju parut dan susu kental manis cokelat.',
    ingredients: [
      '5 buah pisang kepok matang, belah kipas',
      '100 gram tepung terigu & 2 sdm tepung beras',
      '150 ml air dingin & sedikit garam',
      '100 gram tepung panir / roti',
      'Keju cheddar parut dan meses cokelat secukupnya',
    ].join('\n'),
    steps: [
      'Campur tepung terigu, tepung beras, garam, dan air dingin hingga menjadi adonan pencelup.',
      'Celupkan pisang ke adonan basah lalu gulingkan ke tepung panir hingga tertutup rata.',
      'Goreng dalam minyak panas sedang hingga kuning kecokelatan dan renyah.',
      'Angkat, tiriskan, lalu beri topping susu kental manis, keju parut, dan cokelat.',
    ].join('\n'),
    prepTime: 10,
    cookTime: 12,
    servings: 3,
    imageUrl:
      'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
  },
];

async function main() {
  const existing = await prisma.recipe.count();
  if (existing > 0) {
    console.log(`Database sudah memiliki ${existing} resep. Melewati seeding awal.`);
    return;
  }

  for (const recipe of initialRecipes) {
    await prisma.recipe.create({ data: recipe });
  }
  console.log(`Berhasil menambahkan ${initialRecipes.length} resep awal ke PostgreSQL!`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
