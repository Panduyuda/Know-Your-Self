/* KNOW YOUR SELF — vanilla JS. Scoring is pure and exported for tests (test.js). */
'use strict';

/* ---------- DATA ---------- */
const CONTEXTS = { S: 'Social Interaction', D: 'Decision Making', R: 'Personal Relationship', E: 'Everyday Situations',
  C: 'Conflict & Negotiation', T: 'Trust & Boundaries', I: 'Initiative & Responsibility' };

/* Indicator per answer meaning (1-4 scale, each axis independent).
   D = takes the lead, S = entrusts/follows, B = shares both, A = situational/neutral. */
const MEANING = { D: { d: 4, s: 1 }, S: { d: 1, s: 4 }, B: { d: 3, s: 3 }, A: { d: 2, s: 2 } };
/* Display order of the meanings [D,S,B,A] varies per question (position never reveals meaning). */
const PERMS = [[0,1,2,3],[2,0,3,1],[3,2,1,0],[1,3,0,2],[2,3,0,1],[1,0,3,2]];

/* [context, kind(S=scenario,R=reflective,P=preference), question, D, S, B, A] */
const ITEMS = [
['S','S','Kelompok temanmu belum menentukan tujuan akhir pekan. Biasanya kamu…','Menyusun rencana singkat dan mengajak semua ikut.','Menunggu ide muncul, lalu ikut yang paling disepakati.','Menyampaikan usul, lalu mencari titik temu bersama.','Melihat suasana dulu, lalu menyesuaikan dengan kebutuhan kelompok.'],
['D','S','Dua rekan berbeda pendapat dan waktu hampir habis. Kamu…','Memutuskan dengan cepat dan menjelaskan alasannya.','Membantu keduanya didengar dan mengikuti hasil akhirnya.','Menawarkan opsi gabungan yang bisa diterima keduanya.','Menilai mana yang paling masuk akal untuk situasi saat itu.'],
['R','S','Orang dekat menawarkan bantuan saat kamu sedang sibuk. Kamu…','Memilih menyelesaikannya sendiri dengan caramu.','Menerimanya dengan lega dan menyerahkan sebagian urusan.','Membagi tugas dengan jelas sesuai kemampuan masing-masing.','Melihat dulu seberapa perlu bantuannya.'],
['E','S','Rencana makan malam berubah mendadak di menit terakhir. Kamu…','Langsung mengusulkan alternatif dan mengatur ulang.','Mengikuti saja rencana baru dari yang lain.','Mendiskusikan pilihan baru bersama sambil mengusulkan satu.','Santai dan menikmati apa pun yang terjadi.'],
['C','S','Seseorang mengkritik hasil kerjamu di depan orang lain. Kamu…','Menanggapi langsung dan mempertahankan alasanmu.','Mendengarkan sampai selesai dan menjaga suasana tetap tenang.','Mengakui yang benar, lalu menjelaskan sudut pandangmu.','Menunda tanggapan sampai situasinya lebih tenang.'],
['T','S','Kamu baru mengenal seseorang yang tampak bisa diandalkan. Kepercayaanmu…','Diberikan setelah kamu mengujinya dengan caramu sendiri.','Tumbuh mudah ketika dia konsisten dan hangat.','Tumbuh bertahap, saling terbuka secara seimbang.','Bergantung pada konteks dan seberapa dekat hubungannya.'],
['I','S','Ada tugas bersama yang tidak jelas siapa penanggung jawabnya. Kamu…','Mengambil tanggung jawab dan membagi pekerjaan.','Menawarkan diri membantu siapa pun yang memimpin.','Mengusulkan pembagian peran lewat diskusi singkat.','Mengisi bagian yang paling kosong tanpa banyak bicara.'],
['S','S','Di sebuah pesta, kamu bertemu banyak orang yang belum dikenal. Kamu…','Membuka percakapan lebih dulu.','Menunggu dan menyambut ketika ada yang menyapa.','Menyapa satu-dua orang lalu membiarkan obrolan mengalir.','Mengamati suasana, lalu bergabung di kelompok yang terasa pas.'],
['D','S','Kamu harus memilih tempat tinggal baru bersama orang lain. Kamu…','Menentukan kriteria dan memilih yang paling sesuai.','Mengikuti pilihan yang membuat yang lain paling nyaman.','Membandingkan opsi bersama dan memutuskan berdua.','Menunggu sampai ada pilihan yang terasa paling tepat.'],
['C','S','Teman terus menunda hal yang sudah kalian sepakati. Kamu…','Menagih terang-terangan dan menetapkan batas waktu.','Memberi pengertian dan menunggu dia siap.','Mengajaknya bicara berdua untuk mencari solusi.','Menyesuaikan rencana agar tidak bergantung padanya.'],
['T','S','Seseorang memberi masukan tentang caramu mengatur hidup. Kamu…','Menimbang sendiri lalu mengambil yang kamu anggap perlu.','Mempertimbangkannya serius karena menghargai perhatiannya.','Berterima kasih dan mendiskusikan bagian yang cocok.','Mencatatnya dan melihat apakah relevan nanti.'],
['E','S','Kamu tiba di tempat baru dan petunjuk jalannya membingungkan. Kamu…','Menentukan rute sendiri dan memimpin jalan.','Bertanya kepada orang sekitar dan mengikuti arahannya.','Mencocokkan peta dengan saran orang di sekitar.','Menjelajah santai sambil menyesuaikan arah.'],
['I','S','Proyek bersama mulai kehilangan arah. Kamu…','Mengambil alih dan menetapkan arah baru.','Mendukung siapa pun yang mencoba meluruskannya.','Mengajak semua menyepakati ulang tujuan.','Mengerjakan bagianmu sambil melihat apa yang dibutuhkan.'],
['S','S','Teman mengajakmu mencoba kegiatan yang benar-benar baru. Kamu…','Menjadi yang pertama mencoba.','Ikut dan mempercayai arahan pemandunya.','Mencoba bersama dan saling mengamati.','Memutuskan setelah tahu detail kegiatannya.'],
['C','S','Kamu menegosiasikan jadwal yang tidak cocok dengan jadwalmu. Kamu…','Menyampaikan syarat dengan jelas dan bertahan.','Menyesuaikan jadwalmu agar semua lancar.','Mencari jadwal yang sama-sama adil.','Menunggu opsi lain muncul sebelum menentukan.'],
['R','S','Orang dekatmu sedang tertekan. Kamu…','Menawarkan solusi konkret dan membantu mengaturnya.','Menemaninya dan mengikuti apa yang dia butuhkan.','Mendengarkan, lalu menawarkan saran bila diminta.','Membaca suasananya dan menyesuaikan caramu hadir.'],
['D','S','Ada peluang bagus, tetapi hasilnya tidak pasti. Kamu…','Mengambilnya dengan perhitungan dan siap menanggung risikonya.','Meminta pendapat orang yang kamu percaya sebelum melangkah.','Menimbang untung-rugi bersama orang terdekat.','Menunggu sampai kondisinya lebih jelas.'],
['T','S','Seseorang meminta waktumu saat kamu butuh istirahat. Kamu…','Menolak dengan tegas dan menawarkan waktu lain.','Meluangkan waktu karena ingin ada untuknya.','Menjelaskan kondisimu dan mencari kompromi.','Melihat dulu seberapa mendesak permintaannya.'],
['D','R','Saat menghadapi keputusan penting, yang paling kamu pertimbangkan adalah…','Tujuan akhir dan hasil yang ingin dicapai.','Perasaan dan kenyamanan orang-orang terdekat.','Keseimbangan antara tujuan dan perasaan semua pihak.','Kondisi dan waktu yang paling tepat.'],
['I','R','Dalam kerja sama, kondisi yang paling membuatmu nyaman adalah…','Aku punya ruang menentukan arah.','Arahannya jelas dan aku bisa fokus mendukung.','Peran dibagi adil dan komunikasi terbuka.','Peran bisa bergeser sesuai kebutuhan.'],
['E','R','Ketika rencana tidak berjalan sesuai harapan, kamu biasanya…','Segera menyusun langkah pengganti.','Menerimanya dan membantu memperbaiki bersama.','Mengevaluasi bersama lalu menyusun ulang.','Melihat peluang baru dari situasi yang berubah.'],
['T','R','Seberapa mudah kamu mempercayakan tanggung jawab penting kepada orang lain?','Tidak mudah; aku lebih tenang bila ikut mengawasi.','Mudah, selama aku percaya pada orangnya.','Cukup mudah dengan kesepakatan yang jelas.','Tergantung orang dan situasinya.'],
['D','R','Saat merasa ragu, yang paling membantumu adalah…','Mengambil satu langkah nyata dan melihat hasilnya.','Mendengar keyakinan orang yang kupercaya.','Berdiskusi sambil mencoba satu langkah kecil.','Memberi waktu agar pikiran lebih jernih.'],
['S','R','Setelah kerja kelompok selesai, kamu paling puas jika…','Hasilnya sesuai visi yang kupegang.','Semua orang merasa terbantu dan tim kompak.','Hasilnya bagus dan prosesnya terasa adil.','Prosesnya fleksibel dan tidak menekan siapa pun.'],
['C','R','Ketika kamu membuat kesalahan, reaksi pertamamu adalah…','Mengakui dan langsung memperbaikinya sendiri.','Meminta maaf dan menanyakan cara memperbaikinya.','Mengakui, lalu mencari solusi bersama.','Memikirkan dulu apa yang bisa dipelajari.'],
['T','R','Bagimu, batasan pribadi lebih terasa sebagai…','Aturan yang kutetapkan dan kujaga sendiri.','Kesepakatan yang tumbuh dari rasa saling percaya.','Hal yang dibicarakan terbuka oleh kedua pihak.','Sesuatu yang bisa bergeser sesuai konteks.'],
['S','P','Kegiatan bersama terasa paling menyenangkan ketika…','Aku yang menyusun alurnya.','Ada yang memandu dan aku tinggal menikmati.','Kami menyusunnya bersama.','Alurnya terbuka dan bisa berubah.'],
['E','P','Kamu lebih menyukai aktivitas yang…','Direncanakan matang dengan targetku.','Sudah diatur oleh orang yang kupercaya.','Direncanakan sebagian, sisanya spontan.','Berkembang spontan tanpa rencana.'],
['R','P','Pola komunikasi yang paling cocok bagimu adalah…','Singkat, jelas, dan langsung ke inti.','Lembut, sabar, dan penuh perhatian.','Terbuka dua arah dengan giliran bicara seimbang.','Menyesuaikan nada dengan lawan bicara.'],
['I','P','Menghadapi hal baru, langkah pertamamu ditentukan oleh…','Keputusanku sendiri.','Arahan atau contoh dari orang berpengalaman.','Diskusi dengan orang yang paham.','Rasa ingin tahu sambil melihat perkembangan.']
];

