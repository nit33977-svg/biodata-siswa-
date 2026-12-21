
// ========================================
// BIODATA SISWA JAVASCRIPT
// ========================================

document.addEventListener("DOMContentLoaded", function () {

    // Mengambil elemen formulir
    const formulir = document.querySelector("form");

    // Jika formulir tidak ditemukan
    if (!formulir) {
        console.error("Form biodata tidak ditemukan!");
        return;
    }

    // Membuat tempat untuk menampilkan hasil biodata
    let hasilBiodata = document.getElementById("hasilBiodata");

    if (!hasilBiodata) {
        hasilBiodata = document.createElement("div");
        hasilBiodata.id = "hasilBiodata";
        formulir.insertAdjacentElement("afterend", hasilBiodata);
    }

    // Proses ketika tombol simpan ditekan
    formulir.addEventListener("submit", function (event) {

        event.preventDefault();

        // Mengambil semua input
        const input = formulir.querySelectorAll(
            'input:not([type="submit"]):not([type="button"])'
        );

        // Mengambil data dari formulir
        const nama = input[0]?.value.trim() || "";
        const nis = input[1]?.value.trim() || "";
        const tempat = input[2]?.value.trim() || "";
        const tanggalLahir = input[3]?.value || "";
        const agama = input[4]?.value.trim() || "";
        const kelas = input[5]?.value.trim() || "";
        const jurusan = input[6]?.value.trim() || "";
        const noHp = input[7]?.value.trim() || "";

        // Mengambil jenis kelamin dan alamat
        const jenisKelamin = formulir.querySelector("select")?.value || "";
        const alamat = formulir.querySelector("textarea")?.value.trim() || "";

        // Memeriksa data kosong
        if (
            !nama ||
            !nis ||
            !tempat ||
            !tanggalLahir ||
            !agama ||
            !kelas ||
            !jurusan ||
            !noHp ||
            !jenisKelamin ||
            !alamat
        ) {
            alert("Harap isi semua data biodata terlebih dahulu!");
            return;
        }

        // Memeriksa nomor HP
        if (!/^[0-9]+$/.test(noHp)) {
            alert("Nomor HP harus berupa angka!");
            return;
        }

        // Mengubah format tanggal
        const tanggal = new Date(tanggalLahir);
        const formatTanggal = tanggal.toLocaleDateString("id-ID", {
            day: "2-digit",
            month: "long",
            year: "numeric"
        });

        // Menampilkan hasil biodata
        hasilBiodata.innerHTML = "";

        const judul = document.createElement("h2");
        judul.textContent = "HASIL BIODATA SISWA";

        hasilBiodata.appendChild(judul);

        // Data yang akan ditampilkan
        const dataBiodata = [
            ["Nama Lengkap", nama],
            ["NIS", nis],
            ["Tempat Lahir", tempat],
            ["Tanggal Lahir", formatTanggal],
            ["Jenis Kelamin", jenisKelamin],
            ["Agama", agama],
            ["Kelas", kelas],
            ["Jurusan", jurusan],
            ["Alamat", alamat],
            ["No. HP", noHp]
        ];

        // Menampilkan setiap data
        dataBiodata.forEach(function (data) {

            const paragraf = document.createElement("p");

            const label = document.createElement("strong");
            label.textContent = data[0] + " : ";

            const isi = document.createElement("span");
            isi.textContent = data[1];

            paragraf.appendChild(label);
            paragraf.appendChild(isi);

            hasilBiodata.appendChild(paragraf);

        });

        // Pesan berhasil
        alert("Biodata siswa berhasil disimpan!");

        // Mengarahkan tampilan ke hasil biodata
        hasilBiodata.scrollIntoView({
            behavior: "smooth"
        });

    });

});
