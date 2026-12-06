// Mode sementara: situs langsung login sebagai Rani
const USER = { nama: 'Rani', lengkap: 'Rani Maharani Putri', nim: '225150201111014' };
const NAV = [['index.html', 'Beranda'], ['cari.html', 'Cari'], ['notifikasi.html', 'Notifikasi <span class="nb">2</span>'], ['laporan-saya.html', 'Laporan Saya'], ['bantuan.html', 'Bantuan']];
const KL = { el: 'Elektronik & Gadget', do: 'Dompet & Kartu Identitas', ku: 'Kunci & Aksesoris', bo: 'Botol Minum / Tumbler', bu: 'Buku & Dokumen', pa: 'Pakaian & Jaket' };
const LB = { ok: 'Disetujui Pos Satpam', wait: 'Menunggu Verifikasi', hand: 'Menunggu Penyerahan' };
const ITEMS = [
    { id: 'LF-8821', n: 'Dompet Kulit Eiger & KTM UB', k: 'do', l: 'Gazebo FILKOM UB', t: '25m lalu', d: 'Warna cokelat tua, berisi kartu tanda mahasiswa atas nama jurusan Teknik…', s: 'ok', img: 'dompet' },
    { id: 'LF-8819', n: 'iPad Air 5 & Stylus Pen', k: 'el', l: 'Perpustakaan Pusat Lt. 2', t: '1 jam lalu', d: 'Casing warna abu gelap matte dengan stiker logo Brawijaya di bagian belakang…', s: 'wait', img: 'ipad' },
    { id: 'LF-8815', n: 'Kunci Motor Beat & Flashdisk', k: 'ku', l: 'Parkiran Samantha Krida', t: '3 jam lalu', d: 'Tergantung di jok motor matic beat hitam, diserahkan oleh petugas parkir.', s: 'ok', img: 'kunci' },
    { id: 'LF-8812', n: 'Jas Almamater UB & Binder', k: 'bu', l: 'Kantin CL FIA UB', t: '5 jam lalu', d: 'Jas almamater ukuran L warna biru dongker dan binder berisi catatan…', s: 'hand', img: 'jas' },
    { id: 'LF-8804', n: 'Tumbler Corkcicle Biru Tua', k: 'bo', l: 'Selasar Kantin FILKOM', t: 'Kemarin', d: 'Tumbler 475ml navy matte dengan stiker FILKOM UB di sisi bawah.', s: 'ok', e: '🥤' },
    { id: 'LF-8791', n: 'Kalkulator Casio fx-991EX', k: 'bu', l: 'Lab Komputer Gedung G', t: '2 hari lalu', d: 'Kalkulator ilmiah hitam dengan inisial di bagian belakang.', s: 'wait', e: '🧮' }];
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const cur = location.pathname.split('/').pop() || 'index.html';
if (/^(login|daftar)\.html$/.test(cur)) location.replace('index.html');
function go(u) { $('#loader').classList.remove('off'); setTimeout(() => location.href = u, 700) }
function toast(m, t) { const e = $('#toast') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'toast' })); e.className = 'show ' + (t || ''); e.textContent = m; setTimeout(() => e.className = '', 2500) }
$('#hdr').innerHTML = `<div class="wrap nav"><a class="brand" href="index.html"><span class="logo">🎓</span><span><b>Lost & Found UB</b><small>UNIVERSITAS BRAWIJAYA</small></span></a><nav>${NAV.map(([h, t]) => `<a class="${h == cur ? 'on' : ''}" href="${h}">${t}</a>`).join('')}</nav><span class="sp"></span><a class="btn btn-p" href="lapor-hilang.html">＋ Lapor</a><div class="um"><button class="upill" id="ub"><span class="av">${USER.nama[0]}</span>${USER.nama} ⌄</button><div class="menu" id="um"><a href="profil.html">Profil & Pengaturan</a><a href="laporan-saya.html">Laporan Saya</a><a href="status-klaim.html">Status Klaim</a><a href="#" id="out">Keluar Akun</a></div></div></div>`;
$('#ub').onclick = e => { e.stopPropagation(); $('#um').classList.toggle('show') }; document.addEventListener('click', () => $('#um').classList.remove('show'));
$('#out').onclick = e => { e.preventDefault(); toast('Keluar dinonaktifkan sementara: situs berjalan sebagai ' + USER.nama) };
$('#ftr').innerHTML = '<div class="wrap"><div class="fc"><div><b>🎓 Lost & Found UB</b><p class="sm">Layanan terpadu pelaporan dan pengembalian barang hilang di lingkungan kampus Universitas Brawijaya Malang. Menghubungkan sesama sivitas akademika dengan kepedulian bersama.</p><p class="sm">✔ Dikelola resmi oleh Biro Keamanan & Ketertiban Kampus UB</p></div><div><b>Titik Penyerahan Barang</b><a href="bantuan.html">Pos Satpam Gedung Rektorat</a><a href="bantuan.html">Lobi Utama Gedung FIA UB</a><a href="bantuan.html">Pusat Pelayanan Terpadu FILKOM</a><a href="bantuan.html">Gedung Pascasarjana FEB</a></div><div><b>Bantuan & Layanan</b><a href="bantuan.html">Pusat Bantuan UB</a><a href="bantuan.html">Hubungi Petugas Keamanan</a><a href="bantuan.html">Kebijakan Privasi</a><a href="bantuan.html">Panduan Klaim Barang</a></div></div><div class="fb row between sm"><span>© 2025 Universitas Brawijaya. Seluruh hak cipta dilindungi.</span><span>● Sistem Terintegrasi Kampus</span></div></div>';
// loading
addEventListener('load', () => setTimeout(() => $('#loader').classList.add('off'), 800));
addEventListener('pageshow', e => e.persisted && $('#loader').classList.add('off'));
document.addEventListener('click', e => { const a = e.target.closest('a[href]'); const h = a && a.getAttribute('href'); if (!a || a.target || /^(http|#|tel|mailto)/.test(h)) return; e.preventDefault(); go(h) });
// barang
const bg = i => i.img ? `style="background-image:url(img/${i.img}.jpg)"` : '', emo = i => i.img ? '' : `<span class="em2">${i.e}</span>`;
const card = i => `<a class="ic" href="detail.html?id=${i.id}"><div class="ph" ${bg(i)}>${emo(i)}<span class="bd b-${i.s == 'ok' ? 'ok' : 'wait'}">${i.s == 'ok' ? '✔' : '🕒'} ${LB[i.s]}</span><span class="tm">🕒 ${i.t}</span></div><div class="ib"><p class="loc">📍 ${i.l}</p><h3>${i.n}</h3><p class="sm">${i.d}</p><span class="btn ${i.s == 'ok' ? 'btn-t' : 'btn-b'}">${i.s == 'ok' ? 'Klaim Barang ›' : 'Lihat Detail 👁'}</span></div></a>`;
const g = $('#list'); let cat = 'all';
if (g) {
    const lim = +g.dataset.limit || 99; if ($('#q')) $('#q').value = new URLSearchParams(location.search).get('q') || '';
    const draw = () => {
        const q = ($('#q')?.value || '').toLowerCase(), s = $('#st')?.value || ''; const r = ITEMS.filter(i => (cat == 'all' || i.k == cat) && (i.n + i.l + KL[i.k]).toLowerCase().includes(q) && (!s || i.s == s)).slice(0, lim);
        g.innerHTML = r.length ? r.map(card).join('') : '<div class="card" style="grid-column:1/-1"><h3>Belum ketemu yang cocok</h3><p class="sm">Coba kata kunci lain atau atur ulang filter. Barangmu mungkin baru saja ditemukan.</p></div>'; if ($('#cnt')) $('#cnt').textContent = r.length
    };
    $$('.cat').forEach(b => { if (b.dataset.n) b.insertAdjacentHTML('beforeend', `<span>${b.dataset.c == 'all' ? ITEMS.length : ITEMS.filter(i => i.k == b.dataset.c).length}</span>`); b.onclick = () => { cat = b.dataset.c; $$('.cat').forEach(x => x.classList.toggle('on', x.dataset.c == cat)); draw() } });
    draw(); $$('#q,#st').forEach(e => e.oninput = draw); const f = $('#sf'); if (f) f.onsubmit = e => { e.preventDefault(); draw() }
}
// detail
const d = $('#detail');
if (d) {
    const i = ITEMS.find(x => x.id == new URLSearchParams(location.search).get('id')) || ITEMS[0];
    d.innerHTML = `<div class="dl" style="display:grid;grid-template-columns:1fr 1fr;gap:24px"><div class="ph big" ${bg(i)}>${emo(i)}</div><div><span class="badge b-${i.s == 'ok' ? 'ok' : 'wait'}">${LB[i.s]}</span> <span class="badge b-found">${KL[i.k]}</span><h1>${i.n}</h1><p class="sm">ID Barang: #${i.id} • Terverifikasi Pos Satpam</p><p>${i.d}</p><div class="grid2"><div class="card"><small>LOKASI PENEMUAN</small><br><b>${i.l}</b></div><div class="card"><small>WAKTU PENEMUAN</small><br><b>${i.t}</b></div><div class="card"><small>POS PENYIMPAN</small><br><b>Pos Keamanan Gedung F FILKOM Lt. 1</b></div><div class="card"><small>STATUS</small><br><b>Tersimpan Aman • Loker No. 12</b></div></div><div class="pill">🔒 Data identitas dilindungi: nomor identitas disamarkan demi privasi. Verifikasi fisik dilakukan saat pengambilan.</div><div class="row"><a class="btn btn-p" href="klaim.html">Ini Barang Saya (Ajukan Klaim)</a><button class="btn btn-o" data-done="Tautan barang disalin">Bagikan Tautan</button></div></div></div>`
}
const sk = $('#sk'); if (sk && location.search.includes('temuan')) sk.textContent = 'Terima Kasih, Laporan Temuan Berhasil Dibuat! ID #TM-UB-2025-0319';
$$('[data-user]').forEach(e => e.textContent = USER[e.dataset.user]);
// form
$$('form[data-next]').forEach(f => f.onsubmit = e => {
    e.preventDefault(); let ok = true;
    $$('[required]', f).forEach(x => { const bad = x.type == 'checkbox' ? !x.checked : !x.value.trim(); x.closest('.field').classList.toggle('bad', bad); if (bad) ok = false });
    if (!ok) return toast('Lengkapi data yang wajib diisi', 'no'); toast('Berhasil! Memproses...'); setTimeout(() => go(f.dataset.next), 600)
});
$$('[data-f]').forEach(b => b.onclick = () => { $$('[data-f]').forEach(x => x.classList.remove('on')); b.classList.add('on'); $$('[data-s]').forEach(c => c.hidden = b.dataset.f != 'all' && c.dataset.s != b.dataset.f) });
$$('[data-m]').forEach(b => b.onclick = () => $('#' + b.dataset.m).classList.add('show'));
$$('[data-x]').forEach(b => b.onclick = () => b.closest('.modal').classList.remove('show'));
$$('[data-done]').forEach(b => b.onclick = () => { b.closest('.modal')?.classList.remove('show'); toast(b.dataset.done) });
