// console.log(document.title)
// document.title = "Ini adalah judul"
// console.log(document.title)

const body = document.body
body.append("Hello World")
console.log(document.body)

// const h1 = document.createElement('h1') // <h1></h1>
// h1.textContent = 'Ini h1 browww' // <h1>Ini h1 broww</h1>

// const namaSaya = document.createElement('p')
// namaSaya.innerHTML = "Naldi"

// const namaKamu = document.createElement('b')
// namaKamu.innerText = "Jean"

// body.append(h1)
// body.append(namaSaya)
// body.append(namaKamu)

// // Cara yang panjang dan tidak umum
// const titleElement = document.querySelector('head title'); 
// // atau document.head.querySelector('title');

// titleElement.textContent = "Judul Baru";

// Perbedaan
const h1 = document.createElement('h1') // <h1></h1>
h1.textContent = '<marquee>Ini h1 browww</marquee>' // <h1>Ini h1 broww</h1>

const namaSaya = document.createElement('p')
namaSaya.innerHTML = "<marquee>Ini h1 browww</marquee>"

const namaKamu = document.createElement('b')
namaKamu.innerText = "<marquee>Ini h1 browww</marquee>"

body.append(h1)
body.append(namaSaya)
body.append(namaKamu)