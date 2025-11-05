document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formPemesanan");
  const listPesanan = document.getElementById("listPesanan");
  const tambahBtn = document.getElementById("tambahPesananBtn");
  const hasilDiv = document.getElementById("hasilPemesanan");
  const output = document.getElementById("outputPemesanan");

  function buatInputBuku() {
    const div = document.createElement("div");
    div.classList.add("pesanan-item");
    div.innerHTML = `
      <label>Judul Buku:</label>
      <input type="text" class="judul" required>
      <label>Jumlah:</label>
      <input type="number" class="jumlah" min="1" value="1" required>
      <button type="button" class="hapusBtn">Hapus</button>
    `;
    div.querySelector(".hapusBtn").addEventListener("click", () => div.remove());
    listPesanan.appendChild(div);
  }

  tambahBtn.addEventListener("click", buatInputBuku);
  buatInputBuku(); // Tambah satu default

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nama = document.getElementById("nama").value;
    const email = document.getElementById("email").value;
    const alamat = document.getElementById("alamat").value;
    const metode = document.getElementById("metodePembayaran").value;

    const pesanan = [];
    document.querySelectorAll(".pesanan-item").forEach(item => {
      pesanan.push({
        judul: item.querySelector(".judul").value,
        jumlah: item.querySelector(".jumlah").value
      });
    });

    let totalBuku = 0;
    let hasilHTML = `
      <p><strong>Nama:</strong> ${nama}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Alamat:</strong> ${alamat}</p>
      <p><strong>Metode Pembayaran:</strong> ${metode}</p>
      <h4>Daftar Buku Dipesan:</h4>
      <ul>
    `;

    pesanan.forEach(p => {
      hasilHTML += `<li>${p.judul} (x${p.jumlah})</li>`;
      totalBuku += parseInt(p.jumlah);
    });

    hasilHTML += `</ul><p><strong>Total Buku:</strong> ${totalBuku}</p>`;

    output.innerHTML = hasilHTML;
    hasilDiv.classList.remove("hidden");
  });
});
