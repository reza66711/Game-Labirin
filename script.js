/* ==========================================================
   Labirin GoWill 3 - Game labirin kuis Be Going To, Will, Was & Were (menu dwibahasa ID/EN)
   Struktur file:
   1. KONFIGURASI   -> angka, harga, tingkat, topik, daftar level
   0. BAHASA        -> kamus teks menu Indonesia / Inggris (STR) + fungsi t()
   2. BANK SOAL     -> tambah / ubah soal di sini saja (1 baris = 1 soal)
   3. KARAKTER      -> daftar karakter + gambar SVG
   4. UTILITAS      -> fungsi pembantu
   5. DATA SIMPAN   -> poin, karakter, progres (localStorage)
   6. SUARA         -> efek bunyi sederhana
   7. LABIRIN       -> pembuat labirin (selalu bisa diselesaikan)
   8. NAVIGASI      -> pindah halaman, tema
   9. TAMPILAN      -> beranda, peta level, toko
  10. GAME          -> gerak, gerbang soal, hasil
  11. INIT          -> menyalakan semua event
   ========================================================== */
(() => {
  "use strict";

  /* ---------- 1. KONFIGURASI ---------- */
  const CONFIG = {
    storageKey: "labirin-gowill-v3",
    langKey: "labirin-gowill-lang",
    themeKey: "labirin-gowill-theme",
    maxHearts: 6, // batas nyawa saat memakai item
    coinPoints: 5, // poin per koin
    tierPoints: { low: 10, mid: 15, high: 20, expert: 25 }, // poin per gerbang benar
    starBonus: 20, // bonus per bintang (pertama kali)
    replayBonus: 5, // bonus jika mengulang level
    startItems: { hint: 2, heart: 1 }, // item awal
    // Target untuk membuka sebuah tingkat: jumlah BINTANG yang harus dikumpulkan
    // di tingkat SEBELUMNYA (tiap tingkat punya 5 level = maksimal 15 bintang).
    tierTarget: { mid: 9, high: 10, expert: 11 },
    historyMax: 60, // jumlah permainan terakhir yang disimpan di riwayat
    itemPrices: { hint: 20, heart: 30 },
    toastMs: 2400,
  };

  /* ---------- BAHASA (menu) ----------
     Tambah bahasa baru: salin satu blok (id / en), ganti kode dan terjemahan,
     lalu tambahkan tombolnya di HTML (data-lang) dan kodenya di LANGS.
     Penjelasan jawaban pada bank soal tetap berbahasa Indonesia. */
  const STR = {
    id: {
      "meta.title":
        "Labirin GoWill 3 - Maze Quiz Be Going To, Will, Was & Were",
      "meta.desc":
        "Game labirin kuis interaktif untuk belajar Be Going To, Will, serta Was dan Were, lengkap dengan 20 level, karakter, poin, dan toko.",
      skip: "Lewati ke konten utama",
      "brand.aria": "Ke beranda",
      "nav.aria": "Navigasi utama",
      "nav.home": "Beranda",
      "nav.levels": "Level",
      "nav.shop": "Toko",
      "nav.learn": "Materi",
      "points.title": "Poin kamu",
      "points.sr": "poin",
      "lang.aria": "Pilih bahasa menu",
      "sound.off": "Matikan suara",
      "sound.on": "Nyalakan suara",
      "theme.toLight": "Ganti ke mode terang",
      "theme.toDark": "Ganti ke mode gelap",
      "home.pill": "Maze Quiz · Be Going To, Will, Was & Were",
      "home.h1": "Jelajahi labirin, buka gerbang kuis, kumpulkan poin!",
      "home.lead":
        "Setiap gerbang di labirin berisi pertanyaan, dari pilihan ganda sampai menyusun kalimat. Jawab dengan benar untuk lewat, kumpulkan koin, lalu tukar poin dengan karakter baru di toko.",
      "home.start": "Mulai Petualangan",
      "home.continue": "Lanjutkan: Level {n}",
      "home.learn": "Pelajari Materi",
      "nav.history": "Riwayat",
      "hist.title": "Riwayat Permainan",
      "hist.lead":
        "Catatan 60 permainan terakhirmu: hasil, bintang, kesalahan, dan waktu.",
      "hist.played": "Dimainkan",
      "hist.winrate": "Menang",
      "hist.points": "Poin didapat",
      "hist.time": "Waktu main",
      "hist.f.all": "Semua",
      "hist.f.win": "Menang",
      "hist.f.lose": "Kalah",
      "hist.win": "Menang",
      "hist.lose": "Kalah",
      "hist.mistakes": "Salah",
      "hist.steps": "Langkah",
      "hist.gates": "Gerbang",
      "hist.duration": "Waktu",
      "hist.replay": "Main lagi",
      "hist.clear": "Hapus riwayat",
      "hist.confirm":
        "Hapus semua riwayat permainan? Bintang dan poinmu tidak ikut terhapus.",
      "hist.cleared": "Riwayat dihapus.",
      "hist.empty": "Belum ada riwayat. Mainkan level pertamamu!",
      "hist.emptyFilter": "Tidak ada permainan pada filter ini.",
      "hist.go": "Mulai Main",
      "world.low": "Taman Pagi",
      "world.mid": "Gua Senja",
      "world.high": "Kastil Malam",
      "world.expert": "Angkasa Kristal",
      "guide.btn": "Panduan Bermain",
      "guide.pill": "Panduan bermain",
      "guide.close": "Tutup panduan",
      "guide.prev": "Kembali",
      "guide.next": "Lanjut",
      "guide.start": "Mulai Main!",
      "guide.count": "Langkah {n} dari {total}",
      "guide.s1.t": "Capai bendera!",
      "guide.s1.d":
        "Kamu mulai dari pojok kiri atas. Cari jalan melewati labirin sampai ke bendera di pojok kanan bawah. Di tingkat yang lebih tinggi labirin berkabut, jadi hanya area di dekatmu yang terlihat.",
      "guide.s2.t": "Gerakkan karakter",
      "guide.s2.d":
        "Pakai tombol panah atau W A S D. Di HP, pakai tombol arah di layar atau geser jari. Dinding tidak bisa ditembus, jadi cari jalan yang terbuka.",
      "guide.s2.swipe": "Geser jari",
      "guide.s3.t": "Buka gerbang ?",
      "guide.s3.d":
        "Gerbang ? menutup jalan. Jawab soal tata bahasa dengan benar untuk membukanya. Ada lima jenis soal, dan ada tombol Petunjuk kalau kamu bingung.",
      "guide.q.choice": "Pilihan ganda",
      "guide.q.tf": "Benar / Salah",
      "guide.q.fill": "Isian",
      "guide.q.find": "Cari kata salah",
      "guide.q.order": "Susun kata",
      "guide.s4.t": "Nyawa dan bintang",
      "guide.s4.d":
        "Jawaban salah mengurangi 1 nyawa dan kamu boleh mencoba lagi. Kalau nyawa habis, level gagal. Makin sedikit salah, makin banyak bintang.",
      "guide.s4.m0": "0 salah",
      "guide.s4.m12": "1–2 salah",
      "guide.s4.m3": "3 salah atau lebih",
      "guide.s5.t": "Poin, koin, dan toko",
      "guide.s5.d":
        "Setiap gerbang yang benar dan setiap koin memberi poin. Tukar poin di Toko dengan karakter baru, Petunjuk, atau Nyawa tambahan.",
      "guide.s5.coin": "Koin",
      "guide.s5.gate": "Gerbang benar",
      "guide.s5.shop": "Toko",
      "guide.s5.char": "Karakter baru",
      "guide.s5.hint": "Petunjuk",
      "guide.s5.heart": "Nyawa tambahan",
      "guide.s6.t": "Target membuka tingkat baru",
      "guide.s6.d":
        "Menamatkan level saja belum cukup. Kumpulkan cukup bintang di satu tingkat untuk membuka tingkat berikutnya. Kurang bintang? Ulangi level lama untuk mendapat bintang lebih banyak.",
      "goal.lock":
        "Target: kumpulkan {need} ★ di Tingkat {prev} untuk membuka tingkat ini.",
      "goal.met": "Target tercapai! Kamu punya {have} ★ di Tingkat {prev}.",
      "goal.count": "{have}/{need} ★",
      "res.goalMet": "Target tercapai! Tingkat {next} terbuka.",
      "res.goalNeed":
        "Target Tingkat {next}: {have}/{need} ★. Ulangi level di Tingkat {cur} untuk menambah bintang.",
      "stat.points": "Poin",
      "stat.cleared": "Level selesai",
      "stat.stars": "Bintang",
      "stage.active": "Karakter aktif",
      "stage.change": "Ganti karakter",
      "tier.low.label": "Rendah",
      "tier.mid.label": "Menengah",
      "tier.high.label": "Tinggi",
      "tier.expert.label": "Ahli",
      "tier.low.desc":
        "Kenali dasar: was/were dan kapan memakai be going to atau will.",
      "tier.mid.desc":
        "Bentuk negatif, kalimat tanya, there was/were, dan percakapan. Mulai berkabut.",
      "tier.high.desc":
        "Soal jebakan, koreksi kalimat, dan mengetik jawaban. Kabut tebal.",
      "tier.expert.desc":
        "Campuran masa lampau dan masa depan. Labirin raksasa dengan kabut pekat.",
      "tier.low.card":
        "Kenali dasar <b>was/were</b> dan kapan memakai <b>be going to</b> atau <b>will</b>. Labirin kecil, nyawa banyak.",
      "tier.mid.card":
        "Negatif, kalimat tanya, <b>there was/were</b>, dan percakapan. Labirin lebih luas dan mulai berkabut.",
      "tier.high.card":
        "Soal jebakan, cari kata salah, dan mengetik jawaban. Labirin besar dengan kabut tebal.",
      "tier.expert.card":
        "Campuran masa lampau dan masa depan, dengan semua jenis soal. Labirin raksasa, kabut pekat.",
      "steps.title": "Cara bermain",
      "steps.1.t": "Gerakkan karakter",
      "steps.1.d": "Tombol panah, WASD, tombol layar, atau geser jari.",
      "steps.2.t": "Buka gerbang ?",
      "steps.2.d":
        "Jawab soal: pilihan, benar/salah, isian, cari kata salah, atau susun kata.",
      "steps.3.t": "Ambil koin",
      "steps.3.d": "Jelajahi jalan buntu untuk bonus poin.",
      "steps.4.t": "Capai bendera",
      "steps.4.d": "Selesaikan labirin dan kumpulkan bintang.",
      "levels.title": "Pilih level",
      "levels.lead":
        "Selesaikan level untuk membuka level berikutnya. Untuk pindah ke tingkat berikutnya, kumpulkan cukup bintang di tingkat sebelumnya. Setiap level punya topik: Was / Were, Going to / Will, atau Campuran.",
      "levels.reset": "Hapus semua data game",
      "levels.tier": "Tingkat {name}",
      "topic.past": "Was / Were",
      "topic.future": "Going to / Will",
      "topic.mix": "Campuran",
      "level.meta": "{n}×{n} · {g} gerbang · {h} nyawa",
      "level.fog": "berkabut",
      "level.locked": "Terkunci",
      "level.lockedAria": "terkunci",
      "level.word": "Level",
      "shop.title": "Toko",
      "shop.lead": "Tukar poin dengan karakter baru dan power-up.",
      "shop.wallet": "Poinmu",
      "shop.chars": "Karakter",
      "shop.items": "Power-up",
      "shop.equipped": "Dipakai",
      "shop.use": "Pakai",
      "shop.buy": "Beli",
      "shop.have": "Kamu punya: {n}",
      "shop.notEnough": "Poin belum cukup. Main lagi untuk mengumpulkan poin.",
      "shop.notEnoughShort": "Poin belum cukup.",
      "shop.bought": "Pembelian berhasil!",
      "shop.ready": "{name} siap menjelajah!",
      "shop.owned": "{name} kini milikmu dan langsung dipakai!",
      "item.hint.title": "Petunjuk",
      "item.hint.desc":
        "Menghapus pilihan salah atau menampilkan aturan saat menjawab gerbang.",
      "item.heart.title": "Nyawa +1",
      "item.heart.desc": "Tambah 1 nyawa saat bermain (maksimal {max}).",
      "char.bolt": "Robot penjelajah yang selalu siap.",
      "char.kiko": "Kucing lincah dengan telinga tajam.",
      "char.pip": "Penguin kecil yang tenang dan teliti.",
      "char.luna": "Burung hantu bijak, suka teka-teki.",
      "char.rex": "Dino hijau yang pemberani.",
      "char.nova": "Alien ramah dari galaksi jauh.",
      "learn.title": "Materi singkat",
      "learn.lead":
        "Baca ini sebelum masuk labirin. Ada tiga pokok bahasan: masa lampau dengan <b>was/were</b>, serta masa depan dengan <b>be going to</b> dan <b>will</b>.",
      "learn.h.past": "1. Masa lampau: Was & Were",
      "learn.h.future": "2. Masa depan: Be Going To & Will",
      "past.h2": "To be di masa lampau",
      "past.ex1": "Kemarin aku di rumah.",
      "past.ex2": "Mereka belum siap untuk ujian.",
      "past.ex3": "Pertanyaan. Jawaban singkat: Yes, I was. / No, I wasn't.",
      "past2.badge": "Pilih Was atau Were",
      "past2.h2": "Subjek menentukan pilihan",
      "past2.subject": "Subjek",
      "past2.form": "Bentuk",
      "past2.r1": "I, he, she, it, kata benda tunggal",
      "past2.r2": "you, we, they, kata benda jamak",
      "past2.r3": "There + benda tunggal",
      "past2.r4": "There + benda jamak",
      "past2.n1":
        "Penanda waktu lampau: <em>yesterday, last week, two days ago, in 2010, when I was a child</em>.",
      "past2.n2":
        "Waspada: <em>news</em> dan <em>money</em> = tunggal (was). <em>Glasses, jeans, shoes</em> = jamak (were).",
      "going.h2": "Rencana & prediksi dengan bukti",
      "going.ex1": "Rencana yang sudah diputuskan.",
      "going.ex2": "Prediksi dengan bukti yang terlihat.",
      "will.h2": "Spontan, janji, tawaran & opini",
      "will.ex1": "Keputusan spontan.",
      "will.ex2": "Janji.",
      "will.ex3": "Prediksi berdasarkan opini.",
      "cmp.h2": "Perbandingan cepat",
      "cmp.time": "Waktu",
      "cmp.past": "Sudah lewat",
      "cmp.fut": "Akan datang",
      "cmp.when": "Kapan diputuskan?",
      "cmp.before": "Sebelum berbicara",
      "cmp.while": "Saat berbicara",
      "cmp.pred": "Prediksi",
      "cmp.evidence": "Ada bukti nyata",
      "cmp.opinion": "Opini / dugaan",
      "cmp.signal": "Kata penanda",
      "cmp.after": "Setelahnya",
      "cmp.adj": "kata sifat / benda / tempat",
      "callout.h3": "Siap masuk labirin?",
      "callout.p":
        "Poin dan koin yang kamu kumpulkan bisa dibelikan karakter baru.",
      "callout.btn": "Pilih Level",
      "play.leave": "Keluar level",
      "hud.hearts": "Nyawa",
      "hud.gates": "Gerbang",
      "hud.earned": "Poin level",
      "hud.steps": "Langkah",
      "heart.btn": "+ Nyawa",
      "play.tips":
        "Panah / WASD untuk bergerak. Di layar sentuh, geser jari pada labirin. Gerbang <b>?</b> harus dibuka dengan menjawab soal.",
      "board.aria": "Labirin. Gunakan tombol panah atau WASD untuk bergerak.",
      "dpad.aria": "Tombol arah",
      "dpad.up": "Atas",
      "dpad.left": "Kiri",
      "dpad.right": "Kanan",
      "dpad.down": "Bawah",
      "hearts.aria": "{n} nyawa",
      "q.hint": "Petunjuk",
      "q.gate": "Gerbang {n} dari {total}",
      "q.choiceAria": "Pilihan jawaban",
      "q.fillAria": "Jawaban isian",
      "q.placeholder": "Ketik jawabanmu...",
      "q.check": "Cek",
      "q.reset": "Ulang",
      "q.tfAria": "Benar atau salah",
      "q.true": "Benar",
      "q.false": "Salah",
      "q.findAria": "Kalimat. Pilih kata yang salah",
      "q.slotsAria": "Kalimatmu",
      "q.bankAria": "Kumpulan kata",
      "q.slotHint": "Ketuk kata di bawah untuk mulai.",
      "q.removeAria": "{w}, ketuk untuk melepas",
      "q.useAll": "Pakai semua kata dulu ya.",
      "ins.choice": "Pilih jawaban yang paling tepat.",
      "ins.tf": "Apakah kalimat ini benar secara tata bahasa?",
      "ins.type": "Ketik hanya bagian yang kosong.",
      "ins.order": "Ketuk kata sesuai urutan untuk menyusun kalimat.",
      "ins.find": "Ketuk satu kata yang salah.",
      "fb.ok": "Benar! Gerbang terbuka.",
      "fb.bad": "Belum tepat",
      "fb.points": "+{n} poin",
      "fb.lost": "Nyawa berkurang 1. Baca penjelasannya ya.",
      "fb.answer": "Jawaban benar: {a}",
      "fb.next": "Lanjut jalan",
      "fb.results": "Lihat hasil",
      "fb.retry": "Coba lagi nanti",
      "hint.prefix": "Petunjuk: ",
      "hint.fallback": "Baca kalimatnya pelan-pelan dan cari penanda waktunya.",
      "hint.none": "Petunjuk habis. Beli di Toko!",
      "heart.none": "Item nyawa habis. Beli di Toko!",
      "heart.full": "Nyawa sudah penuh.",
      "res.stars": "Bintang yang diperoleh",
      "res.win": "Level selesai!",
      "res.lose": "Nyawa habis",
      "res.perfect": "Sempurna, tanpa kesalahan!",
      "res.good": "Bagus! Coba lagi untuk meraih 3 bintang.",
      "res.loseSub":
        "Tidak apa-apa. Baca materi, lalu coba lagi. Poin yang sudah kamu dapat tetap tersimpan.",
      "res.gates": "Gerbang terbuka",
      "res.mistakes": "Kesalahan",
      "res.steps": "Langkah",
      "res.earned": "Poin dari soal & koin",
      "res.bonus": "Bonus bintang",
      "res.total": "Total poin didapat",
      "res.next": "Level berikutnya",
      "res.retry": "Ulangi",
      "res.map": "Peta level",
      "confirm.leave":
        "Keluar dari level? Poin yang sudah kamu dapat tetap tersimpan.",
      "confirm.reset":
        "Hapus semua data game (poin, karakter, bintang)? Tindakan ini tidak bisa dibatalkan.",
      "toast.reset": "Data game direset.",
      footer:
        "Labirin GoWill 3 · Proyek Bahasa Inggris · Materi: Be Going To, Will, Was & Were",
      "rule.plan":
        "Rencana ini sudah diputuskan sebelum berbicara. Rumus: am/is/are + going to + V1.",
      "rule.evidence":
        "Ada bukti yang terlihat sekarang, jadi hasilnya hampir pasti. Pakai be going to.",
      "rule.spontaneous":
        "Keputusan ini baru dibuat saat berbicara, bukan rencana lama. Pakai will.",
      "rule.offer": "Menawarkan bantuan secara spontan memakai will.",
      "rule.promise": "Janji selalu memakai will (won't untuk negatif).",
      "rule.opinion":
        "Hanya dugaan atau pendapat, tanpa bukti nyata. Pakai will.",
      "rule.request": "Permintaan sopan dibuat dengan Will + subjek + V1.",
      "rule.formGoing":
        "Rumus be going to: S + am/is/are (+ not) + going to + V1. Tanya: Am/Is/Are + S + going to + V1?",
      "rule.formWill":
        "Rumus will: S + will (+ not / won't) + V1. Tanya: Will + S + V1?",
      "rule.pastBe":
        "Masa lampau to be: I / he / she / it = was; you / we / they = were. Subjek jamak (my friends, the shoes) = were.",
      "rule.pastTime":
        "Kata waktu lampau (yesterday, last week, ago, in 2010) menandakan was/were, bukan am/is/are.",
      "rule.pastNeg":
        "Negatif masa lampau: was not (wasn't) dan were not (weren't). Letakkan not setelah was/were.",
      "rule.pastQuestion":
        "Tanya masa lampau: Was/Were + subjek + ...? Jawaban singkat: Yes, I was. / No, they weren't.",
      "rule.pastThere":
        "There was + benda tunggal atau tak terhitung; there were + benda jamak.",
      "rule.pastTricky":
        "Waspadai kata benda: news, money, information = tunggal (was). Glasses, jeans, shoes, scissors = jamak (were).",
      "rule.tenseMix":
        "Lihat penanda waktu: yesterday / last / ago = lampau (was/were). Tomorrow / next / tonight = masa depan (will / going to).",
      "level.1": "Taman Awal",
      "level.2": "Jalan Setapak",
      "level.3": "Hutan Kecil",
      "level.4": "Sungai Tenang",
      "level.5": "Bukit Hijau",
      "level.6": "Lembah Sunyi",
      "level.7": "Gua Berkabut",
      "level.8": "Menara Batu",
      "level.9": "Pantai Senja",
      "level.10": "Pasar Malam",
      "level.11": "Gurun Fatamorgana",
      "level.12": "Kastil Bayangan",
      "level.13": "Pelabuhan Tua",
      "level.14": "Rawa Misterius",
      "level.15": "Lorong Waktu",
      "level.16": "Kota Terlupakan",
      "level.17": "Perpustakaan Kuno",
      "level.18": "Gunung Es",
      "level.19": "Lorong Naga",
      "level.20": "Puncak Teka-teki",
    },
    en: {
      "meta.title":
        "Labirin GoWill 3 - Maze Quiz: Be Going To, Will, Was & Were",
      "meta.desc":
        "An interactive maze quiz game for learning Be Going To, Will, Was and Were, with 20 levels, characters, points and a shop.",
      skip: "Skip to main content",
      "brand.aria": "Go to home",
      "nav.aria": "Main navigation",
      "nav.home": "Home",
      "nav.levels": "Levels",
      "nav.shop": "Shop",
      "nav.learn": "Learn",
      "points.title": "Your points",
      "points.sr": "points",
      "lang.aria": "Choose menu language",
      "sound.off": "Mute sound",
      "sound.on": "Turn sound on",
      "theme.toLight": "Switch to light mode",
      "theme.toDark": "Switch to dark mode",
      "home.pill": "Maze Quiz · Be Going To, Will, Was & Were",
      "home.h1": "Explore the maze, open the quiz gates, collect points!",
      "home.lead":
        "Every gate in the maze holds a question, from multiple choice to building sentences. Answer correctly to pass, collect coins, then trade your points for new characters in the shop.",
      "home.start": "Start Adventure",
      "home.continue": "Continue: Level {n}",
      "home.learn": "Study the Lessons",
      "nav.history": "History",
      "hist.title": "Game History",
      "hist.lead":
        "A record of your last 60 games: result, stars, mistakes, and time.",
      "hist.played": "Played",
      "hist.winrate": "Win rate",
      "hist.points": "Points earned",
      "hist.time": "Play time",
      "hist.f.all": "All",
      "hist.f.win": "Won",
      "hist.f.lose": "Lost",
      "hist.win": "Won",
      "hist.lose": "Lost",
      "hist.mistakes": "Mistakes",
      "hist.steps": "Steps",
      "hist.gates": "Gates",
      "hist.duration": "Time",
      "hist.replay": "Play again",
      "hist.clear": "Clear history",
      "hist.confirm":
        "Delete all game history? Your stars and points will not be deleted.",
      "hist.cleared": "History cleared.",
      "hist.empty": "No history yet. Play your first level!",
      "hist.emptyFilter": "No games match this filter.",
      "hist.go": "Start Playing",
      "world.low": "Morning Garden",
      "world.mid": "Dusk Cave",
      "world.high": "Night Castle",
      "world.expert": "Crystal Space",
      "guide.btn": "Game Guide",
      "guide.pill": "How to play",
      "guide.close": "Close guide",
      "guide.prev": "Back",
      "guide.next": "Next",
      "guide.start": "Let's Play!",
      "guide.count": "Step {n} of {total}",
      "guide.s1.t": "Reach the flag!",
      "guide.s1.d":
        "You start in the top-left corner. Find a way through the maze to the flag in the bottom-right corner. In higher tiers the maze is foggy, so you can only see the area near you.",
      "guide.s2.t": "Move your character",
      "guide.s2.d":
        "Use the arrow keys or W A S D. On a phone, use the on-screen arrows or swipe. You cannot pass through walls, so look for an open way.",
      "guide.s2.swipe": "Swipe",
      "guide.s3.t": "Open the ? gate",
      "guide.s3.d":
        "A ? gate blocks the way. Answer the grammar question correctly to open it. There are five types of questions, and a Hint button if you get stuck.",
      "guide.q.choice": "Multiple choice",
      "guide.q.tf": "True / False",
      "guide.q.fill": "Fill in",
      "guide.q.find": "Find the mistake",
      "guide.q.order": "Put in order",
      "guide.s4.t": "Hearts and stars",
      "guide.s4.d":
        "A wrong answer costs 1 heart, and you can try again. If your hearts run out, the level is lost. The fewer mistakes you make, the more stars you earn.",
      "guide.s4.m0": "0 mistakes",
      "guide.s4.m12": "1–2 mistakes",
      "guide.s4.m3": "3 or more mistakes",
      "guide.s5.t": "Points, coins, and the shop",
      "guide.s5.d":
        "Every correct gate and every coin gives you points. Spend your points in the Shop on new characters, Hints, or extra Hearts.",
      "guide.s5.coin": "Coin",
      "guide.s5.gate": "Correct gate",
      "guide.s5.shop": "Shop",
      "guide.s5.char": "New characters",
      "guide.s5.hint": "Hints",
      "guide.s5.heart": "Extra hearts",
      "guide.s6.t": "Goals unlock new tiers",
      "guide.s6.d":
        "Finishing levels is not enough. Collect enough stars in one tier to unlock the next tier. Not enough stars? Replay old levels to earn more.",
      "goal.lock":
        "Goal: collect {need} ★ in the {prev} tier to unlock this tier.",
      "goal.met": "Goal reached! You have {have} ★ in the {prev} tier.",
      "goal.count": "{have}/{need} ★",
      "res.goalMet": "Goal reached! The {next} tier is unlocked.",
      "res.goalNeed":
        "{next} tier goal: {have}/{need} ★. Replay levels in the {cur} tier to earn more stars.",
      "stat.points": "Points",
      "stat.cleared": "Levels cleared",
      "stat.stars": "Stars",
      "stage.active": "Active character",
      "stage.change": "Change character",
      "tier.low.label": "Beginner",
      "tier.mid.label": "Intermediate",
      "tier.high.label": "Advanced",
      "tier.expert.label": "Expert",
      "tier.low.desc":
        "Learn the basics: was/were and when to use be going to or will.",
      "tier.mid.desc":
        "Negatives, questions, there was/were and conversations. The fog begins.",
      "tier.high.desc":
        "Tricky items, sentence correction and typed answers. Thick fog.",
      "tier.expert.desc":
        "Past and future mixed together. Giant mazes with dense fog.",
      "tier.low.card":
        "Learn the basics of <b>was/were</b> and when to use <b>be going to</b> or <b>will</b>. Small mazes, plenty of lives.",
      "tier.mid.card":
        "Negatives, questions, <b>there was/were</b> and conversations. Bigger mazes with the first fog.",
      "tier.high.card":
        "Tricky items, spot-the-mistake and typed answers. Large mazes with thick fog.",
      "tier.expert.card":
        "Past and future mixed together, with every question type. Giant mazes, dense fog.",
      "steps.title": "How to play",
      "steps.1.t": "Move your character",
      "steps.1.d": "Arrow keys, WASD, on-screen buttons, or swipe.",
      "steps.2.t": "Open the ? gate",
      "steps.2.d":
        "Answer: multiple choice, true/false, fill-in, spot the mistake, or word order.",
      "steps.3.t": "Grab coins",
      "steps.3.d": "Explore dead ends for bonus points.",
      "steps.4.t": "Reach the flag",
      "steps.4.d": "Finish the maze and earn stars.",
      "levels.title": "Choose a level",
      "levels.lead":
        "Finish a level to unlock the next one. To move to the next tier, collect enough stars in the previous tier. Every level has a topic: Was / Were, Going to / Will, or Mixed.",
      "levels.reset": "Delete all game data",
      "levels.tier": "{name} tier",
      "topic.past": "Was / Were",
      "topic.future": "Going to / Will",
      "topic.mix": "Mixed",
      "level.meta": "{n}×{n} · {g} gates · {h} lives",
      "level.fog": "foggy",
      "level.locked": "Locked",
      "level.lockedAria": "locked",
      "level.word": "Level",
      "shop.title": "Shop",
      "shop.lead": "Trade points for new characters and power-ups.",
      "shop.wallet": "Your points",
      "shop.chars": "Characters",
      "shop.items": "Power-ups",
      "shop.equipped": "In use",
      "shop.use": "Use",
      "shop.buy": "Buy",
      "shop.have": "You have: {n}",
      "shop.notEnough": "Not enough points yet. Play more to earn some.",
      "shop.notEnoughShort": "Not enough points.",
      "shop.bought": "Purchase successful!",
      "shop.ready": "{name} is ready to explore!",
      "shop.owned": "{name} is yours and equipped!",
      "item.hint.title": "Hint",
      "item.hint.desc":
        "Removes wrong choices or shows the rule while answering a gate.",
      "item.heart.title": "Life +1",
      "item.heart.desc": "Adds 1 life while playing (maximum {max}).",
      "char.bolt": "An explorer robot, always ready.",
      "char.kiko": "An agile cat with sharp ears.",
      "char.pip": "A calm, careful little penguin.",
      "char.luna": "A wise owl who loves riddles.",
      "char.rex": "A brave green dino.",
      "char.nova": "A friendly alien from a faraway galaxy.",
      "learn.title": "Quick lessons",
      "learn.lead":
        "Read this before entering the maze. There are three topics: the past with <b>was/were</b>, and the future with <b>be going to</b> and <b>will</b>.",
      "learn.h.past": "1. The past: Was & Were",
      "learn.h.future": "2. The future: Be Going To & Will",
      "past.h2": "To be in the past",
      "past.ex1": "Says where you were in the past.",
      "past.ex2": "Negative: was not / were not.",
      "past.ex3": "A question. Short answers: Yes, I was. / No, I wasn't.",
      "past2.badge": "Choosing Was or Were",
      "past2.h2": "The subject decides",
      "past2.subject": "Subject",
      "past2.form": "Form",
      "past2.r1": "I, he, she, it, singular nouns",
      "past2.r2": "you, we, they, plural nouns",
      "past2.r3": "There + singular noun",
      "past2.r4": "There + plural noun",
      "past2.n1":
        "Past time markers: <em>yesterday, last week, two days ago, in 2010, when I was a child</em>.",
      "past2.n2":
        "Watch out: <em>news</em> and <em>money</em> are singular (was). <em>Glasses, jeans, shoes</em> are plural (were).",
      "going.h2": "Plans & predictions with evidence",
      "going.ex1": "A plan already decided.",
      "going.ex2": "A prediction based on visible evidence.",
      "will.h2": "Spontaneous decisions, promises, offers & opinions",
      "will.ex1": "A spontaneous decision.",
      "will.ex2": "A promise.",
      "will.ex3": "A prediction based on opinion.",
      "cmp.h2": "Quick comparison",
      "cmp.time": "Time",
      "cmp.past": "Already past",
      "cmp.fut": "Coming up",
      "cmp.when": "When is it decided?",
      "cmp.before": "Before speaking",
      "cmp.while": "While speaking",
      "cmp.pred": "Prediction",
      "cmp.evidence": "Clear evidence",
      "cmp.opinion": "Opinion / guess",
      "cmp.signal": "Signal words",
      "cmp.after": "What follows",
      "cmp.adj": "adjective / noun / place",
      "callout.h3": "Ready to enter the maze?",
      "callout.p": "Spend the points and coins you collect on new characters.",
      "callout.btn": "Choose a Level",
      "play.leave": "Leave level",
      "hud.hearts": "Lives",
      "hud.gates": "Gates",
      "hud.earned": "Level points",
      "hud.steps": "Steps",
      "heart.btn": "+ Life",
      "play.tips":
        "Arrow keys / WASD to move. On touch screens, swipe on the maze. A <b>?</b> gate opens only when you answer its question.",
      "board.aria": "Maze. Use the arrow keys or WASD to move.",
      "dpad.aria": "Direction buttons",
      "dpad.up": "Up",
      "dpad.left": "Left",
      "dpad.right": "Right",
      "dpad.down": "Down",
      "hearts.aria": "{n} lives",
      "q.hint": "Hint",
      "q.gate": "Gate {n} of {total}",
      "q.choiceAria": "Answer choices",
      "q.fillAria": "Typed answer",
      "q.placeholder": "Type your answer...",
      "q.check": "Check",
      "q.reset": "Clear",
      "q.tfAria": "True or false",
      "q.true": "True",
      "q.false": "False",
      "q.findAria": "Sentence. Pick the wrong word",
      "q.slotsAria": "Your sentence",
      "q.bankAria": "Word bank",
      "q.slotHint": "Tap the words below to start.",
      "q.removeAria": "{w}, tap to remove",
      "q.useAll": "Use all the words first.",
      "ins.choice": "Choose the best answer.",
      "ins.tf": "Is this sentence grammatically correct?",
      "ins.type": "Type only the missing part.",
      "ins.order": "Tap the words in order to build the sentence.",
      "ins.find": "Tap the one wrong word.",
      "fb.ok": "Correct! The gate opens.",
      "fb.bad": "Not quite",
      "fb.points": "+{n} points",
      "fb.lost": "You lost 1 life. Read the explanation.",
      "fb.answer": "Correct answer: {a}",
      "fb.next": "Keep going",
      "fb.results": "See results",
      "fb.retry": "Try again later",
      "hint.prefix": "Hint: ",
      "hint.fallback": "Read the sentence slowly and look for the time marker.",
      "hint.none": "No hints left. Buy more in the Shop!",
      "heart.none": "No life items left. Buy more in the Shop!",
      "heart.full": "Lives are already full.",
      "res.stars": "Stars earned",
      "res.win": "Level complete!",
      "res.lose": "Out of lives",
      "res.perfect": "Perfect, no mistakes!",
      "res.good": "Nice! Try again to get 3 stars.",
      "res.loseSub":
        "That's okay. Read the lessons, then try again. The points you earned are kept.",
      "res.gates": "Gates opened",
      "res.mistakes": "Mistakes",
      "res.steps": "Steps",
      "res.earned": "Points from questions & coins",
      "res.bonus": "Star bonus",
      "res.total": "Total points earned",
      "res.next": "Next level",
      "res.retry": "Retry",
      "res.map": "Level map",
      "confirm.leave": "Leave this level? The points you earned are kept.",
      "confirm.reset":
        "Delete all game data (points, characters, stars)? This cannot be undone.",
      "toast.reset": "Game data reset.",
      footer:
        "Labirin GoWill 3 · English Course Project · Topics: Be Going To, Will, Was & Were",
      "rule.plan":
        "This plan was decided before speaking. Formula: am/is/are + going to + V1.",
      "rule.evidence":
        "There is visible evidence now, so the result is almost certain. Use be going to.",
      "rule.spontaneous":
        "This decision is made while speaking, not an old plan. Use will.",
      "rule.offer": "Offering help spontaneously uses will.",
      "rule.promise": "Promises always use will (won't for negatives).",
      "rule.opinion":
        "Only a guess or an opinion, with no real evidence. Use will.",
      "rule.request": "A polite request is made with Will + subject + V1.",
      "rule.formGoing":
        "Be going to: S + am/is/are (+ not) + going to + V1. Question: Am/Is/Are + S + going to + V1?",
      "rule.formWill":
        "Will: S + will (+ not / won't) + V1. Question: Will + S + V1?",
      "rule.pastBe":
        "Past of to be: I / he / she / it = was; you / we / they = were. Plural subjects (my friends, the shoes) = were.",
      "rule.pastTime":
        "Past time words (yesterday, last week, ago, in 2010) call for was/were, not am/is/are.",
      "rule.pastNeg":
        "Past negative: was not (wasn't) and were not (weren't). Put not after was/were.",
      "rule.pastQuestion":
        "Past question: Was/Were + subject + ...? Short answers: Yes, I was. / No, they weren't.",
      "rule.pastThere":
        "There was + singular or uncountable noun; there were + plural noun.",
      "rule.pastTricky":
        "Watch the noun: news, money, information = singular (was). Glasses, jeans, shoes, scissors = plural (were).",
      "rule.tenseMix":
        "Check the time marker: yesterday / last / ago = past (was/were). Tomorrow / next / tonight = future (will / going to).",
      "level.1": "Starter Garden",
      "level.2": "Footpath",
      "level.3": "Little Forest",
      "level.4": "Quiet River",
      "level.5": "Green Hill",
      "level.6": "Silent Valley",
      "level.7": "Misty Cave",
      "level.8": "Stone Tower",
      "level.9": "Sunset Beach",
      "level.10": "Night Market",
      "level.11": "Mirage Desert",
      "level.12": "Shadow Castle",
      "level.13": "Old Harbor",
      "level.14": "Mystery Swamp",
      "level.15": "Time Corridor",
      "level.16": "Forgotten City",
      "level.17": "Ancient Library",
      "level.18": "Ice Mountain",
      "level.19": "Dragon Passage",
      "level.20": "Riddle Peak",
    },
  };

  const LANGS = ["id", "en"];
  let lang = "id";

  function t(key, params) {
    let text = STR[lang] && STR[lang][key];
    if (text === undefined) text = STR.id[key];
    if (text === undefined) return key;
    if (params)
      text = text.replace(/\{(\w+)\}/g, (m, k) =>
        params[k] !== undefined ? params[k] : m,
      );
    return text;
  }

  /* Urutan tingkat. Tambah tingkat baru: isi di TIERS + tambahkan ke TIER_ORDER
     (+ warna .badge--xxx, .tier--xxx di CSS). */
  const TIER_ORDER = ["low", "mid", "high", "expert"];
  const TIERS = { low: {}, mid: {}, high: {}, expert: {} }; // teks tingkat ada di STR: tier.<id>.label / .desc

  /* Topik materi. level.topic memilih soal mana yang keluar di level itu:
     'past'   -> hanya soal was/were
     'future' -> hanya soal be going to / will
     'mix'    -> semua soal pada tingkat itu (past + future + campuran) */
  const TOPICS = { past: {}, future: {}, mix: {} }; // teks topik ada di STR: topic.<id>

  /* Daftar level. vision = radius pandang (0 = tanpa kabut). seed = pola labirin tetap.
     Menambah level: cukup tambah satu baris dengan id berurutan dan seed unik. */
  const LEVELS = [
    {
      id: 1,
      tier: "low",
      topic: "past",
      name: "Taman Awal",
      size: 6,
      gates: 2,
      coins: 4,
      hearts: 5,
      vision: 0,
      seed: 101,
    },
    {
      id: 2,
      tier: "low",
      topic: "future",
      name: "Jalan Setapak",
      size: 7,
      gates: 3,
      coins: 5,
      hearts: 5,
      vision: 0,
      seed: 202,
    },
    {
      id: 3,
      tier: "low",
      topic: "past",
      name: "Hutan Kecil",
      size: 7,
      gates: 3,
      coins: 5,
      hearts: 5,
      vision: 0,
      seed: 303,
    },
    {
      id: 4,
      tier: "low",
      topic: "future",
      name: "Sungai Tenang",
      size: 8,
      gates: 3,
      coins: 6,
      hearts: 5,
      vision: 0,
      seed: 404,
    },
    {
      id: 5,
      tier: "low",
      topic: "mix",
      name: "Bukit Hijau",
      size: 8,
      gates: 4,
      coins: 6,
      hearts: 5,
      vision: 0,
      seed: 505,
    },

    {
      id: 6,
      tier: "mid",
      topic: "past",
      name: "Lembah Sunyi",
      size: 9,
      gates: 3,
      coins: 7,
      hearts: 4,
      vision: 6,
      seed: 606,
    },
    {
      id: 7,
      tier: "mid",
      topic: "future",
      name: "Gua Berkabut",
      size: 9,
      gates: 4,
      coins: 7,
      hearts: 4,
      vision: 5,
      seed: 707,
    },
    {
      id: 8,
      tier: "mid",
      topic: "past",
      name: "Menara Batu",
      size: 10,
      gates: 4,
      coins: 8,
      hearts: 4,
      vision: 5,
      seed: 808,
    },
    {
      id: 9,
      tier: "mid",
      topic: "future",
      name: "Pantai Senja",
      size: 10,
      gates: 4,
      coins: 8,
      hearts: 4,
      vision: 5,
      seed: 909,
    },
    {
      id: 10,
      tier: "mid",
      topic: "mix",
      name: "Pasar Malam",
      size: 10,
      gates: 5,
      coins: 8,
      hearts: 4,
      vision: 4,
      seed: 1010,
    },

    {
      id: 11,
      tier: "high",
      topic: "past",
      name: "Gurun Fatamorgana",
      size: 10,
      gates: 4,
      coins: 8,
      hearts: 3,
      vision: 4,
      seed: 1111,
    },
    {
      id: 12,
      tier: "high",
      topic: "future",
      name: "Kastil Bayangan",
      size: 11,
      gates: 5,
      coins: 9,
      hearts: 3,
      vision: 3,
      seed: 1212,
    },
    {
      id: 13,
      tier: "high",
      topic: "past",
      name: "Pelabuhan Tua",
      size: 11,
      gates: 5,
      coins: 9,
      hearts: 3,
      vision: 3,
      seed: 1313,
    },
    {
      id: 14,
      tier: "high",
      topic: "future",
      name: "Rawa Misterius",
      size: 12,
      gates: 5,
      coins: 10,
      hearts: 3,
      vision: 3,
      seed: 1414,
    },
    {
      id: 15,
      tier: "high",
      topic: "mix",
      name: "Lorong Waktu",
      size: 12,
      gates: 6,
      coins: 10,
      hearts: 3,
      vision: 3,
      seed: 1515,
    },

    {
      id: 16,
      tier: "expert",
      topic: "mix",
      name: "Kota Terlupakan",
      size: 12,
      gates: 5,
      coins: 10,
      hearts: 3,
      vision: 3,
      seed: 1616,
    },
    {
      id: 17,
      tier: "expert",
      topic: "mix",
      name: "Perpustakaan Kuno",
      size: 12,
      gates: 6,
      coins: 11,
      hearts: 3,
      vision: 3,
      seed: 1717,
    },
    {
      id: 18,
      tier: "expert",
      topic: "mix",
      name: "Gunung Es",
      size: 13,
      gates: 6,
      coins: 11,
      hearts: 3,
      vision: 2,
      seed: 1818,
    },
    {
      id: 19,
      tier: "expert",
      topic: "mix",
      name: "Lorong Naga",
      size: 13,
      gates: 7,
      coins: 12,
      hearts: 3,
      vision: 2,
      seed: 1919,
    },
    {
      id: 20,
      tier: "expert",
      topic: "mix",
      name: "Puncak Teka-teki",
      size: 13,
      gates: 7,
      coins: 12,
      hearts: 3,
      vision: 2,
      seed: 2020,
    },
  ];

  /* ---------- 2. BANK SOAL ----------
     Setiap soal dibuat dengan satu baris memakai pembuat soal Q.* di bawah.
     Argumen awal selalu sama: tingkat, topik, kunci aturan (RULES).

     Q.choice(tier, topic, rule, kalimat, [pilihan], jawaban, penjelasan)
     Q.tf    (tier, topic, rule, kalimat, benar?(true/false), penjelasan)
     Q.fill  (tier, topic, rule, kalimat____, [jawaban diterima], penjelasan, [instruksi])
     Q.find  (tier, topic, rule, kalimat, indeksKataSalah(mulai 0), kataBenar, penjelasan)
     Q.order (tier, topic, rule, petunjuk, [kalimat benar], penjelasan)
  ------------------------------------------------ */
  // Kunci aturan untuk petunjuk. Teksnya ada di STR sebagai rule.<kunci>.
  const RULE_KEYS = [
    "plan",
    "evidence",
    "spontaneous",
    "offer",
    "promise",
    "opinion",
    "request",
    "formGoing",
    "formWill",
    "pastBe",
    "pastTime",
    "pastNeg",
    "pastQuestion",
    "pastThere",
    "pastTricky",
    "tenseMix",
  ];

  const Q = {
    choice: (tier, topic, rule, q, options, answer, explain) => ({
      tier,
      topic,
      rule,
      type: "choice",
      q,
      options,
      answer,
      explain,
    }),
    tf: (tier, topic, rule, q, answer, explain) => ({
      tier,
      topic,
      rule,
      type: "tf",
      q,
      answer,
      explain,
    }),
    fill: (tier, topic, rule, q, answer, explain, instruction) => ({
      tier,
      topic,
      rule,
      type: "type",
      q,
      answer,
      explain,
      instruction,
    }),
    find: (tier, topic, rule, sentence, wrong, fix, explain) => ({
      tier,
      topic,
      rule,
      type: "find",
      q: "Which word is incorrect?",
      sentence,
      wrong,
      fix,
      explain,
    }),
    order: (tier, topic, rule, q, answer, explain) => ({
      tier,
      topic,
      rule,
      type: "order",
      q,
      answer,
      explain,
    }),
  };

  const QUESTIONS = [
    /* ================= RENDAH ================= */
    // --- Was / Were ---
    Q.choice(
      "low",
      "past",
      "pastBe",
      "I ____ at home yesterday.",
      ["was", "were", "am"],
      "was",
      "Subjek 'I' di masa lampau memakai was. Kata 'yesterday' menandakan masa lampau.",
    ),
    Q.choice(
      "low",
      "past",
      "pastBe",
      "They ____ in Bali last week.",
      ["were", "was", "are"],
      "were",
      "Subjek 'they' memakai were. 'Last week' menandakan masa lampau.",
    ),
    Q.choice(
      "low",
      "past",
      "pastBe",
      "She ____ very tired last night.",
      ["was", "were", "is"],
      "was",
      "Subjek 'she' memakai was. 'Last night' menandakan masa lampau.",
    ),
    Q.choice(
      "low",
      "past",
      "pastTime",
      "We ____ at the cinema two hours ago.",
      ["were", "was", "are"],
      "were",
      "'Two hours ago' berarti masa lampau. Subjek 'we' memakai were.",
    ),
    Q.choice(
      "low",
      "past",
      "pastBe",
      "My father ____ a teacher in 2010.",
      ["was", "were", "is"],
      "was",
      "'My father' sama dengan 'he', jadi memakai was. Tahun 2010 sudah lampau.",
    ),
    Q.choice(
      "low",
      "past",
      "pastBe",
      "The shoes ____ very cheap yesterday.",
      ["were", "was", "is"],
      "were",
      "'The shoes' adalah jamak (they), jadi memakai were.",
    ),
    Q.choice(
      "low",
      "past",
      "pastBe",
      "You ____ late for school yesterday.",
      ["were", "was", "are"],
      "were",
      "Subjek 'you' selalu memakai were di masa lampau, baik tunggal maupun jamak.",
    ),
    Q.choice(
      "low",
      "past",
      "pastBe",
      "Last year, I ____ ten years old.",
      ["was", "were", "am"],
      "was",
      "'Last year' berarti lampau. Subjek 'I' memakai was.",
    ),
    Q.tf(
      "low",
      "past",
      "pastBe",
      "He were at the library last Sunday.",
      false,
      "Salah. Subjek 'he' memakai was, jadi yang benar: He was at the library last Sunday.",
    ),
    Q.tf(
      "low",
      "past",
      "pastBe",
      "It was cold yesterday.",
      true,
      "Benar. 'It' memakai was dan 'yesterday' menandakan masa lampau.",
    ),
    Q.tf(
      "low",
      "past",
      "pastBe",
      "Tom and Ann was at school yesterday.",
      false,
      "Salah. 'Tom and Ann' berarti dua orang (they), jadi memakai were.",
    ),
    Q.find(
      "low",
      "past",
      "pastBe",
      "My friends was in the park last Sunday.",
      2,
      "were",
      "'My friends' jamak, sehingga memakai were, bukan was.",
    ),
    Q.order(
      "low",
      "past",
      "pastBe",
      "Susun: Kemarin kami ada di rumah nenek.",
      [
        "We were at grandma's house yesterday.",
        "Yesterday we were at grandma's house.",
      ],
      "Subjek 'we' memakai were. Keterangan waktu 'yesterday' boleh di depan atau di belakang.",
    ),
    Q.fill(
      "low",
      "past",
      "pastBe",
      "My cat ____ (be) under the bed an hour ago.",
      ["was"],
      "'My cat' sama dengan 'it', jadi memakai was.",
    ),

    // --- Be going to / Will ---
    Q.choice(
      "low",
      "future",
      "evidence",
      "Look at the dark clouds! It ____ rain.",
      ["is going to", "will", "am going to"],
      "is going to",
      "Ada bukti nyata (awan gelap), jadi pakai be going to. Subjek 'it' memakai 'is'.",
    ),
    Q.choice(
      "low",
      "future",
      "spontaneous",
      "The phone is ringing. I ____ answer it.",
      ["will", "am going to", "are going to"],
      "will",
      "Keputusan diambil spontan saat telepon berdering, jadi pakai will.",
    ),
    Q.choice(
      "low",
      "future",
      "plan",
      "We ____ visit our grandma next week. We have bought the tickets.",
      ["are going to", "is going to", "will"],
      "are going to",
      "Tiket sudah dibeli, berarti rencana matang. Subjek 'we' memakai 'are going to'.",
    ),
    Q.choice(
      "low",
      "future",
      "promise",
      "I promise I ____ help you.",
      ["will", "am going to", "is going to"],
      "will",
      "Kata 'promise' menunjukkan janji, dan janji memakai will.",
    ),
    Q.choice(
      "low",
      "future",
      "plan",
      "She ____ study medicine. She has already decided.",
      ["is going to", "will", "are going to"],
      "is going to",
      "'Already decided' berarti rencana. Subjek 'she' memakai 'is going to'.",
    ),
    Q.choice(
      "low",
      "future",
      "spontaneous",
      "It is hot in here. I ____ open the window.",
      ["will", "am going to", "is going to"],
      "will",
      "Keputusan spontan saat merasa panas, jadi pakai will.",
    ),
    Q.choice(
      "low",
      "future",
      "evidence",
      "Be careful! You ____ fall.",
      ["are going to", "is going to", "am going to"],
      "are going to",
      "Bahaya terlihat sekarang (bukti). Subjek 'you' memakai 'are going to'.",
    ),
    Q.choice(
      "low",
      "future",
      "opinion",
      "I think it ____ be sunny tomorrow.",
      ["will", "are going to", "am going to"],
      "will",
      "'I think' menandakan pendapat tanpa bukti pasti, jadi pakai will.",
    ),
    Q.choice(
      "low",
      "future",
      "plan",
      "Tonight I ____ watch a movie. I have bought the tickets.",
      ["am going to", "will", "is going to"],
      "am going to",
      "Tiket sudah dibeli, itu rencana. Subjek 'I' memakai 'am going to'.",
    ),
    Q.choice(
      "low",
      "future",
      "offer",
      "A: I am hungry. B: I ____ make you a sandwich.",
      ["will", "am going to", "are going to"],
      "will",
      "B menawarkan bantuan spontan saat itu juga, jadi pakai will.",
    ),
    Q.choice(
      "low",
      "future",
      "promise",
      "Don't worry. I ____ tell anyone your secret.",
      ["won't", "isn't going to", "am going to"],
      "won't",
      "Janji negatif memakai won't (will not).",
    ),
    Q.tf(
      "low",
      "future",
      "formWill",
      "She will goes to school tomorrow.",
      false,
      "Salah. Setelah will selalu kata kerja bentuk dasar: She will go to school tomorrow.",
    ),
    Q.tf(
      "low",
      "future",
      "formGoing",
      "I am going to buy a new phone next week.",
      true,
      "Benar. Rumusnya am + going to + V1 (buy).",
    ),
    Q.tf(
      "low",
      "future",
      "formGoing",
      "We is going to visit Bali next month.",
      false,
      "Salah. Subjek 'we' memakai are: We are going to visit Bali next month.",
    ),
    Q.find(
      "low",
      "future",
      "formGoing",
      "He are going to visit his uncle tomorrow.",
      1,
      "is",
      "Subjek 'he' memakai is, bukan are.",
    ),
    Q.find(
      "low",
      "future",
      "formGoing",
      "My sister is going to studies English tonight.",
      5,
      "study",
      "Setelah going to selalu kata kerja bentuk dasar (study), tanpa -s atau -es.",
    ),
    Q.order(
      "low",
      "future",
      "formWill",
      "Susun: Besok aku akan mengunjungi nenekku.",
      [
        "Tomorrow I will visit my grandma.",
        "I will visit my grandma tomorrow.",
      ],
      "Pola will: S + will + V1. Keterangan waktu boleh di depan atau di belakang.",
    ),
    Q.order(
      "low",
      "future",
      "formGoing",
      "Susun: Mereka akan bermain sepak bola.",
      ["They are going to play football."],
      "Pola be going to: They + are + going to + play.",
    ),
    Q.fill(
      "low",
      "future",
      "plan",
      "My sister has a plan. She ____ (study) abroad.",
      ["is going to study", "'s going to study"],
      "'Has a plan' berarti rencana. Subjek 'she' memakai is going to + study.",
    ),

    // --- Campuran ---
    Q.choice(
      "low",
      "mix",
      "tenseMix",
      "Which sentence is about the PAST?",
      [
        "I am going to swim tomorrow.",
        "I was at the pool yesterday.",
        "I will swim tonight.",
      ],
      "I was at the pool yesterday.",
      "'Was' dan 'yesterday' menunjukkan masa lampau. Dua kalimat lain membicarakan masa depan.",
    ),
    Q.choice(
      "low",
      "mix",
      "tenseMix",
      "Which sentence is about the FUTURE?",
      ["She was at home.", "We were happy.", "They will come tomorrow."],
      "They will come tomorrow.",
      "'Will' dan 'tomorrow' menunjukkan masa depan. Dua kalimat lain memakai was/were (lampau).",
    ),

    /* ================= MENENGAH ================= */
    // --- Was / Were ---
    Q.choice(
      "mid",
      "past",
      "pastNeg",
      "She ____ at school yesterday. She was ill.",
      ["wasn't", "weren't", "isn't"],
      "wasn't",
      "Sakit berarti tidak masuk sekolah. Negatif 'she' di masa lampau adalah wasn't (was not).",
    ),
    Q.choice(
      "mid",
      "past",
      "pastQuestion",
      "____ you at home last night?",
      ["Were", "Was", "Are", "Did"],
      "Were",
      "Tanya masa lampau dengan 'you': Were + you + ...? Tidak memakai did.",
    ),
    Q.choice(
      "mid",
      "past",
      "pastThere",
      "There ____ a lot of people at the concert last night.",
      ["were", "was", "are"],
      "were",
      "'A lot of people' jamak, jadi there were.",
    ),
    Q.choice(
      "mid",
      "past",
      "pastThere",
      "There ____ a big tree in front of our old house.",
      ["was", "were", "is"],
      "was",
      "'A big tree' tunggal dan kejadiannya dulu ('old house'), jadi there was.",
    ),
    Q.choice(
      "mid",
      "past",
      "pastQuestion",
      "A: Was the film interesting? B: No, it ____.",
      ["wasn't", "weren't", "isn't", "didn't"],
      "wasn't",
      "Jawaban singkat mengulang was: No, it wasn't.",
    ),
    Q.choice(
      "mid",
      "past",
      "pastBe",
      "My parents ____ born in Medan.",
      ["were", "was", "are"],
      "were",
      "'My parents' jamak (they), jadi were born.",
    ),
    Q.choice(
      "mid",
      "past",
      "pastQuestion",
      "Where ____ you yesterday afternoon?",
      ["were", "was", "are", "did"],
      "were",
      "Pertanyaan masa lampau dengan 'you': Where + were + you?",
    ),
    Q.choice(
      "mid",
      "past",
      "pastNeg",
      "Which sentence is correct?",
      [
        "The students was not in the classroom.",
        "The students were not in the classroom.",
        "The students did not were in the classroom.",
        "The students not were in the classroom.",
      ],
      "The students were not in the classroom.",
      "'The students' jamak, jadi were. Negatifnya: were + not, tanpa did.",
    ),
    Q.choice(
      "mid",
      "past",
      "pastThere",
      "Was there any milk in the fridge? Yes, there ____.",
      ["was", "were", "is"],
      "was",
      "Jawaban singkat mengulang bentuk pertanyaan: Yes, there was.",
    ),
    Q.tf(
      "mid",
      "past",
      "pastQuestion",
      "Was they at the mall yesterday?",
      false,
      "Salah. Subjek 'they' memakai were: Were they at the mall yesterday?",
    ),
    Q.tf(
      "mid",
      "past",
      "pastNeg",
      "I wasn't at home last Friday.",
      true,
      "Benar. Negatif 'I' di masa lampau adalah wasn't.",
    ),
    Q.find(
      "mid",
      "past",
      "pastNeg",
      "We wasn't ready for the test yesterday.",
      1,
      "weren't",
      "Subjek 'we' memakai were, jadi negatifnya weren't.",
    ),
    Q.order(
      "mid",
      "past",
      "pastQuestion",
      "Susun pertanyaan: Di mana kamu semalam?",
      ["Where were you last night?"],
      "Pola tanya: kata tanya + were + you + keterangan waktu.",
    ),
    Q.fill(
      "mid",
      "past",
      "pastQuestion",
      "A: Were you at the party? B: Yes, I ____.",
      ["was"],
      "Jawaban singkat untuk 'I' adalah 'Yes, I was.'",
      "Ketik jawaban singkat yang tepat.",
    ),
    Q.fill(
      "mid",
      "past",
      "pastNeg",
      "The keys ____ (not / be) on the table an hour ago.",
      ["weren't", "were not"],
      "'The keys' jamak, jadi negatifnya weren't (were not).",
    ),

    // --- Be going to / Will ---
    Q.choice(
      "mid",
      "future",
      "formGoing",
      "____ you going to join the English club?",
      ["Are", "Is", "Do", "Will"],
      "Are",
      "Kalimat tanya be going to: Are + you + going to + V1?",
    ),
    Q.choice(
      "mid",
      "future",
      "formGoing",
      "He ____ going to take the exam. He is too sick.",
      ["isn't", "won't", "doesn't", "aren't"],
      "isn't",
      "Negatif be going to memakai to be + not. Untuk 'he' menjadi 'isn't going to'.",
    ),
    Q.choice(
      "mid",
      "future",
      "spontaneous",
      "A: The printer isn't working. B: Really? I ____ fix it.",
      ["will", "am going to", "is going to", "going to"],
      "will",
      "B baru tahu dan langsung menawarkan bantuan, itu keputusan spontan. Pakai will.",
    ),
    Q.choice(
      "mid",
      "future",
      "plan",
      "I have decided: I ____ start a diet next Monday.",
      ["am going to", "will", "is going to", "are going to"],
      "am going to",
      "'I have decided' menandakan rencana yang sudah dibuat. Subjek 'I' memakai 'am going to'.",
    ),
    Q.choice(
      "mid",
      "future",
      "evidence",
      "Look at the traffic! We ____ be late.",
      ["are going to", "are go to", "is going to", "am going to"],
      "are going to",
      "Kemacetan adalah bukti nyata. Subjek 'we' memakai 'are going to'.",
    ),
    Q.choice(
      "mid",
      "future",
      "opinion",
      "I think my team ____ win the final.",
      ["will", "are going to", "am going to", "going to"],
      "will",
      "'I think' menandakan opini tanpa bukti, jadi pakai will.",
    ),
    Q.choice(
      "mid",
      "future",
      "request",
      "____ you please pass me the salt?",
      ["Will", "Going to", "Is", "Does"],
      "Will",
      "Permintaan sopan memakai Will + subjek + V1.",
    ),
    Q.choice(
      "mid",
      "future",
      "formGoing",
      "Which sentence is correct?",
      [
        "She will to travel to Japan.",
        "She is going to travels to Japan.",
        "She is going to travel to Japan.",
        "She going to travel to Japan.",
      ],
      "She is going to travel to Japan.",
      "Rumusnya is + going to + V1 (kata kerja bentuk dasar, tanpa -s).",
    ),
    Q.choice(
      "mid",
      "future",
      "plan",
      "Sorry, I can't come tonight. I ____ meet my cousin; we planned it last week.",
      ["am going to", "will", "is going to", "are going to"],
      "am going to",
      "'Planned it last week' berarti sudah direncanakan. Subjek 'I' memakai 'am going to'.",
    ),
    Q.choice(
      "mid",
      "future",
      "formGoing",
      "What ____ you going to do this weekend?",
      ["are", "will", "do", "is"],
      "are",
      "Setelah 'you' dan sebelum 'going to' harus ada 'are'.",
    ),
    Q.choice(
      "mid",
      "future",
      "request",
      "Which sentence is correct?",
      [
        "Will you helping me?",
        "Will you help me?",
        "Are you help me?",
        "Do you will help me?",
      ],
      "Will you help me?",
      "Setelah will selalu kata kerja bentuk dasar: Will + you + help?",
    ),
    Q.choice(
      "mid",
      "future",
      "evidence",
      "The sky is black and the wind is strong. A storm ____ hit the town.",
      ["is going to", "will to", "are going to", "going"],
      "is going to",
      "Langit hitam dan angin kencang adalah bukti. Subjek 'a storm' memakai 'is going to'.",
    ),
    Q.choice(
      "mid",
      "future",
      "plan",
      "My parents ____ buy a new car. They have saved money for two years.",
      ["are going to", "is going to", "will to", "am going to"],
      "are going to",
      "Menabung dua tahun menunjukkan rencana. Subjek 'my parents' memakai 'are going to'.",
    ),
    Q.tf(
      "mid",
      "future",
      "request",
      "Will you to help me?",
      false,
      "Salah. Setelah will tidak boleh ada 'to': Will you help me?",
    ),
    Q.tf(
      "mid",
      "future",
      "formGoing",
      "She is not going to come tonight.",
      true,
      "Benar. Negatif be going to: is + not + going to + V1.",
    ),
    Q.find(
      "mid",
      "future",
      "formGoing",
      "Are you going to joins the club?",
      4,
      "join",
      "Setelah going to selalu kata kerja bentuk dasar: join.",
    ),
    Q.order(
      "mid",
      "future",
      "formGoing",
      "Susun pertanyaan: Apa yang akan kamu lakukan besok?",
      ["What are you going to do tomorrow?"],
      "Pola tanya: kata tanya + are + you + going to + V1 + keterangan waktu.",
    ),
    Q.order(
      "mid",
      "future",
      "formWill",
      "Susun: Dia tidak akan terlambat malam ini.",
      ["She won't be late tonight."],
      "Negatif will adalah won't + V1 (be).",
    ),
    Q.fill(
      "mid",
      "future",
      "formGoing",
      "A: Is she going to join us? B: No, she ____.",
      ["isn't", "is not"],
      "Jawaban singkat negatif untuk 'she' adalah isn't (is not).",
      "Ketik jawaban singkat yang tepat.",
    ),

    // --- Campuran ---
    Q.tf(
      "mid",
      "mix",
      "tenseMix",
      "Yesterday, she will be at home.",
      false,
      "Salah. 'Yesterday' menandakan masa lampau, jadi: Yesterday, she was at home.",
    ),
    Q.find(
      "mid",
      "mix",
      "tenseMix",
      "Last night we are at the cinema.",
      2,
      "were",
      "'Last night' berarti lampau, jadi 'we' memakai were.",
    ),

    /* ================= TINGGI ================= */
    // --- Was / Were ---
    Q.choice(
      "high",
      "past",
      "pastTricky",
      "The news ____ shocking yesterday.",
      ["was", "were", "are"],
      "was",
      "'News' terlihat jamak karena berakhiran -s, tetapi sebenarnya tunggal, jadi was.",
    ),
    Q.choice(
      "high",
      "past",
      "pastTricky",
      "My glasses ____ on the desk, but now they are gone.",
      ["were", "was", "are"],
      "were",
      "'Glasses' (kacamata) selalu jamak, jadi were.",
    ),
    Q.choice(
      "high",
      "past",
      "pastBe",
      "Tom and I ____ best friends in elementary school.",
      ["were", "was", "are"],
      "were",
      "'Tom and I' berarti 'we', jadi were.",
    ),
    Q.choice(
      "high",
      "past",
      "pastQuestion",
      "How old ____ you when you started school?",
      ["were", "was", "are"],
      "were",
      "Pertanyaan masa lampau dengan 'you': How old + were + you?",
    ),
    Q.choice(
      "high",
      "past",
      "pastQuestion",
      "A: ____ it difficult to find the house? B: No, it was easy.",
      ["Was", "Were", "Is", "Did"],
      "Was",
      "Tanya masa lampau dengan 'it': Was + it + ...?",
    ),
    Q.choice(
      "high",
      "past",
      "pastNeg",
      "The children ____ not at school because it was a holiday.",
      ["were", "was", "is"],
      "were",
      "'The children' jamak, jadi were not.",
    ),
    Q.choice(
      "high",
      "past",
      "pastThere",
      "Which sentence is NOT correct?",
      [
        "There was a cat on the roof.",
        "There were two cats on the roof.",
        "There was two cats on the roof.",
        "There were no cats on the roof.",
      ],
      "There was two cats on the roof.",
      "'Two cats' jamak, jadi harus there were. Kalimat 'There was two cats' salah.",
    ),
    Q.choice(
      "high",
      "past",
      "pastQuestion",
      "Which sentence is correct?",
      [
        "Was your parents at home yesterday?",
        "Were your parents at home yesterday?",
        "Did your parents were at home yesterday?",
        "Are your parents at home yesterday?",
      ],
      "Were your parents at home yesterday?",
      "'Your parents' jamak, jadi Were. Tidak memakai did, dan 'yesterday' berarti lampau.",
    ),
    Q.tf(
      "high",
      "past",
      "pastTricky",
      "The money was in the drawer last night.",
      true,
      "Benar. 'Money' adalah kata benda tak terhitung, jadi memakai was.",
    ),
    Q.tf(
      "high",
      "past",
      "pastTricky",
      "My jeans was dirty after the game.",
      false,
      "Salah. 'Jeans' selalu jamak: My jeans were dirty after the game.",
    ),
    Q.find(
      "high",
      "past",
      "pastThere",
      "There was three students in the library yesterday.",
      1,
      "were",
      "'Three students' jamak, jadi there were.",
    ),
    Q.find(
      "high",
      "past",
      "pastTricky",
      "Where was your keys yesterday?",
      1,
      "were",
      "'Your keys' jamak, jadi Where were your keys yesterday?",
    ),
    Q.order(
      "high",
      "past",
      "pastQuestion",
      "Susun pertanyaan: Mengapa kamu tidak hadir kemarin?",
      ["Why were you absent yesterday?"],
      "Pola tanya: kata tanya + were + you + kata sifat + keterangan waktu.",
    ),
    Q.fill(
      "high",
      "past",
      "pastBe",
      "When I was a child, my grandparents ____ (be) farmers.",
      ["were"],
      "'My grandparents' jamak, jadi were.",
    ),
    Q.fill(
      "high",
      "past",
      "pastNeg",
      "Yesterday the weather ____ (not / be) good, so we stayed home.",
      ["wasn't", "was not"],
      "'The weather' tunggal, jadi negatifnya wasn't (was not).",
    ),
    Q.fill(
      "high",
      "past",
      "pastQuestion",
      "Ubah menjadi kalimat tanya: She was at the party.",
      ["was she at the party"],
      "Pindahkan 'was' ke depan: Was she at the party?",
      "Tulis kalimat tanya lengkap.",
    ),
    Q.fill(
      "high",
      "past",
      "pastNeg",
      "Ubah menjadi negatif: They were late.",
      ["they weren't late", "they were not late"],
      "Tambahkan not setelah were: They were not (weren't) late.",
      "Tulis kalimat negatif lengkap.",
    ),

    // --- Be going to / Will ---
    Q.choice(
      "high",
      "future",
      "plan",
      "A: Why are you carrying that paint? B: I ____ paint my bedroom.",
      ["am going to", "will", "shall to", "am will"],
      "am going to",
      "B sudah membawa cat, artinya rencana sudah dibuat sebelumnya. Pakai am going to.",
    ),
    Q.choice(
      "high",
      "future",
      "promise",
      "Which sentence is a promise?",
      [
        "I'm going to visit my aunt.",
        "I won't be late again, I promise.",
        "It's going to rain soon.",
        "We are going to move house.",
      ],
      "I won't be late again, I promise.",
      "Kata 'promise' dan won't menunjukkan janji. Janji memakai will / won't.",
    ),
    Q.choice(
      "high",
      "future",
      "spontaneous",
      "Which sentence shows a spontaneous decision?",
      [
        "I'm going to buy a new bike next week.",
        "I'll take the red one, please.",
        "We're going to move to Jakarta.",
        "She is going to visit her aunt.",
      ],
      "I'll take the red one, please.",
      "Memilih barang saat itu juga adalah keputusan spontan, jadi pakai will ('ll).",
    ),
    Q.choice(
      "high",
      "future",
      "evidence",
      "Which sentence shows a prediction with evidence?",
      [
        "I think it will be a great year.",
        "He has a high fever. He is going to be sick.",
        "Maybe they will come.",
        "I promise I will write.",
      ],
      "He has a high fever. He is going to be sick.",
      "Demam tinggi adalah bukti yang terlihat, jadi prediksinya memakai be going to.",
    ),
    Q.choice(
      "high",
      "future",
      "offer",
      'A: "I have no money for lunch." B: "____"',
      [
        "Don't worry. I'll buy you lunch.",
        "Don't worry. I buying you lunch.",
        "Don't worry. I'm going buy you lunch.",
        "Don't worry. I'll to buy you lunch.",
      ],
      "Don't worry. I'll buy you lunch.",
      "Tawaran spontan: I'll + V1. Tidak ada 'to' setelah will.",
    ),
    Q.choice(
      "high",
      "future",
      "formWill",
      "Which sentence is NOT correct?",
      [
        "They aren't going to come.",
        "He won't be late.",
        "She isn't will go.",
        "I'm not going to cry.",
      ],
      "She isn't will go.",
      "'Isn't will' salah. Negatif will adalah will not / won't, tanpa to be.",
    ),
    Q.choice(
      "high",
      "future",
      "plan",
      "Which sentence is a plan made BEFORE speaking?",
      [
        "Wait, I'll call a taxi.",
        "I'm going to study abroad. I have applied for a scholarship.",
        "Oh no, I'll open the window.",
        "Okay, I'll have the soup.",
      ],
      "I'm going to study abroad. I have applied for a scholarship.",
      "Sudah mendaftar beasiswa berarti rencana lama. Tiga kalimat lain adalah keputusan spontan.",
    ),
    Q.choice(
      "high",
      "future",
      "formGoing",
      "Which question is correct?",
      [
        "Are you going to attend the meeting?",
        "Do you going to attend the meeting?",
        "Will you going to attend the meeting?",
        "Is you going to attend the meeting?",
      ],
      "Are you going to attend the meeting?",
      "Tanya be going to: Are + you + going to + V1? Subjek 'you' memakai 'are'.",
    ),
    Q.tf(
      "high",
      "future",
      "formGoing",
      "She is going to travels to Japan next month.",
      false,
      "Salah. Setelah going to dipakai bentuk dasar: She is going to travel to Japan.",
    ),
    Q.tf(
      "high",
      "future",
      "formGoing",
      "They aren't going to attend the meeting.",
      true,
      "Benar. Negatif be going to: are + not (aren't) + going to + V1.",
    ),
    Q.find(
      "high",
      "future",
      "formGoing",
      "We are going to visits our grandparents tomorrow.",
      4,
      "visit",
      "Setelah going to dipakai kata kerja bentuk dasar: visit.",
    ),
    Q.find(
      "high",
      "future",
      "formWill",
      "I think she will loves the gift.",
      4,
      "love",
      "Setelah will dipakai kata kerja bentuk dasar: will love.",
    ),
    Q.order(
      "high",
      "future",
      "formGoing",
      "Susun pertanyaan: Apakah mereka akan pindah ke Bandung tahun depan?",
      ["Are they going to move to Bandung next year?"],
      "Pola tanya: Are + they + going to + move + tempat + waktu.",
    ),
    Q.order(
      "high",
      "future",
      "promise",
      "Susun: Aku berjanji tidak akan memberi tahu siapa pun.",
      ["I promise I won't tell anyone."],
      "Janji memakai will / won't + V1.",
    ),
    Q.fill(
      "high",
      "future",
      "evidence",
      "Look at that boy on the roof! He ____ (fall).",
      ["is going to fall", "'s going to fall"],
      "Ada bukti nyata. Bentuknya: is going to + fall.",
    ),
    Q.fill(
      "high",
      "future",
      "offer",
      "A: I don't have a pen. B: Wait, I ____ (lend) you mine.",
      ["will lend", "'ll lend"],
      "Tawaran spontan memakai will + lend.",
    ),
    Q.fill(
      "high",
      "future",
      "plan",
      "We have already chosen the date. We ____ (get married) in June.",
      ["are going to get married", "'re going to get married"],
      "Tanggal sudah dipilih, jadi rencana. Subjek 'we' memakai are going to + get married.",
    ),
    Q.fill(
      "high",
      "future",
      "formWill",
      "I am sure you ____ (not / regret) it.",
      ["won't regret", "will not regret"],
      "Keyakinan atau opini memakai will. Negatifnya won't (will not) + regret.",
    ),
    Q.fill(
      "high",
      "future",
      "formGoing",
      "Ubah menjadi kalimat tanya: She is going to sing tonight.",
      ["is she going to sing tonight"],
      "Pindahkan 'is' ke depan: Is she going to sing tonight?",
      "Tulis kalimat tanya lengkap.",
    ),
    Q.fill(
      "high",
      "future",
      "formGoing",
      "I am so tired. I ____ (not / go) to the party. I have decided to stay home.",
      ["am not going to go", "'m not going to go"],
      "'Have decided' berarti rencana. Negatifnya: am not going to + go.",
    ),
    Q.fill(
      "high",
      "future",
      "opinion",
      "Maybe the exam ____ (be) easy.",
      ["will be", "'ll be"],
      "'Maybe' menandakan dugaan tanpa bukti, jadi will + be.",
    ),

    // --- Campuran ---
    Q.choice(
      "high",
      "mix",
      "tenseMix",
      "A: Where were you yesterday? B: I ____ at the dentist. I'm going to go again next week.",
      ["was", "were", "will be"],
      "was",
      "Pertanyaannya tentang kemarin (lampau) dan subjeknya 'I', jadi was.",
    ),
    Q.order(
      "high",
      "mix",
      "tenseMix",
      "Susun: Tahun lalu aku di Bali, dan tahun depan aku akan di Lombok.",
      ["Last year I was in Bali, and next year I will be in Lombok."],
      "'Last year' memakai was (lampau), 'next year' memakai will be (masa depan).",
    ),

    /* ================= AHLI ================= */
    Q.choice(
      "expert",
      "mix",
      "tenseMix",
      "Last week we ____ in Yogyakarta. Next week we are going to visit Bandung.",
      ["were", "was", "are going to be"],
      "were",
      "'Last week' berarti lampau dan subjek 'we' memakai were.",
    ),
    Q.choice(
      "expert",
      "mix",
      "tenseMix",
      "Tom ____ absent yesterday, but he says he will come tomorrow.",
      ["was", "were", "will be"],
      "was",
      "'Yesterday' berarti lampau dan 'Tom' sama dengan 'he', jadi was.",
    ),
    Q.choice(
      "expert",
      "mix",
      "tenseMix",
      "A: Where were you last night? B: I ____ at my aunt's house.",
      ["was", "were", "will be", "am going to be"],
      "was",
      "Pertanyaan A tentang semalam (lampau), jawaban dengan subjek 'I' memakai was.",
    ),
    Q.choice(
      "expert",
      "mix",
      "formWill",
      "A: Where will you ____ tomorrow evening? B: I'm going to be at home.",
      ["be", "was", "were", "are"],
      "be",
      "Setelah will selalu kata kerja bentuk dasar. Bentuk dasar dari to be adalah be.",
    ),
    Q.choice(
      "expert",
      "mix",
      "tenseMix",
      "Which sentence is about the PAST?",
      [
        "It is going to be cold tomorrow.",
        "It was cold yesterday.",
        "It will be cold tonight.",
        "I am going to be cold.",
      ],
      "It was cold yesterday.",
      "Hanya kalimat kedua yang memakai was dan 'yesterday' (lampau).",
    ),
    Q.choice(
      "expert",
      "mix",
      "tenseMix",
      "Which sentence is about the FUTURE?",
      [
        "They were in Paris last year.",
        "Her sister was a nurse.",
        "We were not at home.",
        "The weather will be nice tomorrow.",
      ],
      "The weather will be nice tomorrow.",
      "Hanya kalimat terakhir yang memakai will dan 'tomorrow' (masa depan).",
    ),
    Q.choice(
      "expert",
      "mix",
      "tenseMix",
      "Which sentence is correct?",
      [
        "I was going to the party tomorrow.",
        "I am going to the party yesterday.",
        "I will be at the party tomorrow.",
        "I will was at the party tomorrow.",
      ],
      "I will be at the party tomorrow.",
      "Will + be untuk masa depan. Setelah will tidak boleh was.",
    ),
    Q.choice(
      "expert",
      "mix",
      "tenseMix",
      "She ____ at the airport an hour ago, and her plane is going to leave soon.",
      ["was", "were", "will be"],
      "was",
      "'An hour ago' berarti lampau, subjek 'she' memakai was.",
    ),
    Q.choice(
      "expert",
      "mix",
      "tenseMix",
      "The tickets ____ expensive last year, but I think they will be cheaper next year.",
      ["were", "was", "are going to be"],
      "were",
      "'Last year' berarti lampau. 'The tickets' jamak, jadi were.",
    ),
    Q.choice(
      "expert",
      "mix",
      "tenseMix",
      "Which sentence has a mistake?",
      [
        "We were not ready yesterday.",
        "She isn't going to come tomorrow.",
        "They was at the cinema last night.",
        "He will be here soon.",
      ],
      "They was at the cinema last night.",
      "'They' memakai were, bukan was.",
    ),
    Q.tf(
      "expert",
      "mix",
      "tenseMix",
      "Last month, my brother were in Japan.",
      false,
      "Salah. 'My brother' sama dengan 'he', jadi was: Last month, my brother was in Japan.",
    ),
    Q.tf(
      "expert",
      "mix",
      "tenseMix",
      "Tomorrow it will be sunny.",
      true,
      "Benar. 'Tomorrow' dan will be menunjukkan masa depan.",
    ),
    Q.find(
      "expert",
      "mix",
      "tenseMix",
      "Yesterday we are at the museum.",
      2,
      "were",
      "'Yesterday' berarti lampau, jadi 'we' memakai were.",
    ),
    Q.find(
      "expert",
      "mix",
      "formWill",
      "Tomorrow he will goes to the market.",
      3,
      "go",
      "Setelah will dipakai bentuk dasar: will go.",
    ),
    Q.order(
      "expert",
      "mix",
      "tenseMix",
      "Susun: Kemarin cerah, tetapi besok akan hujan.",
      ["Yesterday it was sunny, but tomorrow it will rain."],
      "'Yesterday' memakai was, 'tomorrow' memakai will + V1.",
    ),
    Q.order(
      "expert",
      "mix",
      "pastQuestion",
      "Susun pertanyaan: Di mana orang tuamu hari Minggu lalu?",
      ["Where were your parents last Sunday?"],
      "'Your parents' jamak, jadi were. Pola: kata tanya + were + subjek.",
    ),
    Q.order(
      "expert",
      "mix",
      "formGoing",
      "Susun pertanyaan: Siapa yang akan membantu kita besok?",
      ["Who is going to help us tomorrow?"],
      "'Who' sebagai subjek memakai is: Who is going to + V1?",
    ),
    Q.order(
      "expert",
      "mix",
      "pastThere",
      "Susun: Kemarin tidak ada tempat duduk di bus.",
      ["There weren't any seats on the bus yesterday."],
      "'Seats' jamak, jadi there weren't.",
    ),
    Q.fill(
      "expert",
      "mix",
      "pastBe",
      "They are in the library now. Yesterday, they ____ in the library.",
      ["were"],
      "Ubah ke masa lampau: are menjadi were.",
    ),
    Q.fill(
      "expert",
      "mix",
      "formWill",
      "Yesterday she was at home. Tomorrow she ____ at home.",
      ["will be", "'ll be"],
      "Masa depan memakai will + be.",
      "Ketik bentuk masa depan dengan will.",
    ),
    Q.fill(
      "expert",
      "mix",
      "pastNeg",
      "Ubah menjadi negatif: There was a bus at the station.",
      [
        "there wasn't a bus at the station",
        "there was not a bus at the station",
      ],
      "Tambahkan not setelah was: There wasn't a bus at the station.",
      "Tulis kalimat negatif lengkap.",
    ),
    Q.fill(
      "expert",
      "mix",
      "evidence",
      "Look at the sky. It is so dark! It ____ (rain) soon.",
      ["is going to rain", "'s going to rain"],
      "Langit gelap adalah bukti, jadi is going to + rain.",
    ),
    Q.fill(
      "expert",
      "mix",
      "spontaneous",
      "Oh no, I forgot my wallet! I ____ (go) back and get it.",
      ["will go", "'ll go"],
      "Keputusan spontan saat itu juga memakai will + go.",
    ),
    Q.fill(
      "expert",
      "mix",
      "pastQuestion",
      "Ubah menjadi kalimat tanya masa lampau: Your brother was at home.",
      ["was your brother at home"],
      "Pindahkan 'was' ke depan: Was your brother at home?",
      "Tulis kalimat tanya lengkap.",
    ),
  ];

  /* ---------- Item toko ---------- */
  const ITEMS = [
    { id: "hint", mark: "?" },
    { id: "heart", mark: "♥" },
  ];

  /* ---------- 3. KARAKTER ---------- */
  const CHARACTERS = [
    { id: "bolt", name: "Bolt", price: 0, color: "#6c7bff" },
    { id: "kiko", name: "Kiko", price: 80, color: "#ffb347" },
    { id: "pip", name: "Pip", price: 150, color: "#37474f" },
    { id: "luna", name: "Luna", price: 250, color: "#a678e3" },
    { id: "rex", name: "Rex", price: 350, color: "#4cc38a" },
    { id: "nova", name: "Nova", price: 500, color: "#34d1c3" },
  ];

  const INK = "#1b1e3b";
  const eyes = (x1, x2, y, r) =>
    '<circle cx="' +
    x1 +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="#fff"/><circle cx="' +
    x2 +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="#fff"/>' +
    '<circle cx="' +
    (x1 + 1) +
    '" cy="' +
    (y + 1) +
    '" r="' +
    r * 0.5 +
    '" fill="' +
    INK +
    '"/><circle cx="' +
    (x2 + 1) +
    '" cy="' +
    (y + 1) +
    '" r="' +
    r * 0.5 +
    '" fill="' +
    INK +
    '"/>';

  const AVATARS = {
    bolt: (c) =>
      '<line x1="32" y1="14" x2="32" y2="6" stroke="' +
      INK +
      '" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="6" r="3.5" fill="#ff5d73"/>' +
      '<rect x="8" y="26" width="6" height="14" rx="3" fill="#4b55c9"/><rect x="50" y="26" width="6" height="14" rx="3" fill="#4b55c9"/>' +
      '<rect x="12" y="14" width="40" height="38" rx="11" fill="' +
      c +
      '"/><rect x="17" y="22" width="30" height="19" rx="8" fill="' +
      INK +
      '"/>' +
      '<circle cx="25" cy="31" r="4.2" fill="#7ef0ff"/><circle cx="39" cy="31" r="4.2" fill="#7ef0ff"/>' +
      '<rect x="25" y="44" width="14" height="3" rx="1.5" fill="#fff" opacity=".85"/>',
    kiko: (c) =>
      '<polygon points="11,26 15,5 30,16" fill="' +
      c +
      '"/><polygon points="53,26 49,5 34,16" fill="' +
      c +
      '"/>' +
      '<polygon points="16,20 18,11 25,16" fill="#ffc9d6"/><polygon points="48,20 46,11 39,16" fill="#ffc9d6"/>' +
      '<ellipse cx="32" cy="38" rx="23" ry="20" fill="' +
      c +
      '"/>' +
      eyes(23, 41, 34, 5) +
      '<polygon points="29,42 35,42 32,46" fill="#ff7a93"/>' +
      '<path d="M7 41 L19 43 M7 48 L19 46 M57 41 L45 43 M57 48 L45 46" stroke="' +
      INK +
      '" stroke-width="1.6" stroke-linecap="round"/>',
    pip: (c) =>
      '<ellipse cx="10" cy="38" rx="5" ry="12" fill="#263238"/><ellipse cx="54" cy="38" rx="5" ry="12" fill="#263238"/>' +
      '<ellipse cx="24" cy="59" rx="7" ry="3" fill="#ffa000"/><ellipse cx="40" cy="59" rx="7" ry="3" fill="#ffa000"/>' +
      '<ellipse cx="32" cy="34" rx="20" ry="24" fill="' +
      c +
      '"/><ellipse cx="32" cy="40" rx="13" ry="17" fill="#fff"/>' +
      '<circle cx="25" cy="26" r="4" fill="#fff"/><circle cx="39" cy="26" r="4" fill="#fff"/>' +
      '<circle cx="26" cy="27" r="2" fill="' +
      INK +
      '"/><circle cx="40" cy="27" r="2" fill="' +
      INK +
      '"/>' +
      '<polygon points="27,31 37,31 32,38" fill="#ffb300"/>',
    luna: (c) =>
      '<polygon points="13,22 13,5 27,15" fill="' +
      c +
      '"/><polygon points="51,22 51,5 37,15" fill="' +
      c +
      '"/>' +
      '<ellipse cx="32" cy="37" rx="22" ry="22" fill="' +
      c +
      '"/><ellipse cx="32" cy="46" rx="13" ry="11" fill="#e1d0ff"/>' +
      '<circle cx="23" cy="30" r="8.5" fill="#fff" stroke="' +
      INK +
      '" stroke-width="1.5"/><circle cx="41" cy="30" r="8.5" fill="#fff" stroke="' +
      INK +
      '" stroke-width="1.5"/>' +
      '<circle cx="24" cy="31" r="3.6" fill="' +
      INK +
      '"/><circle cx="42" cy="31" r="3.6" fill="' +
      INK +
      '"/>' +
      '<polygon points="28,37 36,37 32,44" fill="#ffb300"/>',
    rex: (c) =>
      '<polygon points="16,20 21,6 27,17" fill="#2e9e6a"/><polygon points="26,15 32,2 38,15" fill="#2e9e6a"/><polygon points="37,17 43,6 48,20" fill="#2e9e6a"/>' +
      '<ellipse cx="32" cy="38" rx="23" ry="21" fill="' +
      c +
      '"/><ellipse cx="32" cy="46" rx="14" ry="10" fill="#b9f0d4"/>' +
      eyes(23, 41, 32, 5) +
      '<circle cx="28" cy="43" r="1.3" fill="' +
      INK +
      '"/><circle cx="36" cy="43" r="1.3" fill="' +
      INK +
      '"/>' +
      '<path d="M24 49 Q32 55 40 49" fill="none" stroke="' +
      INK +
      '" stroke-width="2" stroke-linecap="round"/>' +
      '<circle cx="15" cy="42" r="3" fill="#ff9db3" opacity=".7"/><circle cx="49" cy="42" r="3" fill="#ff9db3" opacity=".7"/>',
    nova: (c) =>
      '<line x1="22" y1="17" x2="15" y2="6" stroke="' +
      INK +
      '" stroke-width="2.5" stroke-linecap="round"/><circle cx="15" cy="6" r="3.5" fill="#ffd54f"/>' +
      '<line x1="42" y1="17" x2="49" y2="6" stroke="' +
      INK +
      '" stroke-width="2.5" stroke-linecap="round"/><circle cx="49" cy="6" r="3.5" fill="#ffd54f"/>' +
      '<ellipse cx="32" cy="37" rx="23" ry="21" fill="' +
      c +
      '"/>' +
      '<ellipse cx="22" cy="34" rx="7" ry="9.5" transform="rotate(-18 22 34)" fill="' +
      INK +
      '"/><ellipse cx="42" cy="34" rx="7" ry="9.5" transform="rotate(18 42 34)" fill="' +
      INK +
      '"/>' +
      '<circle cx="24" cy="31" r="2.2" fill="#fff"/><circle cx="40" cy="31" r="2.2" fill="#fff"/>' +
      '<path d="M26 49 Q32 54 38 49" fill="none" stroke="' +
      INK +
      '" stroke-width="2" stroke-linecap="round"/>',
  };

  function characterById(id) {
    return CHARACTERS.find((c) => c.id === id) || CHARACTERS[0];
  }

  function avatarSVG(id) {
    const ch = characterById(id);
    return (
      '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">' +
      AVATARS[ch.id](ch.color) +
      "</svg>"
    );
  }

  /* ---------- 4. UTILITAS ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function shuffle(arr, rng) {
    const rand = rng || Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function normalize(str) {
    return String(str)
      .toLowerCase()
      .replace(/[‘’`]/g, "'")
      .replace(/[.,!?;:]+$/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const levelById = (id) => LEVELS.find((l) => l.id === id);
  const levelName = (level) => t("level." + level.id);
  const tierLabel = (tier) => t("tier." + tier + ".label");
  const topicLabel = (topic) => t("topic." + topic);

  /* ---------- 5. DATA SIMPAN ---------- */
  function defaultSave() {
    return {
      points: 0,
      owned: ["bolt"],
      selected: "bolt",
      items: { hint: CONFIG.startItems.hint, heart: CONFIG.startItems.heart },
      stars: {},
      sound: true,
      guideSeen: false, // panduan otomatis tampil sekali untuk pemain baru
      history: [], // riwayat permainan (terbaru di depan)
    };
  }

  function loadSave() {
    const d = defaultSave();
    try {
      const raw = localStorage.getItem(CONFIG.storageKey);
      if (!raw) return d;
      const p = JSON.parse(raw) || {};
      const s = Object.assign(d, p);
      s.items = Object.assign({ hint: 0, heart: 0 }, p.items);
      s.owned = Array.isArray(s.owned)
        ? s.owned.filter((id) => CHARACTERS.some((c) => c.id === id))
        : ["bolt"];
      if (!s.owned.includes("bolt")) s.owned.unshift("bolt");
      if (!s.owned.includes(s.selected)) s.selected = "bolt";
      s.stars = s.stars && typeof s.stars === "object" ? s.stars : {};
      s.points = Number.isFinite(s.points) ? Math.max(0, s.points) : 0;
      s.history = Array.isArray(p.history)
        ? p.history
            .filter(
              (r) => r && Number.isFinite(r.levelId) && Number.isFinite(r.at),
            )
            .slice(0, CONFIG.historyMax)
        : [];
      return s;
    } catch (e) {
      return d;
    }
  }

  let store = loadSave();

  function persist() {
    try {
      localStorage.setItem(CONFIG.storageKey, JSON.stringify(store));
    } catch (e) {
      /* penyimpanan tidak tersedia */
    }
  }

  function starsOf(levelId) {
    return store.stars[String(levelId)] || 0;
  }
  // --- Target bintang antar tingkat ---
  function prevTierOf(tier) {
    const i = TIER_ORDER.indexOf(tier);
    return i > 0 ? TIER_ORDER[i - 1] : null;
  }
  function tierStars(tier) {
    return LEVELS.filter((l) => l.tier === tier).reduce(
      (sum, l) => sum + starsOf(l.id),
      0,
    );
  }
  // Info target untuk membuka sebuah tingkat (null untuk tingkat pertama)
  function tierGate(tier) {
    const prev = prevTierOf(tier);
    if (!prev) return null;
    const need = CONFIG.tierTarget[tier] || 0;
    const have = tierStars(prev);
    return { prev, need, have, met: have >= need };
  }
  // Level terbuka jika level sebelumnya sudah dimainkan sampai menang.
  // Level pertama di sebuah tingkat juga butuh target bintang tingkat sebelumnya.
  function isUnlocked(levelId) {
    if (levelId === 1) return true;
    const level = levelById(levelId);
    const before = levelById(levelId - 1);
    if (!level || !before) return false;
    if (starsOf(levelId - 1) === 0) return false;
    if (level.tier !== before.tier) {
      const gate = tierGate(level.tier);
      return !gate || gate.met;
    }
    return true;
  }

  /* ---------- 6. SUARA ---------- */
  let audioCtx = null;
  function tone(freq, dur, type, vol, delay) {
    if (!store.sound) return;
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        audioCtx = new AC();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const t = audioCtx.currentTime + (delay || 0);
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type || "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol || 0.07, t);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(t);
      osc.stop(t + dur);
    } catch (e) {
      /* suara tidak wajib */
    }
  }

  const SFX = {
    step: () => tone(320, 0.04, "square", 0.02),
    bump: () => tone(130, 0.08, "square", 0.04),
    coin: () => {
      tone(988, 0.08, "triangle", 0.07);
      tone(1318, 0.14, "triangle", 0.07, 0.07);
    },
    ok: () => {
      tone(660, 0.12, "sine", 0.08);
      tone(880, 0.2, "sine", 0.08, 0.1);
    },
    bad: () => tone(200, 0.28, "sawtooth", 0.06),
    win: () =>
      [523, 659, 784, 1047].forEach((f, i) =>
        tone(f, 0.18, "triangle", 0.08, i * 0.12),
      ),
    lose: () =>
      [392, 330, 262].forEach((f, i) =>
        tone(f, 0.22, "sawtooth", 0.05, i * 0.15),
      ),
    buy: () => {
      tone(784, 0.1, "triangle", 0.07);
      tone(1046, 0.18, "triangle", 0.07, 0.09);
    },
  };

  /* ---------- 7. LABIRIN ---------- */
  const DIRS = [
    { k: "n", dx: 0, dy: -1, opp: "s" },
    { k: "e", dx: 1, dy: 0, opp: "w" },
    { k: "s", dx: 0, dy: 1, opp: "n" },
    { k: "w", dx: -1, dy: 0, opp: "e" },
  ];

  // Labirin sempurna (satu jalur unik antara start dan finish) dengan algoritma recursive backtracker
  function generateMaze(n, rng) {
    const grid = Array.from({ length: n }, () =>
      Array.from({ length: n }, () => ({ n: true, e: true, s: true, w: true })),
    );
    const visited = Array.from({ length: n }, () => Array(n).fill(false));
    const stack = [{ x: 0, y: 0 }];
    visited[0][0] = true;

    while (stack.length) {
      const cur = stack[stack.length - 1];
      const options = DIRS.filter((d) => {
        const nx = cur.x + d.dx,
          ny = cur.y + d.dy;
        return nx >= 0 && ny >= 0 && nx < n && ny < n && !visited[ny][nx];
      });
      if (!options.length) {
        stack.pop();
        continue;
      }
      const d = options[Math.floor(rng() * options.length)];
      const nx = cur.x + d.dx,
        ny = cur.y + d.dy;
      grid[cur.y][cur.x][d.k] = false;
      grid[ny][nx][d.opp] = false;
      visited[ny][nx] = true;
      stack.push({ x: nx, y: ny });
    }
    return grid;
  }

  // Jalur dari (0,0) ke (n-1,n-1) memakai BFS
  function solvePath(grid, n) {
    const prev = new Map();
    const startKey = "0,0";
    const queue = [{ x: 0, y: 0 }];
    prev.set(startKey, null);

    while (queue.length) {
      const cur = queue.shift();
      if (cur.x === n - 1 && cur.y === n - 1) break;
      DIRS.forEach((d) => {
        if (grid[cur.y][cur.x][d.k]) return;
        const nx = cur.x + d.dx,
          ny = cur.y + d.dy;
        const key = nx + "," + ny;
        if (prev.has(key)) return;
        prev.set(key, cur);
        queue.push({ x: nx, y: ny });
      });
    }

    const path = [];
    let node = { x: n - 1, y: n - 1 };
    while (node) {
      path.push(node);
      node = prev.get(node.x + "," + node.y);
    }
    return path.reverse();
  }

  // Letakkan gerbang tersebar merata di sepanjang jalur
  function pickGateIndexes(pathLength, count) {
    const used = new Set();
    const result = [];
    for (let i = 1; i <= count; i++) {
      let idx = Math.round((pathLength * i) / (count + 1));
      idx = Math.min(Math.max(idx, 1), pathLength - 2);
      while (used.has(idx) && idx < pathLength - 2) idx += 1;
      while (used.has(idx) && idx > 1) idx -= 1;
      used.add(idx);
      result.push(idx);
    }
    return result.sort((a, b) => a - b);
  }

  function buildLevelData(level) {
    const rng = mulberry32(level.seed);
    const n = level.size;
    const grid = generateMaze(n, rng);
    const path = solvePath(grid, n);

    const gates = new Map();
    pickGateIndexes(path.length, level.gates).forEach((idx, i) => {
      const p = path[idx];
      gates.set(p.x + "," + p.y, { x: p.x, y: p.y, num: i + 1, solved: false });
    });

    const free = [];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const key = x + "," + y;
        const isStart = x === 0 && y === 0;
        const isExit = x === n - 1 && y === n - 1;
        if (!isStart && !isExit && !gates.has(key)) free.push(key);
      }
    }
    const coins = new Set(
      shuffle(free, rng).slice(0, Math.min(level.coins, free.length)),
    );
    return { grid, path, gates, coins };
  }

  /* ---------- Referensi elemen ---------- */
  const ui = {};
  function cacheElements() {
    [
      "points-count",
      "sound-toggle",
      "sound-icon",
      "theme-toggle",
      "theme-icon",
      "home-avatar",
      "home-char-name",
      "home-points",
      "home-cleared",
      "home-stars",
      "level-map",
      "btn-reset-data",
      "btn-continue",
      "shop-points",
      "shop-chars",
      "shop-items",
      "play-tier",
      "play-world",
      "play-name",
      "btn-leave",
      "hud-hearts",
      "hud-gates",
      "hud-earned",
      "hud-steps",
      "btn-heart",
      "heart-count",
      "board",
      "scene",
      "scenery-back",
      "scenery-front",
      "modal-question",
      "q-tier",
      "q-gate",
      "q-instruction",
      "q-text",
      "q-body",
      "q-hint",
      "btn-hint",
      "hint-count",
      "q-feedback",
      "fb-icon",
      "fb-title",
      "fb-points",
      "fb-answer",
      "fb-explain",
      "btn-q-next",
      "modal-result",
      "res-stars",
      "res-title",
      "res-sub",
      "res-list",
      "res-goal",
      "btn-res-next",
      "btn-res-retry",
      "btn-res-map",
      "hist-stats",
      "hist-filter",
      "hist-list",
      "hist-empty",
      "hist-empty-text",
      "btn-hist-clear",
      "btn-hist-go",
      "modal-guide",
      "guide-dots",
      "guide-count",
      "guide-backdrop",
      "btn-guide-close",
      "btn-guide-prev",
      "btn-guide-next",
      "btn-open-guide",
      "btn-open-guide-2",
      "toast",
    ].forEach((id) => {
      ui[id] = document.getElementById(id);
    });
  }

  /* ---------- Toast ---------- */
  let toastTimer = null;
  function toast(message) {
    ui.toast.textContent = message;
    ui.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      ui.toast.hidden = true;
    }, CONFIG.toastMs);
  }

  /* ---------- 8a. BAHASA ---------- */
  function applyLang() {
    document.documentElement.lang = lang;
    $$("[data-i18n]").forEach((n) => {
      n.textContent = t(n.dataset.i18n);
    });
    $$("[data-i18n-html]").forEach((n) => {
      n.innerHTML = t(n.dataset.i18nHtml);
    });
    $$("[data-i18n-aria]").forEach((n) => {
      n.setAttribute("aria-label", t(n.dataset.i18nAria));
    });
    $$("[data-i18n-title]").forEach((n) => {
      n.setAttribute("title", t(n.dataset.i18nTitle));
    });
    document.title = t("meta.title");
    const desc = document.getElementById("meta-desc");
    if (desc) desc.setAttribute("content", t("meta.desc"));

    $$(".lang__btn").forEach((btn) => {
      const on = btn.dataset.lang === lang;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-pressed", String(on));
    });
    applyTheme(document.documentElement.getAttribute("data-theme") || "light");

    // Teks yang dibuat lewat JavaScript ikut diperbarui
    refreshUI();
    if (ui["modal-guide"]) renderGuide();
    if (game.level) {
      ui["play-tier"].textContent = tierLabel(game.level.tier);
      ui["play-world"].textContent = t("world." + game.level.tier);
      ui["play-name"].textContent =
        t("level.word") + " " + game.level.id + ": " + levelName(game.level);
      updateHud();
    }
    if (!ui["modal-question"].hidden && game.currentQ) {
      ui["q-tier"].textContent = tierLabel(game.level.tier);
      ui["q-gate"].textContent = t("q.gate", {
        n: game.currentGate.num,
        total: game.data.gates.size,
      });
      ui["q-instruction"].textContent =
        game.currentQ.instruction || t("ins." + game.currentQ.type);
    }
  }

  function setLang(next) {
    if (!LANGS.includes(next)) next = "id";
    lang = next;
    try {
      localStorage.setItem(CONFIG.langKey, lang);
    } catch (e) {
      /* abaikan */
    }
    applyLang();
  }

  function initLang() {
    let saved = null;
    try {
      saved = localStorage.getItem(CONFIG.langKey);
    } catch (e) {
      /* abaikan */
    }
    if (!LANGS.includes(saved)) {
      const nav = (
        (navigator.languages && navigator.languages[0]) ||
        navigator.language ||
        "id"
      ).toLowerCase();
      saved = nav.indexOf("id") === 0 ? "id" : "en";
    }
    lang = saved;
  }

  /* ---------- 8. NAVIGASI & TEMA ---------- */
  const VIEWS = ["home", "levels", "shop", "learn", "history", "play"];
  const view = { current: "home" };

  function showView(name) {
    if (!VIEWS.includes(name)) name = "home";
    if (name === "play" && !game.active) name = "levels";
    view.current = name;
    document.body.dataset.page = name;

    VIEWS.forEach((v) => {
      const section = document.getElementById("view-" + v);
      if (section) section.hidden = v !== name;
    });
    const navName = name === "play" ? "levels" : name;
    $$(".nav__link").forEach((btn) => {
      const on = btn.dataset.view === navName;
      btn.classList.toggle("is-active", on);
      if (on) btn.setAttribute("aria-current", "page");
      else btn.removeAttribute("aria-current");
    });

    refreshUI();
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function goTo(name) {
    if (window.location.hash === "#" + name) showView(name);
    else window.location.hash = name;
  }

  function viewFromHash() {
    const name = window.location.hash.replace("#", "");
    return VIEWS.includes(name) ? name : "home";
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    ui["theme-icon"].textContent = theme === "dark" ? "☀" : "☾";
    ui["theme-toggle"].setAttribute(
      "aria-label",
      t(theme === "dark" ? "theme.toLight" : "theme.toDark"),
    );
  }

  function initTheme() {
    let theme = null;
    try {
      theme = localStorage.getItem(CONFIG.themeKey);
    } catch (e) {
      /* abaikan */
    }
    if (theme !== "dark" && theme !== "light") {
      theme =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    }
    applyTheme(theme);
  }

  function toggleTheme() {
    const next =
      document.documentElement.getAttribute("data-theme") === "dark"
        ? "light"
        : "dark";
    applyTheme(next);
    try {
      localStorage.setItem(CONFIG.themeKey, next);
    } catch (e) {
      /* abaikan */
    }
  }

  function renderSoundButton() {
    ui["sound-toggle"].classList.toggle("is-off", !store.sound);
    ui["sound-toggle"].setAttribute(
      "aria-label",
      t(store.sound ? "sound.off" : "sound.on"),
    );
  }

  function toggleSound() {
    store.sound = !store.sound;
    persist();
    renderSoundButton();
    if (store.sound) SFX.coin();
  }

  /* ---------- 9. TAMPILAN: beranda, peta level, toko ---------- */
  function updatePoints(bump) {
    ui["points-count"].textContent = String(store.points);
    ui["home-points"].textContent = String(store.points);
    ui["shop-points"].textContent = String(store.points);
    if (bump) {
      const chip = ui["points-count"].closest(".points-chip");
      chip.classList.remove("is-bump");
      void chip.offsetWidth;
      chip.classList.add("is-bump");
    }
  }

  function renderHome() {
    const ch = characterById(store.selected);
    ui["home-avatar"].innerHTML = avatarSVG(ch.id);
    ui["home-char-name"].textContent = ch.name;
    const cleared = LEVELS.filter((l) => starsOf(l.id) > 0).length;
    const totalStars = LEVELS.reduce((sum, l) => sum + starsOf(l.id), 0);
    ui["home-cleared"].textContent = cleared + "/" + LEVELS.length;
    ui["home-stars"].textContent = totalStars + "/" + LEVELS.length * 3;

    // Tombol "Lanjutkan" menuju level terbuka berikutnya yang belum dibintangi
    const next = LEVELS.find((l) => isUnlocked(l.id) && starsOf(l.id) === 0);
    const btn = ui["btn-continue"];
    btn.hidden = !(next && next.id > 1);
    if (next) {
      btn.textContent = t("home.continue", { n: next.id });
      btn.dataset.level = String(next.id);
    }
  }

  function renderLevelMap() {
    const root = ui["level-map"];
    root.textContent = "";

    TIER_ORDER.forEach((tier) => {
      const section = el("section", "tier tier--" + tier);
      const head = el("div", "tier__head");
      head.appendChild(el("span", "badge badge--" + tier, tierLabel(tier)));
      head.appendChild(
        el("h2", "", t("levels.tier", { name: tierLabel(tier) })),
      );
      head.appendChild(
        el("span", "world-chip world-chip--" + tier, t("world." + tier)),
      );
      head.appendChild(el("p", "", t("tier." + tier + ".desc")));
      section.appendChild(head);

      // Kartu target: tampil di tingkat 2 sampai 4
      const gate = tierGate(tier);
      if (gate) {
        const goal = el("div", "tier__goal" + (gate.met ? " is-met" : ""));
        const top = el("div", "tier__goal-top");
        top.appendChild(el("span", "tier__goal-icon", gate.met ? "✓" : "★"));
        top.appendChild(
          el(
            "p",
            "",
            t(gate.met ? "goal.met" : "goal.lock", {
              need: gate.need,
              have: gate.have,
              prev: tierLabel(gate.prev),
            }),
          ),
        );
        top.appendChild(
          el(
            "strong",
            "",
            t("goal.count", { have: gate.have, need: gate.need }),
          ),
        );
        goal.appendChild(top);
        const bar = el("div", "tier__goal-bar");
        const fill = el("span");
        fill.style.width =
          Math.min(100, Math.round((gate.have / gate.need) * 100)) + "%";
        bar.appendChild(fill);
        goal.appendChild(bar);
        section.appendChild(goal);
      }

      const grid = el("div", "level-grid");
      LEVELS.filter((l) => l.tier === tier).forEach((level) => {
        const unlocked = isUnlocked(level.id);
        const stars = starsOf(level.id);
        const card = el("button", "level-card");
        card.type = "button";
        card.disabled = !unlocked;
        card.setAttribute(
          "aria-label",
          t("level.word") +
            " " +
            level.id +
            ", " +
            levelName(level) +
            ", " +
            topicLabel(level.topic) +
            (unlocked ? "" : ", " + t("level.lockedAria")),
        );

        card.appendChild(el("span", "level-card__num", String(level.id)));
        card.appendChild(el("span", "level-card__name", levelName(level)));
        card.appendChild(
          el("span", "chip chip--" + level.topic, topicLabel(level.topic)),
        );
        const meta =
          t("level.meta", { n: level.size, g: level.gates, h: level.hearts }) +
          (level.vision ? " · " + t("level.fog") : "");
        card.appendChild(el("span", "level-card__meta", meta));

        const starBox = el("span", "level-card__stars");
        for (let i = 0; i < 3; i++)
          starBox.appendChild(el("span", i < stars ? "on" : "", "★"));
        card.appendChild(starBox);

        if (!unlocked)
          card.appendChild(el("span", "level-card__lock", t("level.locked")));
        card.addEventListener("click", () => startLevel(level.id));
        grid.appendChild(card);
      });
      section.appendChild(grid);
      root.appendChild(section);
    });
  }

  function renderShop() {
    const chars = ui["shop-chars"];
    chars.textContent = "";
    CHARACTERS.forEach((ch) => {
      const owned = store.owned.includes(ch.id);
      const equipped = store.selected === ch.id;
      const card = el(
        "article",
        "char-card" + (equipped ? " is-equipped" : ""),
      );
      const art = el("div", "char-card__art");
      art.innerHTML = avatarSVG(ch.id);
      card.appendChild(art);
      card.appendChild(el("h3", "", ch.name));
      card.appendChild(el("p", "", t("char." + ch.id)));

      const btn = el("button", "btn btn--block");
      btn.type = "button";
      if (equipped) {
        btn.className += " btn--ghost";
        btn.textContent = t("shop.equipped");
        btn.disabled = true;
      } else if (owned) {
        btn.className += " btn--primary";
        btn.textContent = t("shop.use");
        btn.addEventListener("click", () => selectCharacter(ch.id));
      } else {
        btn.className += " btn--gold";
        btn.textContent = t("shop.buy") + " ♦ " + ch.price;
        btn.disabled = store.points < ch.price;
        btn.addEventListener("click", () => buyCharacter(ch.id));
      }
      card.appendChild(btn);
      chars.appendChild(card);
    });

    const items = ui["shop-items"];
    items.textContent = "";
    ITEMS.forEach((item) => {
      const card = el("article", "item-card");
      card.appendChild(
        el("div", "item-card__icon item-card__icon--" + item.id, item.mark),
      );
      const body = el("div", "item-card__body");
      body.appendChild(el("h3", "", t("item." + item.id + ".title")));
      body.appendChild(
        el("p", "", t("item." + item.id + ".desc", { max: CONFIG.maxHearts })),
      );
      body.appendChild(
        el("p", "", t("shop.have", { n: store.items[item.id] || 0 })),
      );
      card.appendChild(body);

      const price = CONFIG.itemPrices[item.id];
      const btn = el(
        "button",
        "btn btn--gold btn--sm",
        t("shop.buy") + " ♦ " + price,
      );
      btn.type = "button";
      btn.disabled = store.points < price;
      btn.addEventListener("click", () => buyItem(item.id));
      card.appendChild(btn);
      items.appendChild(card);
    });
  }

  function refreshUI() {
    updatePoints(false);
    renderSoundButton();
    if (view.current === "home") renderHome();
    if (view.current === "levels") renderLevelMap();
    if (view.current === "shop") renderShop();
    if (view.current === "history") renderHistory();
    if (view.current === "play") updateHud();
  }

  function selectCharacter(id) {
    if (!store.owned.includes(id)) return;
    store.selected = id;
    persist();
    toast(t("shop.ready", { name: characterById(id).name }));
    renderShop();
    renderHome();
  }

  function buyCharacter(id) {
    const ch = characterById(id);
    if (store.owned.includes(id)) return;
    if (store.points < ch.price) {
      toast(t("shop.notEnough"));
      return;
    }
    store.points -= ch.price;
    store.owned.push(id);
    store.selected = id;
    persist();
    SFX.buy();
    toast(t("shop.owned", { name: ch.name }));
    updatePoints(true);
    renderShop();
    renderHome();
  }

  function buyItem(id) {
    const price = CONFIG.itemPrices[id];
    if (store.points < price) {
      toast(t("shop.notEnoughShort"));
      return;
    }
    store.points -= price;
    store.items[id] = (store.items[id] || 0) + 1;
    persist();
    SFX.buy();
    toast(t("shop.bought"));
    updatePoints(true);
    renderShop();
  }

  /* ---------- 10. GAME ---------- */
  const game = {
    active: false,
    locked: true,
    level: null,
    data: null,
    n: 0,
    x: 0,
    y: 0,
    hearts: 0,
    earned: 0,
    mistakes: 0,
    steps: 0,
    solved: 0,
    seen: new Set(),
    used: new Set(),
    cells: [],
    coinEls: new Map(),
    gateEls: new Map(),
    playerEl: null,
    currentGate: null,
    currentQ: null,
    answered: false,
    hintUsed: false,
    lastCorrect: false,
  };

  /* ---------- DEKORASI PINGGIR LABIRIN (scenery) ---------- */
  // Setiap level punya "pemandangan" sendiri: warna latar (g), warna benda (p),
  // jenis benda di pinggir (edge), benda besar di pojok (acc), dan makhluk/benda
  // yang bergerak (fly). Semua digambar dengan SVG + animasi CSS.
  const gearPath = (cx, cy, r1, r2, n) => {
    let d = "";
    for (let i = 0; i < n * 2; i++) {
      const a = (Math.PI * i) / n;
      const r = i % 2 ? r1 : r2;
      d +=
        (i ? "L" : "M") +
        (cx + r * Math.cos(a)).toFixed(1) +
        " " +
        (cy + r * Math.sin(a)).toFixed(1);
    }
    return d + "Z";
  };

  const PROPS = {
    tree: [
      "sway",
      '<rect x="21" y="30" width="6" height="26" rx="2" fill="#8a5a2b"/><circle class="f1" cx="24" cy="22" r="16"/><circle class="f1" cx="14" cy="29" r="10"/><circle class="f1" cx="34" cy="29" r="10"/><circle cx="18" cy="16" r="5" fill="#fff" opacity=".2"/><circle class="f2" cx="30" cy="20" r="2.2"/><circle class="f2" cx="16" cy="30" r="2.2"/>',
    ],
    pine: [
      "sway",
      '<rect x="21" y="44" width="6" height="12" fill="#6b4a2b"/><polygon class="f1" points="24,2 38,22 10,22"/><polygon class="f1" points="24,12 41,34 7,34"/><polygon class="f1" points="24,24 44,48 4,48"/><polygon fill="#000" opacity=".14" points="24,24 44,48 24,48"/>',
    ],
    palm: [
      "sway",
      '<path d="M24 56 Q29 38 22 20" stroke="#9a6b3a" stroke-width="5" fill="none" stroke-linecap="round"/><path class="f1" d="M22 20 Q10 6 1 16 Q12 12 22 20Z"/><path class="f1" d="M22 20 Q12 14 4 30 Q14 22 22 20Z"/><path class="f1" d="M22 20 Q34 6 46 16 Q34 12 22 20Z"/><path class="f1" d="M22 20 Q32 14 44 30 Q32 22 22 20Z"/><path class="f1" d="M22 20 Q18 2 28 -2 Q26 10 22 20Z"/><circle cx="21" cy="23" r="2.6" fill="#6b4a2b"/><circle cx="25" cy="24" r="2.6" fill="#6b4a2b"/>',
    ],
    cactus: [
      "sway",
      '<rect class="f1" x="19" y="8" width="10" height="48" rx="5"/><rect class="f1" x="8" y="24" width="7" height="16" rx="3.5"/><rect class="f1" x="8" y="34" width="14" height="7" rx="3"/><rect class="f1" x="33" y="14" width="7" height="15" rx="3.5"/><rect class="f1" x="26" y="24" width="14" height="7" rx="3"/><circle class="f2" cx="24" cy="8" r="3.6"/><path d="M24 16V50" stroke="#000" opacity=".12" stroke-width="2"/>',
    ],
    bush: [
      "sway",
      '<ellipse class="f1" cx="24" cy="46" rx="21" ry="10"/><circle class="f1" cx="13" cy="41" r="9"/><circle class="f1" cx="35" cy="41" r="9"/><circle class="f1" cx="24" cy="35" r="11"/><circle cx="20" cy="31" r="4" fill="#fff" opacity=".2"/><circle class="f2" cx="15" cy="44" r="2.6"/><circle class="f2" cx="30" cy="40" r="2.6"/><circle class="f2" cx="24" cy="47" r="2.6"/>',
    ],
    flower: [
      "sway",
      '<path d="M24 56 V26" stroke="#3f9b4a" stroke-width="3" stroke-linecap="round"/><path d="M24 46 Q13 44 11 34 Q22 36 24 46Z" fill="#3f9b4a"/><path d="M24 40 Q35 38 37 29 Q26 31 24 40Z" fill="#3f9b4a"/><circle class="f2" cx="24" cy="10" r="6.5"/><circle class="f2" cx="33" cy="17" r="6.5"/><circle class="f2" cx="29" cy="27" r="6.5"/><circle class="f2" cx="19" cy="27" r="6.5"/><circle class="f2" cx="15" cy="17" r="6.5"/><circle class="f3" cx="24" cy="19" r="5.5"/>',
    ],
    mushroom: [
      "sway",
      '<rect x="18" y="34" width="12" height="22" rx="5" fill="#f4ead8"/><path class="f2" d="M3 38 Q24 -8 45 38Z"/><circle cx="15" cy="27" r="3.4" fill="#fff" opacity=".9"/><circle cx="28" cy="19" r="3.8" fill="#fff" opacity=".9"/><circle cx="35" cy="31" r="2.8" fill="#fff" opacity=".9"/>',
    ],
    reed: [
      "sway",
      '<path d="M14 56 Q11 30 16 6" stroke="#6f9a45" stroke-width="2.6" fill="none"/><path d="M24 56 Q25 28 22 2" stroke="#6f9a45" stroke-width="2.6" fill="none"/><path d="M34 56 Q38 32 32 10" stroke="#6f9a45" stroke-width="2.6" fill="none"/><ellipse cx="16" cy="12" rx="3.2" ry="8" fill="#7a4a24"/><ellipse cx="22" cy="8" rx="3.2" ry="8" fill="#7a4a24"/><ellipse cx="32" cy="16" rx="3.2" ry="8" fill="#7a4a24"/>',
    ],
    crystal: [
      "glow",
      '<polygon class="f1" points="24,2 34,24 28,56 20,56 14,24"/><polygon class="f2" points="38,18 45,34 41,56 33,56 33,32"/><polygon class="f2" points="9,26 15,36 16,56 6,56 3,38"/><polygon fill="#fff" opacity=".4" points="24,2 28,22 21,26"/>',
    ],
    stalagmite: [
      "",
      '<polygon class="f3" points="4,56 15,12 27,56"/><polygon class="f3" points="20,56 33,24 46,56"/><polygon fill="#000" opacity=".16" points="15,12 27,56 15,56"/><polygon fill="#000" opacity=".16" points="33,24 46,56 33,56"/><polygon class="f1" points="15,12 18,24 12,24"/>',
    ],
    torch: [
      "flame",
      '<rect x="21" y="28" width="6" height="28" rx="2" fill="#6b4a2b"/><rect x="16" y="24" width="16" height="8" rx="2" fill="#4a4a55"/><circle class="halo" cx="24" cy="14" r="17" fill="#ffb12e" opacity=".28"/><g class="fl"><path d="M24 2 Q37 16 31 23 Q24 28 17 23 Q11 16 24 2Z" fill="#ff7a1a"/><path d="M24 9 Q32 17 28 22 Q24 25 20 22 Q16 17 24 9Z" fill="#ffd24d"/></g>',
    ],
    lantern: [
      "sway",
      '<rect x="22" y="38" width="4" height="18" fill="#5a3a1a"/><path d="M24 0 V8" stroke="#5a3a1a" stroke-width="2"/><circle class="halo" cx="24" cy="24" r="20" fill="#ffd24d" opacity=".3"/><rect class="f2" x="12" y="9" width="24" height="30" rx="10"/><path d="M24 9 V39 M12 24 H36" stroke="#000" opacity=".22"/><rect x="17" y="6" width="14" height="5" rx="2" fill="#5a3a1a"/><rect x="17" y="37" width="14" height="5" rx="2" fill="#5a3a1a"/>',
    ],
    stall: [
      "",
      '<polygon class="f1" points="2,22 8,6 40,6 46,22"/><polygon fill="#fff" opacity=".85" points="14,6 22,6 20,22 10,22"/><polygon fill="#fff" opacity=".85" points="30,6 38,6 42,22 32,22"/><rect x="6" y="22" width="36" height="6" fill="#7a4a24"/><rect x="8" y="28" width="32" height="26" fill="#a8703a"/><circle class="f2" cx="16" cy="25" r="3"/><circle class="f3" cx="24" cy="25" r="3"/><circle class="f2" cx="32" cy="25" r="3"/>',
    ],
    pillar: [
      "",
      '<rect class="f1" x="12" y="10" width="24" height="42"/><rect class="f1" x="8" y="3" width="32" height="9" rx="2"/><rect class="f1" x="7" y="50" width="34" height="6" rx="1"/><path d="M12 10 H36 M20 12 V50 M28 12 V50" stroke="#000" opacity=".12"/><path d="M22 18 l4 8 -3 6" stroke="#000" opacity=".3" fill="none"/><ellipse class="f2" cx="16" cy="12" rx="6" ry="2.6"/><ellipse class="f2" cx="32" cy="50" rx="6" ry="2.6"/>',
    ],
    tower: [
      "",
      '<rect class="f1" x="9" y="18" width="30" height="38"/><rect class="f1" x="9" y="12" width="8" height="8"/><rect class="f1" x="20" y="12" width="8" height="8"/><rect class="f1" x="31" y="12" width="8" height="8"/><rect x="20" y="30" width="8" height="14" rx="4" fill="#1c1a30"/><path d="M9 26 H39 M9 38 H39" stroke="#000" opacity=".12"/><rect x="23.4" y="-2" width="1.6" height="14" fill="#555"/><path class="f2 wave" d="M25 -1 L39 3 L25 7Z"/>',
    ],
    book: [
      "bob",
      '<rect class="f1" x="6" y="40" width="36" height="10" rx="2"/><rect class="f2" x="9" y="30" width="30" height="10" rx="2"/><rect class="f3" x="12" y="20" width="24" height="10" rx="2"/><path d="M10 45 H38 M13 35 H35 M16 25 H32" stroke="#fff" opacity=".7" stroke-width="1.6"/><path d="M24 4 L27 10 L33 11 L28 15 L30 21 L24 17 L18 21 L20 15 L15 11 L21 10Z" fill="#ffe27a" opacity=".9"/>',
    ],
    gear: [
      "",
      '<g class="spin" style="transform-origin:24px 32px"><path class="f1" d="' +
        gearPath(24, 32, 15, 22, 9) +
        '"/><circle cx="24" cy="32" r="7" fill="#1c1a30"/><circle cx="24" cy="32" r="3" class="f3"/></g>',
    ],
    clock: [
      "",
      '<rect x="21" y="46" width="6" height="10" fill="#6b4a2b"/><circle class="f1" cx="24" cy="26" r="21"/><circle cx="24" cy="26" r="16" fill="#fff6dc"/><path d="M24 12 V15 M24 37 V40 M10 26 H13 M35 26 H38" stroke="#444" stroke-width="2"/><g class="spin slow" style="transform-origin:24px 26px"><line x1="24" y1="26" x2="24" y2="14" stroke="#222" stroke-width="2.4" stroke-linecap="round"/></g><g class="spin" style="transform-origin:24px 26px"><line x1="24" y1="26" x2="24" y2="11" stroke="#c0392b" stroke-width="1.6" stroke-linecap="round"/></g><circle cx="24" cy="26" r="2.4" fill="#222"/>',
    ],
    boat: [
      "bob",
      '<path class="f1" d="M3 38 H45 L38 50 H10Z"/><rect x="23" y="5" width="2.4" height="33" fill="#5a3a1a"/><path d="M26 7 Q43 20 41 35 H26Z" fill="#f4ecd8"/><path class="f3" d="M22 14 Q9 24 9 35 H22Z"/><path d="M0 52 q6 -5 12 0 t12 0 t12 0 t12 0" stroke="#fff" stroke-width="2" fill="none" opacity=".75"/>',
    ],
    snowpine: [
      "sway",
      '<rect x="21" y="44" width="6" height="12" fill="#6b4a2b"/><polygon class="f1" points="24,2 38,22 10,22"/><polygon class="f1" points="24,12 41,34 7,34"/><polygon class="f1" points="24,24 44,48 4,48"/><polygon fill="#fff" points="24,2 31,13 17,13"/><polygon fill="#fff" points="24,14 33,26 15,26"/><polygon fill="#fff" points="24,28 37,40 11,40"/>',
    ],
    deadtree: [
      "sway",
      '<path d="M22 56 Q25 40 22 26 M22 42 Q12 36 7 22 M22 32 Q32 26 39 13 M23 46 Q33 42 41 35 M15 29 Q11 24 12 12 M33 22 Q38 20 43 22" stroke="#4a3a2d" stroke-width="3.6" fill="none" stroke-linecap="round"/><circle class="f1" cx="22" cy="40" r="2.6"/><circle class="f1" cx="30" cy="30" r="2.2"/>',
    ],
    rock: [
      "",
      '<polygon class="f3" points="3,56 9,34 22,22 37,27 45,44 47,56"/><polygon fill="#fff" opacity=".22" points="9,34 22,22 27,34 14,42"/><polygon fill="#000" opacity=".16" points="27,34 37,27 45,44 47,56 20,56"/><ellipse class="f1" cx="20" cy="24" rx="6" ry="2.4"/>',
    ],
    windmill: [
      "",
      '<polygon fill="#efe3c8" points="14,56 20,24 28,24 34,56"/><polygon class="f3" points="15,24 24,12 33,24"/><rect x="21" y="44" width="6" height="12" rx="3" fill="#7a4a24"/><g class="spin slow" style="transform-origin:24px 20px"><rect x="22.4" y="-8" width="3.6" height="28" rx="1" fill="#fff" stroke="#b8b0a0" stroke-width=".8"/><rect x="22.4" y="20" width="3.6" height="28" rx="1" fill="#fff" stroke="#b8b0a0" stroke-width=".8"/><rect x="-4" y="18.2" width="28" height="3.6" rx="1" fill="#fff" stroke="#b8b0a0" stroke-width=".8"/><rect x="24" y="18.2" width="28" height="3.6" rx="1" fill="#fff" stroke="#b8b0a0" stroke-width=".8"/></g><circle cx="24" cy="20" r="3" fill="#7a4a24"/>',
    ],
    planet: [
      "bob",
      '<circle class="f1" cx="24" cy="30" r="14"/><path d="M12 24 Q24 18 36 26" stroke="#fff" opacity=".25" stroke-width="3" fill="none"/><ellipse cx="24" cy="31" rx="23" ry="6" fill="none" stroke-width="3.2" class="s2" transform="rotate(-18 24 31)"/><circle class="f3" cx="42" cy="12" r="3.4"/>',
    ],
  };

  // Makhluk/benda bergerak: [gerakan, jumlah, ukuran(x pad), svg]
  const FLY = {
    butterfly: [
      "across",
      1,
      0.7,
      '<g class="flap"><path class="f2" d="M12 8 C4 -2 -2 6 6 10 C2 14 8 16 12 10Z"/><path class="f2" d="M12 8 C20 -2 26 6 18 10 C22 14 16 16 12 10Z"/></g><rect x="11.4" y="4" width="1.2" height="9" rx=".6" fill="#333"/>',
      "0 0 24 16",
    ],
    bird: [
      "across",
      1,
      0.8,
      '<path class="flap" d="M0 9 Q6 0 12 9 Q18 0 24 9" stroke="#2b2b3a" stroke-width="2.2" fill="none" stroke-linecap="round"/>',
      "0 0 24 12",
    ],
    bat: [
      "across",
      1,
      0.85,
      '<path class="flap" d="M12 6 L9.5 1.5 L8 7 Q4 3 0 6 Q3 8 4 13 Q7 9.5 9 11.5 L12 9.5 L15 11.5 Q17 9.5 20 13 Q21 8 24 6 Q20 3 16 7 L14.5 1.5Z" fill="#2a2140"/><circle cx="10.6" cy="6.6" r=".8" fill="#ff6a6a"/><circle cx="13.4" cy="6.6" r=".8" fill="#ff6a6a"/>',
      "0 0 24 14",
    ],
    cloud: [
      "across",
      1,
      1.5,
      '<ellipse cx="12" cy="11" rx="11" ry="5" class="fc"/><circle cx="8.5" cy="8" r="5" class="fc"/><circle cx="15" cy="7" r="6" class="fc"/>',
      "0 0 24 16",
    ],
    snow: [
      "fall",
      10,
      0.2,
      '<circle cx="4" cy="4" r="3" fill="#fff"/>',
      "0 0 8 8",
    ],
    leaf: [
      "fall",
      6,
      0.38,
      '<path class="f2" d="M2 12 C0 4 8 0 14 2 C14 8 10 14 2 12Z"/><path d="M2 12 L11 4" stroke="#000" opacity=".25"/>',
      "0 0 16 14",
    ],
    ember: [
      "rise",
      8,
      0.2,
      '<circle cx="4" cy="4" r="3" fill="#ff8a2a" class="glowdot"/>',
      "0 0 8 8",
    ],
    bubble: [
      "rise",
      6,
      0.3,
      '<circle cx="6" cy="6" r="5" fill="rgba(255,255,255,.25)" stroke="#fff" stroke-width="1.2"/><circle cx="4.4" cy="4.4" r="1.2" fill="#fff"/>',
      "0 0 12 12",
    ],
    star: [
      "twinkle",
      9,
      0.3,
      '<path d="M6 0 L7.4 4.6 L12 6 L7.4 7.4 L6 12 L4.6 7.4 L0 6 L4.6 4.6Z" fill="#fff6c8"/>',
      "0 0 12 12",
    ],
    firefly: [
      "drift",
      7,
      0.28,
      '<circle cx="6" cy="6" r="2.6" fill="#fff6a0" class="glowdot"/>',
      "0 0 12 12",
    ],
  };

  const SCENES = {
    1: {
      g: ["#e6f9cc", "#bfeb8d"],
      p: ["#3fae5a", "#ff7aa8", "#ffd84d"],
      cloud: "#fff",
      edge: ["flower", "bush", "flower", "tree"],
      acc: "tree",
      fly: ["butterfly", "butterfly", "cloud"],
    },
    2: {
      g: ["#e1f3c4", "#b4de82"],
      p: ["#4aa84f", "#e5533d", "#9bd36a"],
      cloud: "#fff",
      edge: ["mushroom", "bush", "tree", "mushroom"],
      acc: "tree",
      fly: ["bird", "cloud", "butterfly"],
    },
    3: {
      g: ["#cfeab0", "#98d072"],
      p: ["#2f8f4a", "#f0a030", "#7aa84a"],
      cloud: "#f4ffe8",
      edge: ["tree", "pine", "tree", "bush"],
      acc: "pine",
      fly: ["bird", "bird", "leaf"],
    },
    4: {
      g: ["#d3f1fb", "#8fd2ee"],
      p: ["#3a9e6a", "#ff9ec4", "#6aa8c9"],
      cloud: "#fff",
      edge: ["reed", "bush", "reed", "rock"],
      acc: "tree",
      fly: ["butterfly", "bird", "bubble"],
    },
    5: {
      g: ["#dcf5bb", "#a6e077"],
      p: ["#3fae5a", "#e5533d", "#d94f4f"],
      cloud: "#fff",
      edge: ["tree", "bush", "flower", "tree"],
      acc: "windmill",
      fly: ["cloud", "cloud", "bird"],
    },
    6: {
      g: ["#fbe3b8", "#eec080"],
      p: ["#c9792b", "#e0a43a", "#a8895a"],
      cloud: "#fff3df",
      edge: ["tree", "pine", "rock", "tree"],
      acc: "tree",
      fly: ["leaf", "bird", "cloud"],
    },
    7: {
      g: ["#e5d2bc", "#c4a183"],
      p: ["#9a7bd1", "#6fd0e0", "#8a7565"],
      cloud: "#f1e6da",
      edge: ["stalagmite", "crystal", "stalagmite", "rock"],
      acc: "crystal",
      fly: ["bat", "firefly", "bat"],
    },
    8: {
      g: ["#e2dad0", "#b9ada0"],
      p: ["#8d8279", "#c0392b", "#b5a998"],
      cloud: "#fff",
      edge: ["rock", "tower", "rock", "pine"],
      acc: "tower",
      fly: ["bird", "cloud", "bird"],
    },
    9: {
      g: ["#ffe6b3", "#ffbf78"],
      p: ["#2fa86a", "#ff7a59", "#e8a65a"],
      cloud: "#fff7ea",
      edge: ["palm", "rock", "palm", "bush"],
      acc: "palm",
      fly: ["bird", "cloud", "bird"],
    },
    10: {
      g: ["#ffd6a0", "#e59a55"],
      p: ["#e5533d", "#ffd24d", "#8a5a2b"],
      cloud: "#ffe9cf",
      edge: ["lantern", "stall", "lantern", "stall"],
      acc: "lantern",
      fly: ["firefly", "firefly", "cloud"],
    },
    11: {
      g: ["#ffeabd", "#f2c577"],
      p: ["#3f9b5a", "#ff8fa8", "#c9a063"],
      cloud: "#fff8e6",
      edge: ["cactus", "rock", "cactus", "deadtree"],
      acc: "cactus",
      fly: ["bird", "cloud", "leaf"],
    },
    12: {
      g: ["#3c3766", "#221e46"],
      p: ["#8a7fd1", "#ff9a3c", "#6a6580"],
      cloud: "#5a5390",
      edge: ["torch", "tower", "torch", "rock"],
      acc: "tower",
      fly: ["bat", "bat", "firefly"],
    },
    13: {
      g: ["#4a74a8", "#2c4a74"],
      p: ["#8a5a2b", "#e8e0cf", "#d9534f"],
      cloud: "#cfe0f2",
      edge: ["boat", "rock", "lantern", "boat"],
      acc: "boat",
      fly: ["bird", "bird", "cloud"],
    },
    14: {
      g: ["#4f6e4c", "#334b38"],
      p: ["#78a24a", "#a4d36b", "#6a5a48"],
      cloud: "#7d9a7a",
      edge: ["deadtree", "reed", "mushroom", "deadtree"],
      acc: "deadtree",
      fly: ["firefly", "bubble", "firefly"],
    },
    15: {
      g: ["#47437a", "#2a2852"],
      p: ["#d9b45b", "#8a7fd1", "#6fd0e0"],
      cloud: "#6a65a8",
      edge: ["gear", "clock", "gear", "pillar"],
      acc: "clock",
      fly: ["star", "firefly"],
    },
    16: {
      g: ["#524d6a", "#37324e"],
      p: ["#a89f93", "#6b9f5a", "#8d8579"],
      cloud: "#7d7899",
      edge: ["pillar", "rock", "pillar", "bush"],
      acc: "pillar",
      fly: ["bat", "leaf", "bird"],
    },
    17: {
      g: ["#6b4630", "#432b1f"],
      p: ["#c0392b", "#d9a441", "#4f7cb8"],
      cloud: "#8a6a50",
      edge: ["book", "torch", "book", "pillar"],
      acc: "book",
      fly: ["firefly", "star"],
    },
    18: {
      g: ["#e9f6ff", "#b4d9f3"],
      p: ["#4f8fb8", "#79c0e8", "#9cc4de"],
      cloud: "#fff",
      edge: ["snowpine", "crystal", "snowpine", "rock"],
      acc: "snowpine",
      fly: ["snow", "bird"],
    },
    19: {
      g: ["#55283a", "#2f1520"],
      p: ["#e5533d", "#ffb12e", "#7a4a4a"],
      cloud: "#7a4050",
      edge: ["rock", "torch", "deadtree", "torch"],
      acc: "torch",
      fly: ["ember", "bat"],
    },
    20: {
      g: ["#321c72", "#140a3a"],
      p: ["#8b5cf6", "#7fe6ff", "#ff7ad9"],
      cloud: "#5a3fb0",
      edge: ["crystal", "planet", "crystal", "rock"],
      acc: "planet",
      fly: ["star", "star"],
    },
  };

  function propEl(name, cls, style) {
    const def = PROPS[name] || PROPS.bush;
    const span = el(
      "span",
      "prop prop--" +
        name +
        (def[0] ? " is-" + def[0] : "") +
        (cls ? " " + cls : ""),
    );
    span.setAttribute("style", style);
    span.innerHTML =
      '<svg viewBox="0 0 48 56" aria-hidden="true">' + def[1] + "</svg>";
    return span;
  }

  function renderScenery(level) {
    const sc = SCENES[level.id] || SCENES[1];
    const scene = ui.scene;
    scene.style.setProperty("--g1", sc.g[0]);
    scene.style.setProperty("--g2", sc.g[1]);
    scene.style.setProperty("--p1", sc.p[0]);
    scene.style.setProperty("--p2", sc.p[1]);
    scene.style.setProperty("--p3", sc.p[2]);
    scene.style.setProperty("--cloud", sc.cloud);

    let seed = level.id * 9301 + 49297;
    const rnd = () => {
      seed = (seed * 9301 + 49297) % 233280;
      return seed / 233280;
    };
    const back = ui["scenery-back"];
    const front = ui["scenery-front"];
    back.textContent = "";
    front.textContent = "";
    const N = 8;
    const pick = (side, i) => sc.edge[(i + side) % sc.edge.length];
    const timing = () =>
      "--dur:" +
      (2.6 + rnd() * 2.4).toFixed(2) +
      "s;--dl:-" +
      (rnd() * 4).toFixed(2) +
      "s;";

    // atas (di belakang papan, hanya bagian atasnya yang terlihat)
    for (let i = 0; i < N; i++) {
      const x = ((i + 1) / (N + 1)) * 100;
      const w = (1.35 * (0.85 + rnd() * 0.35)).toFixed(2);
      back.appendChild(
        propEl(
          pick(0, i),
          "",
          "--w:" +
            w +
            ";left:" +
            x.toFixed(1) +
            "%;top:calc(var(--pad)*.06);transform:translateX(-50%);z-index:" +
            (1 + (i % 2)) +
            ";" +
            timing(),
        ),
      );
    }
    // kiri dan kanan
    for (let side = 1; side <= 2; side++) {
      for (let i = 0; i < N; i++) {
        const y = ((i + 1) / (N + 1)) * 100;
        const w = (1.0 * (0.85 + rnd() * 0.3)).toFixed(2);
        const pos =
          side === 1
            ? "left:calc(var(--pad)*.05)"
            : "right:calc(var(--pad)*.05)";
        back.appendChild(
          propEl(
            pick(side, i),
            "",
            "--w:" +
              w +
              ";" +
              pos +
              ";top:" +
              y.toFixed(1) +
              "%;transform:translateY(-50%);z-index:" +
              (3 + i) +
              ";" +
              timing(),
          ),
        );
      }
    }
    // bawah (di depan papan, tinggi dibatasi agar tidak menutup labirin)
    for (let i = 0; i < N; i++) {
      const x = ((i + 1) / (N + 1)) * 100;
      const w = (0.84 * (0.88 + rnd() * 0.24)).toFixed(2);
      front.appendChild(
        propEl(
          pick(3, i),
          "",
          "--w:" +
            w +
            ";left:" +
            x.toFixed(1) +
            "%;bottom:calc(var(--pad)*.07);transform:translateX(-50%);" +
            timing(),
        ),
      );
    }
    // dua pojok atas diberi benda besar
    back.appendChild(
      propEl(
        sc.acc,
        "prop--acc",
        "--w:1.9;left:calc(var(--pad)*-.15);top:calc(var(--pad)*-.18);z-index:9;" +
          timing(),
      ),
    );
    back.appendChild(
      propEl(
        sc.acc,
        "prop--acc",
        "--w:1.9;right:calc(var(--pad)*-.15);top:calc(var(--pad)*-.18);z-index:9;" +
          timing(),
      ),
    );

    // makhluk dan benda yang bergerak
    sc.fly.forEach((name) => {
      const def = FLY[name];
      if (!def) return;
      const [move, count, size, svg, vb] = def;
      for (let k = 0; k < count; k++) {
        const s = el("span", "fx fx--" + move + " fx--" + name);
        const dur =
          move === "across"
            ? name === "cloud"
              ? 28 + rnd() * 14
              : 9 + rnd() * 7
            : move === "fall"
              ? 6 + rnd() * 5
              : move === "rise"
                ? 5 + rnd() * 4
                : 2.5 + rnd() * 3.5;
        let pos;
        if (move === "across")
          pos =
            "top:calc(var(--pad)*" +
            (name === "cloud"
              ? 0.05 + rnd() * 0.2
              : 0.2 + rnd() * 0.45
            ).toFixed(2) +
            ")";
        else if (move === "fall" || move === "rise") {
          const r = (0.1 + rnd() * 0.7).toFixed(2);
          pos =
            (rnd() < 0.5 ? "left:calc(var(--pad)*" : "right:calc(var(--pad)*") +
            r +
            ")";
        } else {
          const along = (rnd() * 100).toFixed(1) + "%";
          const edge = (0.1 + rnd() * 0.75).toFixed(2);
          const side = Math.floor(rnd() * 4);
          pos =
            side === 0
              ? "left:" + along + ";top:calc(var(--pad)*" + edge + ")"
              : side === 1
                ? "left:" + along + ";bottom:calc(var(--pad)*" + edge + ")"
                : side === 2
                  ? "top:" + along + ";left:calc(var(--pad)*" + edge + ")"
                  : "top:" + along + ";right:calc(var(--pad)*" + edge + ")";
        }
        s.setAttribute(
          "style",
          pos +
            ";--fw:" +
            size +
            ";--dur:" +
            dur.toFixed(2) +
            "s;--dl:-" +
            (rnd() * dur).toFixed(2) +
            "s",
        );
        s.innerHTML =
          '<svg viewBox="' + vb + '" aria-hidden="true">' + svg + "</svg>";
        back.appendChild(s);
      }
    });
  }

  function startLevel(id) {
    const level = levelById(id);
    if (!level || !isUnlocked(id)) return;

    game.level = level;
    game.n = level.size;
    game.data = buildLevelData(level);
    game.x = 0;
    game.y = 0;
    game.hearts = level.hearts;
    game.earned = 0;
    game.mistakes = 0;
    game.steps = 0;
    game.solved = 0;
    game.seen = new Set();
    game.used = new Set();
    game.currentGate = null;
    game.currentQ = null;
    game.answered = false;
    game.active = true;
    game.locked = false;
    game.startedAt = Date.now(); // untuk menghitung lama bermain

    closeModal(ui["modal-question"]);
    closeModal(ui["modal-result"]);

    ui["play-tier"].textContent = tierLabel(level.tier);
    ui["play-tier"].className = "badge badge--" + level.tier;
    // Setiap tingkat punya dunia (latar labirin) sendiri
    ui.board.dataset.world = level.tier;
    ui["play-world"].textContent = t("world." + level.tier);
    ui["play-world"].className = "world-chip world-chip--" + level.tier;
    renderScenery(level); // pohon, bangunan, dan makhluk di pinggir labirin
    ui["play-name"].textContent =
      t("level.word") + " " + level.id + ": " + levelName(level);

    renderBoard();
    updateFog();
    updateHud();
    goTo("play");
  }

  function renderBoard() {
    const board = ui.board;
    const n = game.n;
    board.textContent = "";
    board.style.setProperty("--n", String(n));
    board.style.gridTemplateColumns = "repeat(" + n + ", 1fr)";
    board.style.gridTemplateRows = "repeat(" + n + ", 1fr)";

    game.cells = [];
    game.coinEls = new Map();
    game.gateEls = new Map();

    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        const w = game.data.grid[y][x];
        const key = x + "," + y;
        const cell = el("div", "cell");
        if (w.n) cell.classList.add("wn");
        if (w.w) cell.classList.add("ww");
        if (x === n - 1 && w.e) cell.classList.add("we");
        if (y === n - 1 && w.s) cell.classList.add("ws");
        if (x === 0 && y === 0) cell.classList.add("is-start");
        if (x === n - 1 && y === n - 1) cell.classList.add("is-exit");

        if (game.data.gates.has(key)) {
          const g = el("div", "gate", "?");
          g.setAttribute("aria-hidden", "true");
          cell.appendChild(g);
          game.gateEls.set(key, g);
        } else if (game.data.coins.has(key)) {
          const c = el("div", "coin");
          cell.appendChild(c);
          game.coinEls.set(key, c);
        }
        board.appendChild(cell);
        game.cells.push(cell);
      }
    }

    const player = el("div", "player");
    player.innerHTML = avatarSVG(store.selected);
    game.playerEl = player;
    placePlayer(false);
  }

  function cellAt(x, y) {
    return game.cells[y * game.n + x];
  }

  function placePlayer(animate) {
    const p = game.playerEl;
    p.classList.remove("is-bump");
    if (animate) {
      // memulai ulang animasi lompat
      const clone = p.cloneNode(true);
      game.playerEl = clone;
      cellAt(game.x, game.y).appendChild(clone);
      if (p.parentNode) p.parentNode.removeChild(p);
    } else {
      cellAt(game.x, game.y).appendChild(p);
    }
  }

  function updateFog() {
    const v = game.level.vision;
    const n = game.n;
    game.cells.forEach((cell, i) => {
      if (!v) {
        cell.classList.remove("fog-hidden", "fog-seen");
        return;
      }
      const x = i % n;
      const y = Math.floor(i / n);
      const key = x + "," + y;
      const dist = Math.max(Math.abs(x - game.x), Math.abs(y - game.y));
      const isExit = x === n - 1 && y === n - 1;
      if (dist <= v) game.seen.add(key);
      const seen = game.seen.has(key) || isExit;
      cell.classList.toggle("fog-hidden", !seen);
      cell.classList.toggle("fog-seen", seen && dist > v);
    });
  }

  function updateHud() {
    if (!game.level) return;
    const maxShown = Math.max(game.level.hearts, game.hearts);
    ui["hud-hearts"].textContent =
      "♥".repeat(Math.max(game.hearts, 0)) +
      "♡".repeat(Math.max(maxShown - game.hearts, 0));
    ui["hud-hearts"].setAttribute(
      "aria-label",
      t("hearts.aria", { n: game.hearts }),
    );
    ui["hud-gates"].textContent = game.solved + "/" + game.data.gates.size;
    ui["hud-earned"].textContent = String(game.earned);
    ui["hud-steps"].textContent = String(game.steps);
    ui["heart-count"].textContent = String(store.items.heart || 0);
  }

  /* --- Gerak --- */
  function tryMove(dirKey) {
    if (!game.active || game.locked || view.current !== "play") return;
    const d = DIRS.find((item) => item.k === dirKey);
    if (!d) return;

    if (game.data.grid[game.y][game.x][d.k]) {
      game.playerEl.classList.remove("is-bump");
      void game.playerEl.offsetWidth;
      game.playerEl.classList.add("is-bump");
      SFX.bump();
      return;
    }

    const nx = game.x + d.dx;
    const ny = game.y + d.dy;
    const gate = game.data.gates.get(nx + "," + ny);
    if (gate && !gate.solved) {
      openQuestion(gate);
      return;
    }
    enterCell(nx, ny);
  }

  function floatText(cell, text) {
    const f = el("span", "float-text", text);
    cell.appendChild(f);
    setTimeout(() => {
      if (f.parentNode) f.parentNode.removeChild(f);
    }, 900);
  }

  function enterCell(nx, ny) {
    game.x = nx;
    game.y = ny;
    game.steps += 1;
    placePlayer(true);
    SFX.step();

    const key = nx + "," + ny;
    if (game.data.coins.has(key)) {
      game.data.coins.delete(key);
      const coinEl = game.coinEls.get(key);
      if (coinEl && coinEl.parentNode) coinEl.parentNode.removeChild(coinEl);
      game.earned += CONFIG.coinPoints;
      store.points += CONFIG.coinPoints;
      persist();
      updatePoints(true);
      floatText(cellAt(nx, ny), "+" + CONFIG.coinPoints);
      SFX.coin();
    }

    updateFog();
    updateHud();

    if (nx === game.n - 1 && ny === game.n - 1) finishLevel(true);
  }

  /* --- Modal --- */
  function openModal(modal) {
    modal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeModal(modal) {
    modal.hidden = true;
    if (
      ui["modal-question"].hidden &&
      ui["modal-result"].hidden &&
      ui["modal-guide"].hidden
    )
      document.body.classList.remove("modal-open");
  }

  /* --- Soal --- */
  // Soal yang cocok untuk sebuah level: sama tingkat, dan topik soal sama dengan topik level
  // (level 'mix' menerima semua topik pada tingkat itu).
  function questionPool(level) {
    const same = QUESTIONS.map((q, i) => ({ q, i })).filter(
      (item) => item.q.tier === level.tier,
    );
    const byTopic =
      level.topic === "mix"
        ? same
        : same.filter((item) => item.q.topic === level.topic);
    return byTopic.length ? byTopic : same;
  }

  function pickQuestion(level) {
    const pool = questionPool(level);
    let fresh = pool.filter((item) => !game.used.has(item.i));
    if (!fresh.length) {
      pool.forEach((item) => game.used.delete(item.i));
      fresh = pool;
    }
    const chosen = fresh[Math.floor(Math.random() * fresh.length)];
    game.used.add(chosen.i);
    return chosen.q;
  }

  function setQuestionText(target, text) {
    target.textContent = "";
    const parts = text.split(/_{3,}/);
    parts.forEach((part, i) => {
      if (part) target.appendChild(document.createTextNode(part));
      if (i < parts.length - 1) target.appendChild(el("span", "blank"));
    });
  }

  function openQuestion(gate) {
    game.locked = true;
    game.currentGate = gate;
    game.answered = false;
    game.hintUsed = false;
    const q = pickQuestion(game.level);
    game.currentQ = q;

    ui["q-tier"].textContent = tierLabel(game.level.tier);
    ui["q-tier"].className = "badge badge--" + game.level.tier;
    ui["q-gate"].textContent = t("q.gate", {
      n: gate.num,
      total: game.data.gates.size,
    });
    ui["q-instruction"].textContent = q.instruction || t("ins." + q.type);
    setQuestionText(ui["q-text"], q.q);
    ui["q-body"].textContent = "";
    ui["q-hint"].hidden = true;
    ui["q-feedback"].hidden = true;
    ui["btn-hint"].disabled = false;
    ui["hint-count"].textContent = String(store.items.hint || 0);

    const builders = {
      choice: buildChoice,
      tf: buildTrueFalse,
      type: buildTyping,
      find: buildFind,
      order: buildOrder,
    };
    (builders[q.type] || buildChoice)(q);

    openModal(ui["modal-question"]);
    const first = $(".option, .text-input, .token, .word", ui["q-body"]);
    if (first) first.focus({ preventScroll: true });
  }

  function buildChoice(q) {
    const list = el("div", "options");
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", t("q.choiceAria"));
    shuffle(q.options).forEach((opt, i) => {
      const btn = el("button", "option");
      btn.type = "button";
      btn.dataset.value = opt;
      btn.appendChild(el("span", "option__key", String.fromCharCode(65 + i)));
      btn.appendChild(el("span", "option__text", opt));
      btn.addEventListener("click", () => answerChoice(q, btn));
      list.appendChild(btn);
    });
    ui["q-body"].appendChild(list);
  }

  function answerChoice(q, btn) {
    if (game.answered) return;
    const value = btn.dataset.value;
    const ok = normalize(value) === normalize(q.answer);
    $$(".option", ui["q-body"]).forEach((b) => {
      b.disabled = true;
      if (normalize(b.dataset.value) === normalize(q.answer))
        b.classList.add("is-correct");
    });
    if (!ok) btn.classList.add("is-wrong");

    const blank = $(".blank", ui["q-text"]);
    if (blank && q.q.indexOf("____") !== -1) {
      blank.textContent = q.answer;
      blank.classList.add("is-filled", ok ? "is-ok" : "is-bad");
    }
    resolveAnswer(ok);
  }

  function buildTyping(q) {
    const row = el("div", "fill-row");
    const input = el("input", "text-input");
    input.type = "text";
    input.id = "fill-input";
    input.placeholder = t("q.placeholder");
    input.autocomplete = "off";
    input.autocapitalize = "none";
    input.spellcheck = false;
    input.setAttribute("aria-label", t("q.fillAria"));

    const btn = el("button", "btn btn--primary", t("q.check"));
    btn.type = "button";

    const submit = () => {
      if (game.answered) return;
      if (!normalize(input.value)) {
        input.focus();
        return;
      }
      const ok = q.answer.some((a) => normalize(a) === normalize(input.value));
      input.readOnly = true;
      input.classList.add(ok ? "is-ok" : "is-bad");
      btn.disabled = true;
      const blank = $(".blank", ui["q-text"]);
      if (blank) {
        blank.textContent = q.answer[0];
        blank.classList.add("is-filled", ok ? "is-ok" : "is-bad");
      }
      resolveAnswer(ok);
    };
    btn.addEventListener("click", submit);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submit();
      }
    });
    row.appendChild(input);
    row.appendChild(btn);
    ui["q-body"].appendChild(row);
  }

  /* Benar / Salah */
  function buildTrueFalse(q) {
    const list = el("div", "options options--two");
    list.setAttribute("role", "group");
    list.setAttribute("aria-label", t("q.tfAria"));
    [
      { label: t("q.true"), value: true },
      { label: t("q.false"), value: false },
    ].forEach((opt, i) => {
      const btn = el("button", "option");
      btn.type = "button";
      btn.dataset.value = String(opt.value);
      btn.appendChild(el("span", "option__key", i === 0 ? "✓" : "✕"));
      btn.appendChild(el("span", "option__text", opt.label));
      btn.addEventListener("click", () => answerTrueFalse(q, btn));
      list.appendChild(btn);
    });
    ui["q-body"].appendChild(list);
  }

  function answerTrueFalse(q, btn) {
    if (game.answered) return;
    const ok = btn.dataset.value === String(q.answer);
    $$(".option", ui["q-body"]).forEach((b) => {
      b.disabled = true;
      if (b.dataset.value === String(q.answer)) b.classList.add("is-correct");
    });
    if (!ok) btn.classList.add("is-wrong");
    resolveAnswer(ok);
  }

  /* Cari kata yang salah */
  function buildFind(q) {
    const row = el("div", "token-row");
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", t("q.findAria"));
    q.sentence.split(" ").forEach((word, i) => {
      const btn = el("button", "token", word);
      btn.type = "button";
      btn.dataset.index = String(i);
      btn.addEventListener("click", () => answerFind(q, btn));
      row.appendChild(btn);
    });
    ui["q-body"].appendChild(row);
  }

  function answerFind(q, btn) {
    if (game.answered) return;
    const ok = Number(btn.dataset.index) === q.wrong;
    $$(".token", ui["q-body"]).forEach((b) => {
      b.disabled = true;
      if (Number(b.dataset.index) === q.wrong) b.classList.add("is-correct");
    });
    if (!ok) btn.classList.add("is-wrong");
    resolveAnswer(ok);
  }

  /* Susun kata */
  function orderTokens(sentence) {
    return sentence.replace(/[.?!]+$/, "").split(" ");
  }

  function buildOrder(q) {
    const words = orderTokens(q.answer[0]);
    let order = shuffle(words.map((w, i) => i));
    for (
      let tries = 0;
      tries < 6 && order.every((v, i) => v === i) && words.length > 1;
      tries++
    )
      order = shuffle(order);

    const chosen = [];
    const slots = el("div", "order__slots");
    slots.setAttribute("aria-label", t("q.slotsAria"));
    slots.setAttribute("aria-live", "polite");
    const bank = el("div", "order__bank");
    bank.setAttribute("role", "group");
    bank.setAttribute("aria-label", t("q.bankAria"));
    const actions = el("div", "fill-row");
    const check = el("button", "btn btn--primary", t("q.check"));
    check.type = "button";
    const reset = el("button", "btn btn--ghost", t("q.reset"));
    reset.type = "button";

    const bankBtns = order.map((idx) => {
      const b = el("button", "word", words[idx]);
      b.type = "button";
      b.addEventListener("click", () => {
        if (game.answered || chosen.includes(idx)) return;
        chosen.push(idx);
        draw();
      });
      bank.appendChild(b);
      return { idx, b };
    });

    function draw() {
      slots.textContent = "";
      if (!chosen.length)
        slots.appendChild(el("span", "order__hint", t("q.slotHint")));
      chosen.forEach((idx, pos) => {
        const b = el("button", "word word--chosen", words[idx]);
        b.type = "button";
        b.setAttribute("aria-label", t("q.removeAria", { w: words[idx] }));
        b.addEventListener("click", () => {
          if (game.answered) return;
          chosen.splice(pos, 1);
          draw();
        });
        slots.appendChild(b);
      });
      bankBtns.forEach((item) => {
        item.b.disabled = chosen.includes(item.idx) || game.answered;
      });
    }

    check.addEventListener("click", () => {
      if (game.answered) return;
      if (chosen.length < words.length) {
        toast(t("q.useAll"));
        return;
      }
      const built = chosen.map((i) => words[i]).join(" ");
      const ok = q.answer.some((a) => normalize(a) === normalize(built));
      slots.classList.add(ok ? "is-ok" : "is-bad");
      $$(".word", ui["q-body"]).forEach((b) => {
        b.disabled = true;
      });
      check.disabled = true;
      reset.disabled = true;
      resolveAnswer(ok);
    });
    reset.addEventListener("click", () => {
      if (game.answered) return;
      chosen.length = 0;
      draw();
    });

    actions.appendChild(check);
    actions.appendChild(reset);
    ui["q-body"].appendChild(slots);
    ui["q-body"].appendChild(bank);
    ui["q-body"].appendChild(actions);
    draw();
  }

  function correctText(q) {
    if (q.type === "tf") return q.answer ? t("q.true") : t("q.false");
    if (q.type === "find") {
      const words = q.sentence.split(" ");
      words[q.wrong] = q.fix;
      return words.join(" ");
    }
    const raw = Array.isArray(q.answer) ? q.answer[0] : q.answer;
    return q.q.indexOf("____") !== -1 ? q.q.replace(/_{3,}/, raw) : raw;
  }

  function resolveAnswer(isCorrect) {
    if (game.answered) return;
    game.answered = true;
    ui["btn-hint"].disabled = true;

    const q = game.currentQ;
    const gate = game.currentGate;
    game.lastCorrect = isCorrect;
    let gained = 0;

    if (isCorrect) {
      gate.solved = true;
      game.solved += 1;
      gained = CONFIG.tierPoints[game.level.tier];
      game.earned += gained;
      store.points += gained;
      persist();
      updatePoints(true);
      const gEl = game.gateEls.get(gate.x + "," + gate.y);
      if (gEl && gEl.parentNode) gEl.parentNode.removeChild(gEl);
      cellAt(gate.x, gate.y).classList.add("is-open");
      SFX.ok();
    } else {
      game.hearts -= 1;
      game.mistakes += 1;
      SFX.bad();
    }
    updateHud();

    const box = ui["q-feedback"];
    box.classList.toggle("is-correct", isCorrect);
    box.classList.toggle("is-wrong", !isCorrect);
    ui["fb-icon"].textContent = isCorrect ? "✓" : "✕";
    ui["fb-title"].textContent = t(isCorrect ? "fb.ok" : "fb.bad");
    ui["fb-points"].textContent = isCorrect
      ? t("fb.points", { n: gained })
      : t("fb.lost");
    ui["fb-answer"].textContent = isCorrect
      ? ""
      : t("fb.answer", { a: correctText(q) });
    ui["fb-answer"].hidden = isCorrect;
    ui["fb-explain"].textContent = q.explain;
    ui["btn-q-next"].textContent = t(
      isCorrect ? "fb.next" : game.hearts <= 0 ? "fb.results" : "fb.retry",
    );
    box.hidden = false;
    ui["btn-q-next"].focus({ preventScroll: true });
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function afterQuestion() {
    if (!game.answered) return;
    closeModal(ui["modal-question"]);
    const gate = game.currentGate;

    if (game.lastCorrect) {
      game.locked = false;
      enterCell(gate.x, gate.y);
    } else if (game.hearts <= 0) {
      finishLevel(false);
    } else {
      game.locked = false;
    }
  }

  /* --- Item --- */
  function useHint() {
    if (game.answered || game.hintUsed || !game.currentQ) return;
    if ((store.items.hint || 0) <= 0) {
      toast(t("hint.none"));
      return;
    }
    store.items.hint -= 1;
    persist();
    game.hintUsed = true;
    const q = game.currentQ;

    if (q.type === "choice") {
      const wrong = $$(".option", ui["q-body"]).filter(
        (b) => normalize(b.dataset.value) !== normalize(q.answer),
      );
      const removeCount = Math.max(1, q.options.length - 2);
      shuffle(wrong)
        .slice(0, removeCount)
        .forEach((b) => {
          b.disabled = true;
          b.classList.add("is-eliminated");
        });
    } else {
      ui["q-hint"].textContent =
        t("hint.prefix") +
        (RULE_KEYS.includes(q.rule) ? t("rule." + q.rule) : t("hint.fallback"));
      ui["q-hint"].hidden = false;
    }
    ui["btn-hint"].disabled = true;
    ui["hint-count"].textContent = String(store.items.hint);
  }

  function useHeart() {
    if (!game.active || game.locked) return;
    if ((store.items.heart || 0) <= 0) {
      toast(t("heart.none"));
      return;
    }
    if (game.hearts >= CONFIG.maxHearts) {
      toast(t("heart.full"));
      return;
    }
    store.items.heart -= 1;
    game.hearts += 1;
    persist();
    SFX.ok();
    updateHud();
  }

  /* --- Hasil --- */
  function finishLevel(win) {
    game.active = false;
    game.locked = true;

    const level = game.level;
    const stars = win
      ? game.mistakes === 0
        ? 3
        : game.mistakes <= 2
          ? 2
          : 1
      : 0;
    let bonus = 0;

    if (win) {
      const previous = starsOf(level.id);
      bonus =
        previous === 0
          ? CONFIG.starBonus * stars
          : CONFIG.replayBonus +
            Math.max(stars - previous, 0) * CONFIG.starBonus;
      store.points += bonus;
      store.stars[String(level.id)] = Math.max(previous, stars);
      persist();
      updatePoints(true);
      SFX.win();
    } else {
      SFX.lose();
    }

    ui["res-stars"].textContent = "";
    for (let i = 0; i < 3; i++)
      ui["res-stars"].appendChild(
        el("span", "star" + (i < stars ? " is-on" : ""), "★"),
      );

    ui["res-title"].textContent = t(win ? "res.win" : "res.lose");
    ui["res-sub"].textContent = win
      ? t(stars === 3 ? "res.perfect" : "res.good")
      : t("res.loseSub");

    const rows = [
      [t("res.gates"), game.solved + "/" + game.data.gates.size],
      [t("res.mistakes"), String(game.mistakes)],
      [t("res.steps"), String(game.steps)],
      [t("res.earned"), "+" + game.earned],
    ];
    if (win) rows.push([t("res.bonus"), "+" + bonus]);
    rows.push([t("res.total"), "+" + (game.earned + bonus)]);

    // Catat permainan ini ke riwayat (terbaru di depan, maksimal historyMax)
    store.history.unshift({
      at: Date.now(),
      levelId: level.id,
      win,
      stars,
      mistakes: game.mistakes,
      steps: game.steps,
      gates: game.solved,
      gatesTotal: game.data.gates.size,
      points: game.earned + bonus,
      seconds: Math.max(
        0,
        Math.round((Date.now() - (game.startedAt || Date.now())) / 1000),
      ),
    });
    store.history.length = Math.min(store.history.length, CONFIG.historyMax);
    persist();

    ui["res-list"].textContent = "";
    rows.forEach((row, i) => {
      const li = el("li", i === rows.length - 1 ? "is-total" : "");
      li.appendChild(el("span", "", row[0]));
      li.appendChild(el("strong", "", row[1]));
      ui["res-list"].appendChild(li);
    });

    // Pesan target untuk tingkat berikutnya
    const nextTier = TIER_ORDER[TIER_ORDER.indexOf(level.tier) + 1];
    const goalBox = ui["res-goal"];
    goalBox.hidden = true;
    if (win && nextTier) {
      const g = tierGate(nextTier);
      goalBox.textContent = g.met
        ? t("res.goalMet", { next: tierLabel(nextTier) })
        : t("res.goalNeed", {
            next: tierLabel(nextTier),
            have: g.have,
            need: g.need,
            cur: tierLabel(level.tier),
          });
      goalBox.classList.toggle("is-met", g.met);
      goalBox.hidden = false;
    }

    const nextLevel = levelById(level.id + 1);
    ui["btn-res-next"].hidden = !(win && nextLevel && isUnlocked(nextLevel.id));
    ui["btn-res-next"].dataset.next = nextLevel ? String(nextLevel.id) : "";
    openModal(ui["modal-result"]);
    ui["btn-res-next"].hidden
      ? ui["btn-res-retry"].focus()
      : ui["btn-res-next"].focus();
  }

  function leaveLevel() {
    if (!window.confirm(t("confirm.leave"))) return;
    game.active = false;
    game.locked = true;
    closeModal(ui["modal-question"]);
    goTo("levels");
  }

  /* --- Riwayat permainan --- */
  let histFilter = "all";

  function formatDuration(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return m + ":" + String(s).padStart(2, "0");
  }

  function formatWhen(ms) {
    try {
      return new Date(ms).toLocaleString(lang === "en" ? "en-GB" : "id-ID", {
        day: "numeric",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (e) {
      return new Date(ms).toLocaleString();
    }
  }

  function renderHistory() {
    const all = store.history;

    // Ringkasan
    const wins = all.filter((r) => r.win).length;
    const totalPoints = all.reduce((s, r) => s + (r.points || 0), 0);
    const totalSec = all.reduce((s, r) => s + (r.seconds || 0), 0);
    const stats = [
      [t("hist.played"), String(all.length)],
      [
        t("hist.winrate"),
        all.length ? Math.round((wins / all.length) * 100) + "%" : "-",
      ],
      [t("hist.points"), "+" + totalPoints],
      [t("hist.time"), formatDuration(totalSec)],
    ];
    ui["hist-stats"].textContent = "";
    stats.forEach(([label, value]) => {
      const box = el("div", "stat");
      box.appendChild(el("strong", "", value));
      box.appendChild(el("span", "muted", label));
      ui["hist-stats"].appendChild(box);
    });

    // Filter
    ui["hist-filter"].textContent = "";
    ["all", "win", "lose"].forEach((f) => {
      const b = el(
        "button",
        "hist__chip" + (histFilter === f ? " is-active" : ""),
        t("hist.f." + f),
      );
      b.type = "button";
      b.setAttribute("aria-pressed", String(histFilter === f));
      b.addEventListener("click", () => {
        histFilter = f;
        renderHistory();
      });
      ui["hist-filter"].appendChild(b);
    });
    ui["btn-hist-clear"].hidden = all.length === 0;

    // Daftar
    const rows = all.filter(
      (r) => histFilter === "all" || (histFilter === "win") === !!r.win,
    );
    ui["hist-list"].textContent = "";
    ui["hist-empty"].hidden = rows.length > 0;
    ui["hist-empty-text"].textContent = t(
      all.length ? "hist.emptyFilter" : "hist.empty",
    );
    ui["btn-hist-go"].hidden = all.length > 0;

    rows.forEach((r) => {
      const level = levelById(r.levelId);
      if (!level) return;
      const card = el(
        "article",
        "hist__item hist__item--" + (r.win ? "win" : "lose"),
      );

      const top = el("div", "hist__top");
      top.appendChild(
        el("span", "hist__num hist__num--" + level.tier, String(level.id)),
      );
      const info = el("div", "hist__info");
      info.appendChild(el("strong", "", levelName(level)));
      const tags = el("div", "hist__tags");
      tags.appendChild(
        el("span", "badge badge--" + level.tier, tierLabel(level.tier)),
      );
      tags.appendChild(el("span", "hist__when", formatWhen(r.at)));
      info.appendChild(tags);
      top.appendChild(info);

      const res = el("div", "hist__result");
      res.appendChild(
        el(
          "span",
          "hist__pill hist__pill--" + (r.win ? "win" : "lose"),
          t(r.win ? "hist.win" : "hist.lose"),
        ),
      );
      const st = el("span", "hist__stars");
      for (let i = 0; i < 3; i++)
        st.appendChild(el("i", i < r.stars ? "is-on" : "", "★"));
      res.appendChild(st);
      top.appendChild(res);
      card.appendChild(top);

      const meta = el("div", "hist__meta");
      [
        [t("hist.gates"), r.gates + "/" + r.gatesTotal],
        [t("hist.mistakes"), String(r.mistakes)],
        [t("hist.steps"), String(r.steps)],
        [t("hist.duration"), formatDuration(r.seconds || 0)],
        ["♦", "+" + (r.points || 0)],
      ].forEach(([label, value]) => {
        const m = el("span", "hist__m");
        m.appendChild(el("small", "", label));
        m.appendChild(el("b", "", value));
        meta.appendChild(m);
      });
      card.appendChild(meta);

      if (isUnlocked(level.id)) {
        const again = el(
          "button",
          "btn btn--ghost btn--sm hist__again",
          t("hist.replay"),
        );
        again.type = "button";
        again.addEventListener("click", () => startLevel(level.id));
        card.appendChild(again);
      }
      ui["hist-list"].appendChild(card);
    });
  }

  function clearHistory() {
    if (!window.confirm(t("hist.confirm"))) return;
    store.history = [];
    persist();
    toast(t("hist.cleared"));
    renderHistory();
  }

  /* --- Panduan bermain --- */
  const guide = { step: 0 };

  function guideSlides() {
    return $$(".guide__slide");
  }

  function renderGuide() {
    const slides = guideSlides();
    const total = slides.length;
    guide.step = Math.max(0, Math.min(guide.step, total - 1));
    slides.forEach((s, i) => {
      s.hidden = i !== guide.step;
    });

    ui["guide-dots"].textContent = "";
    for (let i = 0; i < total; i++) {
      ui["guide-dots"].appendChild(
        el(
          "span",
          "guide__dot" +
            (i === guide.step
              ? " is-active"
              : i < guide.step
                ? " is-done"
                : ""),
        ),
      );
    }

    // Angka target diambil dari CONFIG supaya selalu sama dengan aturan game
    $$("[data-goal]").forEach((n) => {
      n.textContent = String(CONFIG.tierTarget[n.dataset.goal]);
    });

    const last = guide.step === total - 1;
    ui["guide-count"].textContent = t("guide.count", {
      n: guide.step + 1,
      total,
    });
    ui["btn-guide-prev"].style.visibility =
      guide.step === 0 ? "hidden" : "visible";
    ui["btn-guide-next"].textContent = t(last ? "guide.start" : "guide.next");
  }

  function openGuide() {
    guide.step = 0;
    renderGuide();
    openModal(ui["modal-guide"]);
    ui["btn-guide-next"].focus({ preventScroll: true });
  }

  function closeGuide() {
    closeModal(ui["modal-guide"]);
    if (!store.guideSeen) {
      store.guideSeen = true;
      persist();
    }
  }

  function nextGuide() {
    if (guide.step >= guideSlides().length - 1) {
      closeGuide();
      goTo("levels");
      return;
    }
    guide.step += 1;
    renderGuide();
  }

  function prevGuide() {
    if (guide.step > 0) {
      guide.step -= 1;
      renderGuide();
    }
  }

  function onGuideKey(e) {
    if (ui["modal-guide"].hidden) return;
    if (e.key === "Escape") closeGuide();
    else if (e.key === "ArrowRight") nextGuide();
    else if (e.key === "ArrowLeft") prevGuide();
    else return;
    e.preventDefault();
    e.stopPropagation();
  }

  function resetData() {
    if (!window.confirm(t("confirm.reset"))) return;
    store = defaultSave();
    persist();
    toast(t("toast.reset"));
    refreshUI();
  }

  /* ---------- 11. INIT ---------- */
  function onKeydown(e) {
    if (!ui["modal-guide"].hidden) return;
    if (view.current !== "play" || !game.active || game.locked) return;
    if (e.target && /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const map = {
      ArrowUp: "n",
      ArrowDown: "s",
      ArrowLeft: "w",
      ArrowRight: "e",
      w: "n",
      s: "s",
      a: "w",
      d: "e",
      W: "n",
      S: "s",
      A: "w",
      D: "e",
    };
    const dir = map[e.key];
    if (!dir) return;
    e.preventDefault();
    tryMove(dir);
  }

  function initSwipe() {
    let sx = 0,
      sy = 0,
      tracking = false;
    ui.board.addEventListener(
      "touchstart",
      (e) => {
        if (e.touches.length !== 1) return;
        sx = e.touches[0].clientX;
        sy = e.touches[0].clientY;
        tracking = true;
      },
      { passive: true },
    );
    ui.board.addEventListener(
      "touchend",
      (e) => {
        if (!tracking) return;
        tracking = false;
        const t = e.changedTouches[0];
        const dx = t.clientX - sx;
        const dy = t.clientY - sy;
        if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
        if (Math.abs(dx) > Math.abs(dy)) tryMove(dx > 0 ? "e" : "w");
        else tryMove(dy > 0 ? "s" : "n");
      },
      { passive: true },
    );
  }

  function init() {
    cacheElements();
    initLang();
    initTheme();

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-view]");
      if (!trigger) return;
      const name = trigger.dataset.view;
      if (VIEWS.includes(name)) goTo(name);
    });
    window.addEventListener("hashchange", () => showView(viewFromHash()));
    document.addEventListener("keydown", onKeydown);

    ui["btn-hist-clear"].addEventListener("click", clearHistory);
    ui["btn-hist-go"].addEventListener("click", () => goTo("levels"));
    ui["btn-open-guide"].addEventListener("click", openGuide);
    ui["btn-open-guide-2"].addEventListener("click", openGuide);
    ui["btn-guide-close"].addEventListener("click", closeGuide);
    ui["guide-backdrop"].addEventListener("click", closeGuide);
    ui["btn-guide-next"].addEventListener("click", nextGuide);
    ui["btn-guide-prev"].addEventListener("click", prevGuide);
    document.addEventListener("keydown", onGuideKey, true);

    ui["theme-toggle"].addEventListener("click", toggleTheme);
    ui["sound-toggle"].addEventListener("click", toggleSound);
    ui["btn-reset-data"].addEventListener("click", resetData);
    ui["btn-continue"].addEventListener("click", () => {
      const id = parseInt(ui["btn-continue"].dataset.level, 10);
      if (Number.isFinite(id)) startLevel(id);
    });
    $$(".lang__btn").forEach((btn) =>
      btn.addEventListener("click", () => setLang(btn.dataset.lang)),
    );

    $$(".dpad__btn").forEach((btn) =>
      btn.addEventListener("click", () => tryMove(btn.dataset.dir)),
    );
    initSwipe();

    ui["btn-leave"].addEventListener("click", leaveLevel);
    ui["btn-heart"].addEventListener("click", useHeart);
    ui["btn-hint"].addEventListener("click", useHint);
    ui["btn-q-next"].addEventListener("click", afterQuestion);

    ui["btn-res-next"].addEventListener("click", () => {
      const id = parseInt(ui["btn-res-next"].dataset.next, 10);
      if (Number.isFinite(id)) startLevel(id);
    });
    ui["btn-res-retry"].addEventListener("click", () => {
      if (game.level) startLevel(game.level.id);
    });
    ui["btn-res-map"].addEventListener("click", () => {
      closeModal(ui["modal-result"]);
      goTo("levels");
    });

    applyLang();
    showView(viewFromHash());

    // Pemain baru langsung melihat panduan sebelum bermain
    if (!store.guideSeen) openGuide();
  }

  init();
})();
