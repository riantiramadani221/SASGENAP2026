let tabungan =
JSON.parse(
localStorage.getItem("TABUNGAN")
) || [];

function simpanData(){
    localStorage.setItem(
        "TABUNGAN",
        JSON.stringify(tabungan)
    );
}

function tambahSetoran(){

    const nama =
    document.getElementById("nama").value;

    const nominal =
    Number(document.getElementById("nominal").value);

    if(nama === "" || nominal <= 0){
        alert("Lengkapi data terlebih dahulu!");
        return;
    }

    tabungan.push({
        nama,
        nominal
    });

    simpanData();

    tampilkanRiwayat();

    document.getElementById("nama").value = "";
    document.getElementById("nominal").value = "";
}

function hapusTerakhir(){

    if(tabungan.length > 0){
        tabungan.pop();
        simpanData();
    }

    tampilkanRiwayat();
}

function resetTabungan(){

    tabungan = [];

    simpanData();

    tampilkanRiwayat();
}

function cetakSaldo(){

    let totalSaldo = 0;

    tabungan.forEach(item => {
        totalSaldo += item.nominal;
    });

    let bonus = 0;

    if(totalSaldo > 1000000){
        bonus = totalSaldo * 0.07;
    }

    const saldoAkhir =
    totalSaldo + bonus;

    alert(
        "Total Saldo : Rp " +
        totalSaldo.toLocaleString("id-ID") +
        "\nBonus 7% : Rp " +
        bonus.toLocaleString("id-ID") +
        "\nSaldo Akhir : Rp " +
        saldoAkhir.toLocaleString("id-ID")
    );
}

function tampilkanRiwayat(){

    let html = `
    <div class="riwayat-box">
        <h3>Riwayat Setoran</h3>
    `;

    if(tabungan.length === 0){

        html += `
        <p>Belum ada data setoran.</p>
        `;

    }else{

        tabungan.forEach((item,index)=>{

            html += `
            <div class="card">

                <h4>${index + 1}. ${item.nama}</h4>

                <p>
                Setoran :
                Rp ${item.nominal.toLocaleString("id-ID")}
                </p>

            </div>
            `;
        });
    }

    html += `</div>`;

    document.getElementById("hasil").innerHTML =
    html;
}

tampilkanRiwayat();