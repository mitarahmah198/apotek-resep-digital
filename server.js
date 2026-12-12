require('dotenv').config();
const express = require('express');
const multer = require('multer');
const path = require('path');
const os = require('os');
const { simpan, daftar, ambil, BUCKET } = require('./lib/storage');

const app = express();
require('./lib/auth')(app, {
  brand: 'Apotek Sehat Sentosa',
  warna: '#2f7d32',
  slogan: 'Setiap resep yang ditebus difoto dan diarsipkan supaya mudah ditelusuri.',
  loginBg: '',
  aksi: { '/unggah': 'Mengunggah berkas' }
});

// Validasi tipe berkas (hanya foto resep & PDF) dan batas ukuran maksimal 50 MB
const ALLOWED_EXT = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];
const ALLOWED_MIME = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];
const MAX_SIZE = 50 * 1024 * 1024; // 50 MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_SIZE },
  fileFilter: (req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (ALLOWED_EXT.includes(ext) && ALLOWED_MIME.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Format berkas tidak diizinkan! Hanya menerima JPG, JPEG, PNG, WEBP, atau PDF.'));
    }
  }
});

app.use(express.urlencoded({ extended: true }));
app.use(express.static(__dirname + '/public'));
const PORT = process.env.PORT || 8082;
const HOST = process.env.LISTEN_HOST || '0.0.0.0';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const tgl = d => new Date(d).toLocaleString('id-ID', { dateStyle: 'medium', timeStyle: 'short' });
const SIDE = `<div class="bx"><h3>Apoteker Jaga</h3><div class="in">apt. R. Lestari, S.Farm<br>Shift pagi 08.00&ndash;15.00</div></div>`;

function halaman(isi) {
  return `<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
  <title>Apotek Sehat Sentosa</title><link rel="stylesheet" href="/style.css"></head><body>
  <header><b>Apotek Sehat Sentosa<small>Arsip Resep Dokter</small></b><div class="m">Server ${esc(os.hostname())}<br>Bucket ${esc(BUCKET)}</div></header><section class="hero"><div class="hin"><div><h2>Resep Tercatat, Pasien Terlayani</h2><p>Setiap resep yang ditebus difoto dan diarsipkan supaya mudah ditelusuri.</p><div class="chips"><span>Buka 08.00&ndash;22.00</span><span>Apoteker jaga tersedia</span><span>Melayani BPJS</span></div></div><svg viewBox="0 0 150 150"><rect x="20" y="55" width="110" height="44" rx="22" transform="rotate(-35 75 77)"/><circle cx="110" cy="120" r="22" fill="none" stroke="#fff" stroke-width="7"/></svg></div></section>
  <div class="grid"><main>${isi}</main><aside>${SIDE}</aside></div></body></html>`;
}

