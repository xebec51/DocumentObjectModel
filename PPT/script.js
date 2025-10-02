// --- 1. getElementById ---
// Metode ini paling cepat untuk mencari elemen berdasarkan ID.
// Penting: ID di HTML harus unik.
// Hasilnya: satu objek elemen, atau 'null' jika tidak ditemukan.

// console.log('--- getElementById ---');
// const judul = document.getElementById('judul-utama');

// console.log(judul);

// --- 2. getElementsByTagName ---
// Memilih SEMUA elemen berdasarkan nama tag-nya.
// Hasilnya: HTMLCollection, yaitu sebuah koleksi elemen yang 'live' (mirip array).

console.log('\n--- getElementsByTagName ---');
const semuaParagraf = document.getElementsByTagName('p');

console.log(semuaParagraf);
console.log('Paragraf pertama:', semuaParagraf[0]);
console.log('Total paragraf:', semuaParagraf.length);

// --- 3. getElementsByClassName ---
// Memilih SEMUA elemen berdasarkan nama class-nya.
// Hasilnya: juga sebuah HTMLCollection.

console.log('\n--- getElementsByClassName ---');
const itemPenting = document.getElementsByClassName('item-penting');

console.log(itemPenting);

// --- 4. querySelector ---
// Metode modern yang sangat fleksibel, menggunakan CSS selector.
// Penting: HANYA mengembalikan elemen PERTAMA yang ditemukan.
// Hasilnya: satu objek elemen, atau 'null'.

console.log('\n--- querySelector ---');
// Memilih berdasarkan ID
const judulQuery = document.querySelector('#judul-utama');
console.log('Pilih via ID:', judulQuery);

// Memilih berdasarkan Class (hanya dapat yang pertama)
const itemPentingPertama = document.querySelector('.item-penting');
console.log('Pilih via Class (dapat pertama):', itemPentingPertama);

// Memilih dengan selector yang lebih kompleks
const linkDiDalamDiv = document.querySelector('#konten a');
console.log('Pilih link di dalam div#konten:', linkDiDalamDiv);

// --- 5. querySelectorAll ---
// Sama seperti querySelector, tapi mengembalikan SEMUA elemen yang cocok.
// Hasilnya: NodeList, yaitu koleksi node yang statis (mirip array).

console.log('\n--- querySelectorAll ---');
const semuaItemPenting = document.querySelectorAll('.item-penting');
console.log(semuaItemPenting);

// Keuntungan NodeList: kita bisa langsung pakai forEach.
semuaItemPenting.forEach(function(item, index) {
    console.log('Item ke-' + index + ':', item);
});

// --- MANIPULASI ELEMEN ---

// 1. Mengubah Konten
console.log('--- Mengubah Konten ---');
const judul = document.querySelector('#judul-utama');

// Menggunakan .textContent -> Semua dianggap teks biasa (lebih aman)
// judul.textContent = '<em>Judul Baru via textContent</em>'; // Tag <em> akan ditampilkan sebagai teks

// Menggunakan .innerHTML -> Bisa mem-parsing tag HTML (lebih powerful)
judul.innerHTML = '<em>Judul Baru via innerHTML</em>'; // Tag <em> akan membuat teks menjadi miring

// 2. Mengubah Style
console.log('\n--- Mengubah Style ---');

// Cara langsung via .style (kurang direkomendasikan untuk banyak style)
judul.style.backgroundColor = 'yellow';
judul.style.textAlign = 'center';

// Cara yang lebih baik dan bersih adalah via .classList
// Mari kita buat class 'highlight' dulu di HTML
/* Tambahkan ini di dalam <head> di index.html:
<style>
    .highlight {
        background-color: lightblue;
        border: 2px solid blue;
    }
</style>
*/
const paragrafPertama = document.querySelector('.paragraf');
paragrafPertama.classList.add('highlight');
// paragrafPertama.classList.remove('highlight'); // untuk menghapus
// paragrafPertama.classList.toggle('highlight'); // untuk toggle (tambah jika tidak ada, hapus jika ada)

// 3. Mengubah Atribut
console.log('\n--- Mengubah Atribut ---');
const link = document.querySelector('#konten a');
console.log('Href lama:', link.getAttribute('href')); // Mengambil nilai atribut

link.setAttribute('href', 'https://www.bing.com');
link.textContent = 'Link ke Bing';
console.log('Href baru:', link.getAttribute('href'));

// 4. Menambah Elemen Baru
console.log('\n--- Menambah Elemen Baru ---');

// a. Buat elemennya dulu di memori (belum tampil di halaman)
const liBaru = document.createElement('li');

// b. Isi kontennya
liBaru.textContent = 'Materi Baru: Menambah Elemen';

// c. Cari calon parent/induknya
const parentUL = document.querySelector('#konten ul');

// d. 'Adopsi' elemen baru sebagai anak terakhir dari parent
parentUL.appendChild(liBaru);

// 5. Menghapus Elemen
console.log('\n--- Menghapus Elemen ---');
const paragrafKedua = document.getElementsByTagName('p')[1]; // Paragraf kedua punya indeks 1
// paragrafKedua.remove(); // Jalankan baris ini dan lihat paragrafnya hilang


// --- EVENT HANDLING ---
// (Anda menambahkan kode berikut di bawah div#konten)
/*
<div style="margin-top: 20px; text-align: center;">
    <button id="tombol-aksi" style="padding: 10px 20px; font-size: 16px;">Klik Saya!</button>
</div>
*/

console.log('\n--- Event Handling ---');

const tombol = document.getElementById('tombol-aksi');

// Cara Lama: Event Property (.onclick)
console.log('--- Cara Lama: .onclick ---');

// Handler pertama
tombol.onclick = function() {
    console.log('Handler 1: Tombol diklik!');
};

// Handler kedua (INI AKAN MENIMPA HANDLER PERTAMA)
tombol.onclick = function() {
    alert('Handler 2: Tombol diklik! Handler pertama tidak akan pernah berjalan.');
};

// Cara Modern dan Terbaik: addEventListener()
console.log('\n--- Cara Modern: addEventListener ---');

// Handler pertama
tombol.addEventListener('click', function() {
    console.log('Handler 1 dari addEventListener berjalan!');
    // Kita juga bisa manipulasi DOM di sini
    document.body.style.backgroundColor = 'lightgreen';
});

// Handler kedua (TIDAK AKAN MENIMPA, tapi akan berjalan SETELAH handler pertama)
tombol.addEventListener('click', function() {
    console.log('Handler 2 dari addEventListener juga berjalan!');
});

// Handler ketiga dengan event object
tombol.addEventListener('click', function(event) {
    console.log('Event terjadi pada:', event.target);
});