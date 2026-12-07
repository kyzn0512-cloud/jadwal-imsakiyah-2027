// JAM DIGITAL
function updateJam() {

const sekarang = new Date();

document.getElementById("jam").innerText =
    sekarang.toLocaleTimeString("id-ID", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
    });

document.getElementById("tanggal").innerText =
    sekarang.toLocaleDateString("id-ID", {
        timeZone: "Asia/Jakarta",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });

}


setInterval(updateJam, 1000);
updateJam();

// DATA JADWAL
const jadwal = document.getElementById("jadwal");

const tanggalMulai = new Date(2027, 1, 8);

// FORMAT WAKTU
function buatWaktu(menit) {

let jam = Math.floor(menit / 60);
let sisa = menit % 60;

return String(jam).padStart(2, "0") + ":" +
       String(sisa).padStart(2, "0");

}

// MENAMPILKAN JADWAL
function tampilkanJadwal() {

for (let i = 0; i < 30; i++) {

    let tanggal = new Date(tanggalMulai);

    tanggal.setDate(tanggalMulai.getDate() + i);

    let tanggalTeks = tanggal.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric"
    });

    // Data ilustrasi
    let imsak = buatWaktu(270 + (i % 4));
    let subuh = buatWaktu(280 + (i % 4));
    let zuhur = buatWaktu(725);
    let ashar = buatWaktu(915);
    let maghrib = buatWaktu(1090 + (i % 3));
    let isya = buatWaktu(1160);

    let baris = `
        <tr>
            <td>${i + 1}</td>
            <td>${tanggalTeks}</td>
            <td>${imsak}</td>
            <td>${subuh}</td>
            <td>${zuhur}</td>
            <td>${ashar}</td>
            <td><strong>${maghrib}</strong></td>
            <td>${isya}</td>
        </tr>
    `;

    jadwal.innerHTML += baris;

}

}

tampilkanJadwal();

// FITUR PENCARIAN
document.getElementById("cari").addEventListener("input", function() {

let input = this.value.toLowerCase();

let baris = jadwal.getElementsByTagName("tr");

for (let i = 0; i < baris.length; i++) {

    let teks = baris[i].innerText.toLowerCase();

    baris[i].style.display =
        teks.includes(input) ? "" : "none";

}

});