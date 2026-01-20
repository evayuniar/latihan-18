function proses () {
  const JUMLAH_SISWA= 100;
  
  let total = 0
  let lulus = 0
  let tidaklulus = 0
  let output = ''
  
  // LOOP UTAMA
  for (let i = 1; i <= JUMLAH_SISWA; i++) {
    let nilai = Number(prompt('masukan nilai siswa ke-'));
    
    //validasi sederhana: jika user menekan cancel atau input kosong, anggap 0
    if (isNaN(nilai)) {
      nilai = 0;
    }
    total += nilai
    
    if (nilai >= 75) {
      output += 'siswa ke-' + i + ':' + nilai + '(LULUS)<br>'
      lulus++
    } else {
      output += 'siswa ke-' + i +':' + nilai +'(TIDAKLULUS)<br>'
      tidaklulus++
    }
  }

let rata = total / JUMLAH_SISWA;

output += `
 <div class = "ringkasan">
 total nilai: ${total}<br>
 rata-rata : ${rata.toFixed(2)}<br>
 jumlah lulus: ${lulus}<br>
 jumlah tidak lulus: ${tidaklulus}
 </div>
 `;

document.getElementById("hasil").innerHTML=output;
}