/* Build structured questions; opts are in display order, each carrying its indicator values. */
const KEYS = ['D', 'S', 'B', 'A'];
const QUESTIONS = ITEMS.map((it, i) => ({
  ctx: it[0], kind: it[1], text: it[2],
  opts: PERMS[i % PERMS.length].map(k => ({ m: KEYS[k], t: it[3 + k], d: MEANING[KEYS[k]].d, s: MEANING[KEYS[k]].s }))
}));

const TYPES = {
  DOMINANT: { card: 'Kecenderungan mengambil inisiatif, menentukan arah, dan bertanggung jawab dalam situasi tertentu.', n: 'THE DOMINANT', i: 'D', tag: 'Initiative, direction, responsibility.',
    desc: 'Anda tegas, berinisiatif, dan nyaman mengambil kendali. Anda cenderung bergerak cepat, jelas soal arah, dan berorientasi pada tindakan.',
    lead: 'Memimpin dari depan dan nyaman memegang tanggung jawab atas arah kelompok.',
    comm: 'Langsung, jelas, dan ringkas. Anda berani menyampaikan ketidaksetujuan.',
    dec: 'Cepat dan percaya diri, terutama saat situasi menuntut tindakan.',
    inter: 'Anda sering menjadi penggerak dalam kelompok dan dipercaya untuk memberi arah.',
    str: ['Leadership', 'Decision making', 'Problem solving', 'Accountability'],
    ch: ['Terkadang kurang memberi ruang bagi pendapat lain', 'Bisa terasa terlalu mengontrol bagi sebagian orang', 'Kolaborasi bisa terlewat saat Anda bergerak cepat'],
    tips: ['Latih bertanya "Menurutmu bagaimana?" sebelum memutuskan.', 'Beri ruang bagi orang lain untuk memimpin bagian tertentu.', 'Dengarkan sampai selesai sebelum merespons.'] },
  SUBMISSIVE: { card: 'Kecenderungan memberi kepercayaan, menerima arahan, dan memberi ruang bagi orang lain untuk memutuskan.', n: 'THE SUBMISSIVE', i: 'S', tag: 'Listens first, supports with care.',
    desc: 'Anda kooperatif, suportif, dan peka terhadap kebutuhan orang lain. Anda nyaman bekerja dengan arahan yang jelas dan mengutamakan kerja sama.',
    lead: 'Memimpin lewat dukungan: Anda memastikan orang lain terbantu dan tim tetap solid.',
    comm: 'Lembut dan penuh perhatian. Anda pendengar yang baik dan menjaga suasana tetap harmonis.',
    dec: 'Menimbang masukan orang lain dan mengutamakan kesepakatan sebelum bertindak.',
    inter: 'Anda dipercaya sebagai rekan yang dapat diandalkan dan mudah diajak bekerja sama.',
    str: ['Active listening', 'Teamwork', 'Empathy in collaboration', 'Supportiveness'],
    ch: ['Pendapat pribadi bisa kurang tersampaikan', 'Keputusan bisa tertunda menunggu kesepakatan', 'Batasan pribadi kadang sulit ditetapkan'],
    tips: ['Mulai dengan menyampaikan satu pendapat dalam setiap diskusi.', 'Latih mengambil keputusan kecil secara mandiri.', 'Tentukan batasan yang jelas dan sampaikan dengan sopan.'] },
  BALANCED: { card: 'Kemampuan menyesuaikan posisi antara memimpin dan mengikuti berdasarkan situasi.', n: 'THE BALANCED', i: 'B', tag: 'Can lead, can support.',
    desc: 'Dua sisi Anda sama-sama kuat: Anda mampu mengambil kendali dan juga mendukung orang lain, lalu membagi peran dengan fleksibel.',
    lead: 'Anda bisa memimpin atau mengikuti, tergantung apa yang dibutuhkan kelompok.',
    comm: 'Seimbang antara menyampaikan pendapat dan mendengarkan.',
    dec: 'Menimbang situasi dan orang yang terlibat sebelum memilih bergerak cepat atau berdiskusi.',
    inter: 'Anda sering menjadi jembatan antar peran dan sudut pandang.',
    str: ['Leadership flexibility', 'Collaboration', 'Situational judgment', 'Balanced communication'],
    ch: ['Menentukan prioritas bisa terasa berat', 'Konsistensi keputusan perlu dijaga', 'Terlalu sering menjadi penengah'],
    tips: ['Tetapkan satu atau dua prioritas utama sebelum mulai.', 'Catat alasan keputusan agar tetap konsisten.', 'Sesekali ambil posisi, bukan hanya menengahi.'] },
  ADAPTIVE: { card: 'Fleksibilitas menghadapi perubahan situasi dan dinamika interaksi.', n: 'THE ADAPTIVE', i: 'A', tag: 'Reads the room, shifts with it.',
    desc: 'Anda tidak terpaku pada satu peran. Anda menyesuaikan diri dengan konteks dan mempertimbangkan situasi sebelum bertindak.',
    lead: 'Anda mengambil peran yang dibutuhkan momen itu, bukan peran yang tetap.',
    comm: 'Menyesuaikan gaya bicara dengan lawan bicara dan situasi.',
    dec: 'Kontekstual: Anda mengumpulkan gambaran situasi sebelum menentukan pilihan.',
    inter: 'Anda mudah menyesuaikan diri dengan berbagai tipe orang dan suasana.',
    str: ['Adaptability', 'Situational awareness', 'Flexibility', 'Open-mindedness'],
    ch: ['Prioritas bisa kurang jelas', 'Ketegasan perlu ditingkatkan saat diperlukan', 'Kebutuhan pribadi bisa terabaikan'],
    tips: ['Tulis tiga hal yang paling penting bagi Anda.', 'Latih menyatakan pilihan dengan jelas di situasi penting.', 'Sisihkan waktu untuk menanyakan kebutuhan diri sendiri.'] }
};