app.get('/', async (req, res) => {
  let baris = '', info = req.query.ok ? '<div class="note">Berkas berhasil disimpan.</div>' : '';
  try {
    const objek = await daftar('');
    const resepObjek = objek.filter(o => o.Key.split('/').length >= 3);
    baris = resepObjek.map(o => {
      const parts = o.Key.split('/');
      const namaFile = parts[parts.length - 1];
      const segmen = namaFile.split('~');
      const kode = segmen.length >= 4 ? segmen[0] : (parts[1] || '-');
      const jenis = segmen.length >= 4 ? segmen[1] : (segmen[0] || '-');
      const nama = segmen.length >= 4 ? segmen[2] : (segmen[1] || namaFile);
      return `<tr><td class="k">${esc(kode)}</td><td>${esc(nama.replace(/_/g, ' '))}</td><td><span class="tag">${esc(jenis)}</span></td>
        <td>${tgl(o.LastModified)}</td><td>${(o.Size / 1024).toFixed(1)} KB</td><td><a href="/unduh?key=${encodeURIComponent(o.Key)}">Unduh</a></td></tr>`;
    }).join('') || '<tr><td colspan="6" style="color:#777">Belum ada berkas.</td></tr>';
  } catch (e) {
    info = `<div class="note err"><b>Penyimpanan tidak dapat dihubungi.</b><br>${esc(e.name || '')}: ${esc(e.message)}</div>`;
  }
  let stat = '';
  try {
    const o = (await daftar('')).filter(x => x.Key.split('/').length >= 3);
    const kb = o.reduce((a, x) => a + x.Size, 0) / 1024;
    const kodeUnik = new Set(o.map(x => {
      const fn = x.Key.split('/').pop();
      const s = fn.split('~');
      return s.length >= 4 ? s[0] : x.Key.split('/')[1];
    }));
    stat = `<div class="stats"><div><b>${o.length}</b><span>Total berkas</span></div><div><b>${kodeUnik.size}</b><span>No. Resep berbeda</span></div><div><b>${kb.toFixed(1)} KB</b><span>Ruang terpakai</span></div></div>`;
  } catch (e) {}
  res.send(halaman(`<h1>Arsip Resep</h1><p class="sub">Simpan foto resep yang sudah ditebus.</p>${stat}${info}
    <form method="post" action="/unggah" enctype="multipart/form-data"><fieldset><legend>Resep Masuk</legend><div class="row">
      <div><label>No. Resep</label><input name="kode" placeholder="R-2026-0012" required></div>
      <div><label>Nama Pasien</label><input name="nama" required></div>
      <div><label>Status</label><select name="jenis"><option>Ditebus Penuh</option><option>Ditebus Sebagian</option><option>Racikan</option></select></div>
      <div><label>Berkas (PDF/gambar, maks 50 MB)</label><input type="file" name="berkas" accept=".pdf,.jpg,.jpeg,.png,.webp,image/*" required></div>
    </div><button>Simpan</button></fieldset></form>
    <table><tr><th>No. Resep</th><th>Nama Pasien</th><th>Status</th><th>Diunggah</th><th>Ukuran</th><th></th></tr>${baris}</table>`));
});

app.post('/unggah', (req, res) => {
  upload.single('berkas')(req, res, async (err) => {
    if (err) {
      const pesan = err.code === 'LIMIT_FILE_SIZE'
        ? 'Ukuran berkas melebihi batas maksimal 50 MB!'
        : err.message;
      return res.status(400).send(halaman(`<h1>Unggahan Ditolak</h1><div class="note err">${esc(pesan)}</div><a href="/">&larr; Kembali</a>`));
    }
    if (!req.file) {
      return res.status(400).send(halaman(`<h1>Unggahan Ditolak</h1><div class="note err">Berkas resep wajib dipilih.</div><a href="/">&larr; Kembali</a>`));
    }
    try {
      const now = new Date();
      const tahun = now.getFullYear();
      const bulan = String(now.getMonth() + 1).padStart(2, '0');
      const kode = (req.body.kode || 'X').replace(/[^A-Za-z0-9-]/g, '');
      const nama = (req.body.nama || '-').replace(/[^A-Za-z0-9 ]/g, '').replace(/ /g, '_');
      const asli = req.file.originalname.replace(/[^A-Za-z0-9._]/g, '_');
      const objectKey = `${tahun}/${bulan}/${kode}~${req.body.jenis}~${nama}~${Date.now()}_${asli}`;
      await simpan(objectKey, req.file.buffer, req.file.mimetype);
      res.redirect('/?ok=1');
    } catch (e) {
      res.status(500).send(halaman(`<h1>Gagal menyimpan</h1><div class="note err">${esc(e.name || '')}: ${esc(e.message)}</div><a href="/">&larr; Kembali</a>`));
    }
  });
});

app.get('/unduh', async (req, res) => {
  try {
    const o = await ambil(req.query.key);
    res.setHeader('Content-Type', o.ContentType || 'application/octet-stream');
    res.setHeader('Content-Disposition', `attachment; filename="${req.query.key.split('_').pop()}"`);
    o.Body.pipe(res);
  } catch (e) { res.status(404).send('Berkas tidak ditemukan'); }
});

app.get('/health', (req, res) => res.json({ status: 'ok', host: os.hostname() }));
app.listen(PORT, HOST, () => console.log(`Apotek Sehat Sentosa berjalan di http://${HOST}:${PORT}`));