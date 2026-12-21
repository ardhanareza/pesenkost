// Ganti dengan nomor WhatsApp pemilik kost (format internasional, tanpa + atau 0 di depan).
const NOMOR_WA = "6281234567890";

// Data kamar. Isi `foto` dengan path gambar asli, mis. "images/a1.jpg".
// ponytail: data statis di sini; pindah ke JSON/API kalau kamar sering berubah.
const KAMAR = [
  { id: "A1", nama: "Kamar A1 – Standar", harga: 850000, ukuran: "3 x 3 m", lantai: 1, tersedia: true,
    fasilitas: ["Kasur single", "Lemari", "Meja belajar", "Kamar mandi luar", "WiFi"], foto: "" },
  { id: "A2", nama: "Kamar A2 – Standar", harga: 900000, ukuran: "3 x 3,5 m", lantai: 1, tersedia: false,
    fasilitas: ["Kasur single", "Lemari", "Meja belajar", "Kamar mandi luar", "WiFi"], foto: "" },
  { id: "B1", nama: "Kamar B1 – Kamar Mandi Dalam", harga: 1200000, ukuran: "3 x 4 m", lantai: 2, tersedia: true,
    fasilitas: ["Kasur queen", "Lemari", "Meja belajar", "Kamar mandi dalam", "Kipas angin", "WiFi"], foto: "" },
  { id: "B2", nama: "Kamar B2 – Kamar Mandi Dalam", harga: 1250000, ukuran: "3,5 x 4 m", lantai: 2, tersedia: true,
    fasilitas: ["Kasur queen", "Lemari", "Meja belajar", "Kamar mandi dalam", "Kipas angin", "WiFi"], foto: "" },
  { id: "C1", nama: "Kamar C1 – AC", harga: 1600000, ukuran: "4 x 4 m", lantai: 2, tersedia: true,
    fasilitas: ["Kasur queen", "AC", "Lemari", "Meja kerja", "Kamar mandi dalam", "Water heater", "WiFi"], foto: "" },
  { id: "C2", nama: "Kamar C2 – Eksklusif", harga: 2100000, ukuran: "4 x 5 m", lantai: 3, tersedia: false,
    fasilitas: ["Kasur king", "AC", "TV", "Kulkas mini", "Kamar mandi dalam", "Water heater", "Balkon", "WiFi"], foto: "" },
];

const rupiah = n => new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);

// ponytail: gambar placeholder SVG sampai foto asli diisi.
const placeholder = k => "data:image/svg+xml," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#ccfbf1"/>` +
  `<text x="200" y="160" font-family="sans-serif" font-size="40" text-anchor="middle" fill="#0f766e">${k.id}</text></svg>`);

const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// --- Tab ---
function bukaTab(id) {
  for (const panel of document.querySelectorAll("[role=tabpanel]")) panel.hidden = panel.id !== id;
  for (const tab of document.querySelectorAll("[role=tab]")) tab.setAttribute("aria-selected", tab.getAttribute("aria-controls") === id);
  if (location.hash !== "#" + id) history.replaceState(null, "", "#" + id);
}
document.querySelectorAll("[role=tab]").forEach(t => t.onclick = () => bukaTab(t.getAttribute("aria-controls")));
bukaTab(location.hash === "#pesan" ? "pesan" : "katalog");

// --- Katalog ---
document.getElementById("daftar-kamar").innerHTML = KAMAR.map(k => `
  <article class="card">
    <img src="${esc(k.foto || placeholder(k))}" alt="Foto ${esc(k.nama)}" loading="lazy">
    <div class="card-body">
      <h2>${esc(k.nama)}</h2>
      <p class="harga">${rupiah(k.harga)} / bulan</p>
      <p class="meta">Ukuran ${esc(k.ukuran)} · Lantai ${k.lantai}</p>
      <ul class="fasilitas">${k.fasilitas.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
      <span class="status ${k.tersedia ? "tersedia" : "penuh"}">${k.tersedia ? "Tersedia" : "Penuh"}</span>
      <button data-id="${k.id}" ${k.tersedia ? "" : "disabled"}>${k.tersedia ? "Pesan kamar ini" : "Tidak tersedia"}</button>
    </div>
  </article>`).join("");

// --- Pemesanan ---
const form = document.getElementById("form-pesan");
form.kamar.innerHTML = KAMAR.filter(k => k.tersedia)
  .map(k => `<option value="${k.id}">${esc(k.nama)} – ${rupiah(k.harga)}/bln</option>`).join("");
form.mulai.min = new Date().toISOString().slice(0, 10);

document.getElementById("daftar-kamar").addEventListener("click", e => {
  const id = e.target.dataset?.id;
  if (!id) return;
  form.kamar.value = id;
  hitungTotal();
  bukaTab("pesan");
  form.nama.focus();
});

function hitungTotal() {
  const k = KAMAR.find(k => k.id === form.kamar.value);
  const durasi = Math.max(1, parseInt(form.durasi.value, 10) || 1);
  document.getElementById("total").textContent = k ? `${rupiah(k.harga * durasi)} (${durasi} bulan)` : "-";
}
form.addEventListener("input", hitungTotal);
hitungTotal();

form.addEventListener("submit", e => {
  e.preventDefault();
  const k = KAMAR.find(k => k.id === form.kamar.value);
  const durasi = parseInt(form.durasi.value, 10);
  const pesan = [
    "Halo, saya ingin memesan kamar kost:",
    `Kamar: ${k.nama}`,
    `Nama: ${form.nama.value.trim()}`,
    `No. HP: ${form.hp.value.trim()}`,
    `Mulai: ${form.mulai.value}`,
    `Lama sewa: ${durasi} bulan`,
    `Total: ${rupiah(k.harga * durasi)}`,
    form.catatan.value.trim() && `Catatan: ${form.catatan.value.trim()}`,
  ].filter(Boolean).join("\n");
  window.open(`https://wa.me/${NOMOR_WA}?text=${encodeURIComponent(pesan)}`, "_blank", "noopener");
});