/* ---------- PURE SCORING FUNCTIONS ---------- */
/** answers: array of 30 chosen display positions (1-4). Returns integer scores 0-100 per axis.
    Each chosen option carries its own d and s values (1-4); axes are independent.
    Reverse direction is expressed in the option mapping (e.g. entrusting = low d, high s). */
function calculateScores(answers, questions = QUESTIONS) {
  let d = 0, s = 0;
  questions.forEach((q, i) => { const o = q.opts[answers[i] - 1]; d += o.d; s += o.s; });
  const norm = v => Math.round(((v / questions.length - 1) / 3) * 100);
  return { dominance: norm(d), submissiveness: norm(s) };
}

/** Mutually exclusive, exhaustive. Uses the rounded integer scores shown to the user. */
function classify(dominance, submissiveness) {
  const diff = dominance - submissiveness;
  if (diff >= 15) return 'DOMINANT';
  if (diff <= -15) return 'SUBMISSIVE';
  return (dominance >= 60 && submissiveness >= 60) ? 'BALANCED' : 'ADAPTIVE';
}

function shareText(type, s) {
  return `My Personality Type: ${TYPES[type].n}\nDominance: ${s.dominance}%\nSubmission: ${s.submissiveness}%\n\nDiscover your hidden side at Know Your Self.`;
}

