let dataSiswa =
JSON.parse(
localStorage.getItem("DATA_SISWA")
) || [];

let indexEdit = -1;

function simpanKeStorage() {

    localStorage.setItem(
        "DATA_SISWA",
        JSON.stringify(dataSiswa)
    );

}

function hitungNilai(tugas, uts, uas) {

    return (tugas + uts + uas) / 3;

}

function grade(nilai) {

    if (nilai >= 90) return "A";
    if (nilai >= 80) return "B";
    if (nilai >= 70) return "C";
    return "D";

}

function status(nilai) {

    return nilai >= 75
    ? "Lulus"
    : "Tidak Lulus";

}

function simpan() {

    const nama =
    document.getElementById("nama").value;

    const tugas =
    Number(document.getElementById("tugas").value);

    const uts =
    Number(document.getElementById("uts").value);

    const uas =
    Number(document.getElementById("uas").value);

    if(
        nama === "" ||
        tugas === 0 ||
        uts === 0 ||
        uas === 0
    ){
        alert("Lengkapi data!");
        return;
    }

    dataSiswa.push({
        nama,
        tugas,
        uts,
        uas
    });

    simpanKeStorage();

    tampilkan();

    bersihkan();
}

function tampilkan() {

    let html = "";

    let totalKelas = 0;

    dataSiswa.forEach((item,index)=>{

        const nilaiAkhir =
        hitungNilai(
            item.tugas,
            item.uts,
            item.uas
        );

        totalKelas += nilaiAkhir;

        html += `
        <div class="card">

        <h2>${index + 1}. ${item.nama}</h2>

        <p>Nilai Tugas : ${item.tugas}</p>

        <p>Nilai UTS : ${item.uts}</p>

        <p>Nilai UAS : ${item.uas}</p>

        <p>
        Nilai Akhir :
        ${nilaiAkhir.toFixed(2)}
        </p>

        <p>
        Grade :
        ${grade(nilaiAkhir)}
        </p>

        <p>
        Status :
        <span class="${
            status(nilaiAkhir) === "Lulus"
            ? "lulus"
            : "tidak-lulus"
        }">
        ${status(nilaiAkhir)}
        </span>
        </p>

        <div class="aksi">

        <button
        class="edit"
        onclick="edit(${index})">
        Edit
        </button>

        <button
        class="hapus"
        onclick="hapus(${index})">
        Hapus
        </button>

        </div>

        </div>
        `;
    });

    let rataRata = 0;

    if(dataSiswa.length > 0){

        rataRata =
        totalKelas /
        dataSiswa.length;

    }

    html += `
    <div class="total-box">

    <div>
    Rata-rata Kelas :
    ${rataRata.toFixed(2)}
    </div>
    `;

    if(dataSiswa.length > 0){

        html += `
        <div class="status-kelas">

        Status Kelas :

        <span class="${
            rataRata >= 75
            ? "lulus"
            : "tidak-lulus"
        }">

        ${
            rataRata >= 75
            ? "Lulus"
            : "Tidak Lulus"
        }

        </span>

        </div>
        `;
    }

    html += `
    </div>
    `;

    document.getElementById("hasil")
    .innerHTML = html;
}

function edit(index){

    document.getElementById("nama").value =
    dataSiswa[index].nama;

    document.getElementById("tugas").value =
    dataSiswa[index].tugas;

    document.getElementById("uts").value =
    dataSiswa[index].uts;

    document.getElementById("uas").value =
    dataSiswa[index].uas;

    indexEdit = index;

    document.getElementById(
        "tombolTambah"
    ).disabled = true;

    document.getElementById(
        "tombolUpdate"
    ).disabled = false;
}

function ubah(){

    dataSiswa[indexEdit] = {

        nama:
        document.getElementById("nama").value,

        tugas:
        Number(
        document.getElementById("tugas").value
        ),

        uts:
        Number(
        document.getElementById("uts").value
        ),

        uas:
        Number(
        document.getElementById("uas").value
        )

    };

    simpanKeStorage();

    tampilkan();

    bersihkan();
}

function hapus(index){

    dataSiswa.splice(index,1);

    simpanKeStorage();

    tampilkan();
}

function bersihkan(){

    document.getElementById("nama").value = "";
    document.getElementById("tugas").value = "";
    document.getElementById("uts").value = "";
    document.getElementById("uas").value = "";

    indexEdit = -1;

    document.getElementById(
        "tombolTambah"
    ).disabled = false;

    document.getElementById(
        "tombolUpdate"
    ).disabled = true;
}

tampilkan();
