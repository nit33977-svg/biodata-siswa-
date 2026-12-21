
// ===================================
// JAVASCRIPT BIODATA SISWA
// ===================================

document.addEventListener("DOMContentLoaded", function () {

    // Mengambil elemen form
    const form = document.querySelector("form");

    // Jika form tidak ditemukan
    if (!form) {
        console.error("Form biodata tidak ditemukan!");
        return;
    }

    // Membuat tempat untuk menampilkan hasil
    const hasil = document.createElement("div");
    hasil.id = "hasilBiodata";
    hasil.style.marginTop = "20px";
    hasil.style.padding = "20px";
    hasil.style.borderRadius = "10px";
    hasil.style.backgroundColor = "#f1f5f9";
    hasil.style.display = "none";

    form.insertAdjacentElement("afterend", hasil);

    // Proses ketika tombol simpan ditekan
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        // Mengambil semua input
        const input = form.querySelectorAll(
            'input:not([type="submit"]):not([type="button"])'
        );

        const nama = input[0]?.value.trim() || "";
        const nis = input[1]?.value.trim() || "";
        const tempatTanggalLahir = input[2]?.value.trim() || "";
        const agama = input[3]?.value.trim() || "";
        const kelas = input[4]?.value.trim() || "";
        const jurusan = input[5]?.value.trim() || "";
        const noHp = input[6]?.value.trim() || "";

        const jenisKelamin =
            form.querySelector("select")?.value || "";

        const alamat =
            form.querySelector("textarea")?.value.trim() || "";

        // Memeriksa data kosong
        if (
            !nama || !nis || !tempatTanggalLahir ||
            !agama || !kelas || !jurusan ||
            !noHp || !jenisKelamin || !alamat
        ) {
            alert("Harap isi semua data biodata terlebih dahulu!");
            return;
        }

        // Menampilkan hasil biodata
        hasil.innerHTML = "";

        const judul = document.createElement("h2");
        judul.textContent = "Biodata Siswa Berhasil Disimpan";

        const data = [
            ["Nama Lengkap", nama],
            ["NIS", nis],
            ["Tempat, Tanggal Lahir", tempatTanggalLahir],
            ["Jenis Kelamin", jenisKelamin],
            ["Agama", agama],
            ["Kelas", kelas],
            ["Jurusan", jurusan],
            ["Alamat", alamat],
            ["No. HP", noHp]
        ];

        hasil.appendChild(judul);

        data.forEach(function (item) {
            const paragraf = document.createElement("p");
            const label = document.createElement("strong");

            label.textContent = item[0] + " : ";
            paragraf.appendChild(label);
            paragraf.appendChild(
                document.createTextNode(item[1])
            );

            hasil.appendChild(paragraf);
        });

        // Menampilkan hasil
        hasil.style.display = "block";

        alert("Biodata siswa berhasil disimpan!");

    });

});
