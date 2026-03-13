function updateJam() {

    let sekarang = new Date();
    
    document.getElementById("tanggal").innerHTML = sekarang.toLocaleTimeString('id-ID') + " WIB";
}

setInterval(updateJam, 1000);

updateJam();
function tampil() {
    alert("INI CUMA BUTTON");
}

function show() {
    alert("Hai Perkenalkan Saya ");
}