if (typeof module !== 'undefined') module.exports = { QUESTIONS, MEANING, calculateScores, classify, shareText, TYPES, CONTEXTS };

/* ---------- UI ---------- */
if (typeof document !== 'undefined') (function () {
  const KEY = 'kys-progress-v2', AGE = 'kys-age-21';
  const $ = id => document.getElementById(id);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let answers = new Array(QUESTIONS.length).fill(null), idx = 0, result = null, ageOK = false;
  const THEME = { DOMINANT: ['#702D42', '#B79A65'], SUBMISSIVE: ['#2B2B2B', '#C5C5C8'], BALANCED: ['#1A1A1A', '#B79A65'], ADAPTIVE: ['#451B2B', '#A34B5F'] };
  const ICON = {
    D: '<svg viewBox="0 0 40 40"><path d="M20 5 36 33H4Z"/><path d="M20 15v10"/></svg>',
    S: '<svg viewBox="0 0 40 40"><rect x="8" y="18" width="24" height="17" rx="3"/><path d="M13 18v-5a7 7 0 0 1 14 0v5"/></svg>',
    B: '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="14"/><path d="M20 6v28"/></svg>',
    A: '<svg viewBox="0 0 40 40"><path d="M3 24c6-14 11 14 17 0s11 14 17 0"/></svg>'
  };
  const CARD_COL = { D: '#B79A65', S: '#C5C5C8', B: '#EAE5DC', A: '#A34B5F' };

  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
    load() { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.a) && d.a.length === QUESTIONS.length) return d; } catch (e) {} return null; },
    save() { this.set(KEY, JSON.stringify({ a: answers, i: idx })); }
  };

  /* Navigation. Nothing except the age views is reachable until age is confirmed. */
  function show(name) {
    if (!ageOK && name !== 'age' && name !== 'denied') name = 'age';
    document.querySelectorAll('.view').forEach(v => v.hidden = v.id !== 'view-' + name);
    window.scrollTo(0, 0);
    const h = document.querySelector('#view-' + name + ' h1, #view-' + name + ' legend');
    if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }); }
  }

  /* Age gate (self-confirmation only; no identity data) */
  $('age-yes').onclick = () => { ageOK = true; store.set(AGE, '1'); show('landing'); };
  $('age-no').onclick = () => show('denied');
  $('age-retry').onclick = () => show('age');
  function wipe() { store.del(KEY); store.del(AGE); ageOK = false; answers.fill(null); idx = 0; result = null; show('age'); }
  $('wipe').onclick = wipe;

  /* Landing */
  $('type-grid').innerHTML = Object.entries(TYPES).map(([k, t]) => `<div style="--tc:${CARD_COL[t.i]}"><span aria-hidden="true">${ICON[t.i]}</span><h3>${t.n}</h3><p>${t.card}</p></div>`).join('');
  $('how').onclick = () => $('types').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => show(b.dataset.go));
  $('logo').onclick = () => { if (!$('view-assessment').hidden) $('exit').click(); else show('landing'); };
  if (!reduce) addEventListener('scroll', () => { $('art').style.transform = `translateY(${Math.min(scrollY, 400) * 0.15}px)`; }, { passive: true });

  $('begin').onclick = () => { show('assessment'); renderQ(); };

  function renderQ(dir) {
    const q = QUESTIONS[idx], card = $('q-form'), n = QUESTIONS.length;
    $('q-num').textContent = `Question ${String(idx + 1).padStart(2, '0')} / ${n}`;
    $('q-cat').textContent = CONTEXTS[q.ctx];
    $('q-text').textContent = q.text;
    $('q-err').hidden = true;
    $('q-done').textContent = `${answers.filter(v => v != null).length} dari ${n} terjawab`;
    $('options').innerHTML = q.opts.map((o, i) => `<label class="opt"><input type="radio" name="a" value="${i + 1}"${answers[idx] === i + 1 ? ' checked' : ''}><span><b>${i + 1}</b><em style="font-style:normal"></em></span></label>`).join('');
    $('options').querySelectorAll('.opt').forEach((l, i) => {
      l.querySelector('em').textContent = q.opts[i].t; // textContent: never injects markup
      l.querySelector('input').onchange = e => { answers[idx] = +e.target.value; $('q-err').hidden = true; $('q-done').textContent = `${answers.filter(v => v != null).length} dari ${n} terjawab`; store.save(); };
    });
    $('pfill').style.width = (idx / n * 100) + '%';
    $('pbar').setAttribute('aria-valuenow', idx);
    $('prev').disabled = idx === 0;
    $('next').textContent = idx === n - 1 ? 'Finish' : 'Next';
    card.classList.remove('slide-l', 'slide-r'); void card.offsetWidth;
    if (dir) card.classList.add(dir > 0 ? 'slide-r' : 'slide-l');
    store.save();
  }
  $('prev').onclick = () => { if (idx > 0) { idx--; renderQ(-1); } };
  $('next').onclick = () => {
    if (answers[idx] == null) { $('q-err').hidden = false; return; }
    if (idx < QUESTIONS.length - 1) { idx++; renderQ(1); } else finish();
  };
  $('q-form').onsubmit = e => { e.preventDefault(); $('next').click(); };

  $('exit').onclick = () => $('dlg').showModal();
  $('dlg').onclose = () => {
    const v = $('dlg').returnValue;
    if (v === 'leave') show('landing');
    if (v === 'reset') { reset(); show('instructions'); }
  };
  function reset() { answers.fill(null); idx = 0; result = null; store.del(KEY); }

  function finish() {
    const s = calculateScores(answers);
    result = { s, type: classify(s.dominance, s.submissiveness) };
    store.del(KEY); // progress removed once complete
    renderResult(); show('loading');
    setTimeout(() => show('result'), reduce ? 0 : 1100);
  }

  function renderResult() {
    const { s, type } = result, t = TYPES[type], th = THEME[type];
    const root = $('view-result'); root.style.setProperty('--t1', th[0]); root.style.setProperty('--t2', th[1]);
    $('r-init').innerHTML = `<span style="display:block;width:44px;height:44px;stroke:${th[1]};fill:none;stroke-width:2">${ICON[t.i]}</span>`;
    $('r-tag').textContent = t.tag; $('r-name').textContent = t.n; $('r-desc').textContent = t.desc;
    const bar = (label, v, c) => `<div class="score"><div class="row"><span>${label}</span><span>${v}%</span></div><div class="track" role="img" aria-label="${label} ${v} persen"><i data-w="${v}" style="background:${c}"></i></div></div>`;
    $('r-scores').innerHTML = bar('Dominance', s.dominance, '#B79A65') + bar('Submission', s.submissiveness, '#A34B5F');
    const d = s.dominance - s.submissiveness;
    $('r-diff').textContent = d === 0 ? 'Kedua skor sama besar.' : `Selisih ${Math.abs(d)} poin, lebih tinggi di ${d > 0 ? 'Dominance' : 'Submission'}.`;
    requestAnimationFrame(() => setTimeout(() => document.querySelectorAll('.track i').forEach(i => i.style.width = i.dataset.w + '%'), 60));
    const card = (h, b) => `<div><h3>${h}</h3>${b}</div>`, ul = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
    $('r-insights').innerHTML = card('Leadership Style', `<p>${t.lead}</p>`) + card('Communication Style', `<p>${t.comm}</p>`) + card('Decision Making Style', `<p>${t.dec}</p>`) + card('Interpersonal Style', `<p>${t.inter}</p>`);
    $('r-dev').innerHTML = card('Core Strengths', ul(t.str)) + card('Potential Blind Spots', ul(t.ch)) + card('Growth Insights', ul(t.tips));
  }

  /* Share: Web Share API, fallback Clipboard. Only type + scores + link; never answers. */
  const toast = m => { $('toast').textContent = m; };
  const siteURL = () => location.protocol.startsWith('http') ? location.href.split('#')[0] : '';
  $('share').onclick = async () => {
    const text = shareText(result.type, result.s), url = siteURL();
    try { if (navigator.share) { await navigator.share(url ? { title: 'Know Your Self', text, url } : { title: 'Know Your Self', text }); return; } }
    catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url ? text + '\n' + url : text); toast('Hasil disalin ke clipboard.'); }
    catch (e) { toast('Tidak bisa menyalin otomatis. Salin manual:\n' + text); }
  };

  /* Download PNG via Canvas, 1080x1350, fully local */
  $('download').onclick = () => {
    const { s, type } = result, t = TYPES[type], th = THEME[type], c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    const x = c.getContext('2d'), H = '"Cormorant Garamond", Georgia, serif', B = 'Montserrat, Arial, sans-serif', gold = '#B79A65';
    x.fillStyle = '#101010'; x.fillRect(0, 0, 1080, 1350);
    const g = x.createRadialGradient(540, 420, 40, 540, 420, 760); g.addColorStop(0, th[0] === '#1A1A1A' || th[0] === '#2B2B2B' ? '#3a3a3a' : th[0]); g.addColorStop(1, '#101010');
    x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
    x.strokeStyle = gold; x.lineWidth = 2; x.strokeRect(50, 50, 980, 1250);
    x.fillStyle = gold; x.font = `600 28px ${B}`; x.textAlign = 'center'; x.fillText('K N O W   Y O U R   S E L F', 540, 135);
    x.save(); x.translate(540, 360); x.rotate(Math.PI / 4); x.strokeStyle = th[1]; x.lineWidth = 3; x.strokeRect(-70, -70, 140, 140); x.restore();
    x.fillStyle = th[1]; x.font = `600 88px ${H}`; x.fillText(t.i, 540, 392);
    x.fillStyle = '#EAE5DC'; x.font = `600 92px ${H}`; x.fillText(t.n, 540, 600);
    x.fillStyle = gold; x.font = `italic 600 40px ${H}`; x.fillText(t.tag, 540, 665, 880);
    x.textAlign = 'left';
    [['DOMINANCE', s.dominance, '#B79A65'], ['SUBMISSION', s.submissiveness, '#A34B5F']].forEach(([l, v, col], k) => {
      const y = 820 + k * 150;
      x.fillStyle = '#EAE5DC'; x.font = `600 28px ${B}`; x.fillText(l, 120, y);
      x.textAlign = 'right'; x.fillText(v + '%', 960, y); x.textAlign = 'left';
      x.fillStyle = '#2c2a29'; x.fillRect(120, y + 24, 840, 16);
      x.fillStyle = col; x.fillRect(120, y + 24, Math.max(6, 840 * v / 100), 16);
    });
    x.textAlign = 'center'; x.fillStyle = '#A29D98'; x.font = `500 26px ${B}`;
    x.fillText('Explore Your Power. Understand Your Nature.', 540, 1170);
    x.fillStyle = gold; x.fillText(siteURL().replace(/^https?:\/\//, '') || 'Know Your Self · 21+', 540, 1230, 880);
    c.toBlob(b => {
      if (!b) { toast('Gagal membuat gambar.'); return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'know-your-self-' + type.toLowerCase() + '.png';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }, 'image/png');
  };

  $('retake').onclick = () => { reset(); show('instructions'); };

  /* Init */
  ageOK = store.get(AGE) === '1';
  const saved = ageOK && store.load();
  if (saved && saved.a.some(v => v != null)) { answers = saved.a; idx = Math.min(Math.max(+saved.i || 0, 0), QUESTIONS.length - 1); show('assessment'); renderQ(); }
  else show(ageOK ? 'landing' : 'age');
})();
