/* KNOW YOUR STYLE — vanilla JS. Scoring logic is pure and exported for tests (test.js). */
'use strict';

/* ---------- DATA (strings grouped for easy i18n later) ---------- */
// scale: 'D' = Dominance item, 'S' = Submissiveness item. rev: reverse-scored (5 - answer).
const DIMENSIONS = {
  L: 'Leadership & Initiative', M: 'Decision Making', C: 'Communication & Assertiveness',
  O: 'Cooperation & Supportiveness', F: 'Conflict Management', I: 'Independence & Adaptability'
};
const QUESTIONS = [
  { dim: 'L', scale: 'D', rev: false, text: 'Ketika berada dalam kelompok, saya cenderung mengambil inisiatif.' },
  { dim: 'L', scale: 'D', rev: false, text: 'Saya biasanya menjadi orang yang mengusulkan langkah pertama saat tim belum bergerak.' },
  { dim: 'L', scale: 'D', rev: true,  text: 'Saya lebih suka menunggu orang lain memulai sebelum ikut bergerak.' },
  { dim: 'L', scale: 'S', rev: false, text: 'Saya nyaman ketika orang lain memegang arahan dan saya mengikuti alurnya.' },
  { dim: 'L', scale: 'S', rev: true,  text: 'Saya merasa kurang nyaman menerima arahan dari orang lain.' },
  { dim: 'M', scale: 'D', rev: false, text: 'Saya nyaman mengambil keputusan ketika situasi membutuhkan tindakan cepat.' },
  { dim: 'M', scale: 'D', rev: true,  text: 'Saya sering menunda keputusan sampai ada orang yang meyakinkan saya.' },
  { dim: 'M', scale: 'S', rev: false, text: 'Sebelum memutuskan sesuatu, saya suka memastikan semua orang sepakat.' },
  { dim: 'M', scale: 'S', rev: false, text: 'Saya merasa lega ketika keputusan akhir diambil oleh orang yang saya percaya.' },
  { dim: 'M', scale: 'S', rev: true,  text: 'Saya jarang mempertimbangkan masukan kelompok jika sudah punya keputusan sendiri.' },
  { dim: 'C', scale: 'D', rev: false, text: 'Saya berani menyampaikan ketidaksetujuan meskipun orang lain memiliki pandangan berbeda.' },
  { dim: 'C', scale: 'D', rev: false, text: 'Saya terbiasa menyampaikan keinginan dengan jelas dan langsung.' },
  { dim: 'C', scale: 'D', rev: true,  text: 'Saya sering menyimpan pendapat agar suasana tetap nyaman.' },
  { dim: 'C', scale: 'S', rev: false, text: 'Saya lebih sering mendengarkan dulu sebelum berbicara.' },
  { dim: 'C', scale: 'S', rev: true,  text: 'Saya cenderung memotong pembicaraan karena ingin segera menyampaikan pendapat.' },
  { dim: 'O', scale: 'D', rev: false, text: 'Saya lebih senang tim bergerak mengikuti rencana yang saya susun.' },
  { dim: 'O', scale: 'D', rev: true,  text: 'Saya lebih mementingkan hasil tim daripada pengakuan atas peran saya.' },
  { dim: 'O', scale: 'S', rev: false, text: 'Saya merasa puas ketika dapat membantu orang lain mencapai tujuannya.' },
  { dim: 'O', scale: 'S', rev: false, text: 'Saya mudah menyesuaikan diri dengan kebutuhan rekan agar kerja sama berjalan lancar.' },
  { dim: 'O', scale: 'S', rev: true,  text: 'Saya jarang meluangkan waktu untuk membantu urusan orang lain.' },
  { dim: 'F', scale: 'D', rev: false, text: 'Saya bersedia membicarakan masalah secara langsung daripada membiarkannya berlarut-larut.' },
  { dim: 'F', scale: 'D', rev: false, text: 'Saat berbeda pendapat, saya mempertahankan posisi dengan tenang namun tegas.' },
  { dim: 'F', scale: 'D', rev: true,  text: 'Saya cenderung mengalah supaya perdebatan cepat selesai.' },
  { dim: 'F', scale: 'S', rev: false, text: 'Dalam konflik, saya mencari titik tengah yang bisa diterima semua pihak.' },
  { dim: 'F', scale: 'S', rev: true,  text: 'Saya jarang bersedia berkompromi ketika pendapat saya berbeda dengan orang lain.' },
  { dim: 'I', scale: 'D', rev: false, text: 'Saya lebih suka menentukan sendiri cara kerja saya.' },
  { dim: 'I', scale: 'D', rev: true,  text: 'Saya merasa lebih tenang ketika orang lain yang menentukan langkah untuk saya.' },
  { dim: 'I', scale: 'S', rev: false, text: 'Saya dapat menyesuaikan peran sesuai kebutuhan situasi.' },
  { dim: 'I', scale: 'S', rev: false, text: 'Saya terbuka mengubah rencana ketika orang lain memberi masukan yang masuk akal.' },
  { dim: 'I', scale: 'S', rev: true,  text: 'Saya sulit mengikuti cara orang lain jika berbeda dari kebiasaan saya.' }
];
const OPTIONS = ['Sangat Tidak Setuju', 'Tidak Setuju', 'Setuju', 'Sangat Setuju'];

const TYPES = {
  DOMINANT: { n: 'THE DOMINANT', i: 'D', tag: 'Takes the lead, moves things forward.',
    desc: 'Anda tegas, berinisiatif, dan nyaman mengambil kendali. Anda cenderung bergerak cepat, jelas soal arah, dan berorientasi pada tindakan.',
    lead: 'Memimpin dari depan dan nyaman memegang tanggung jawab atas arah kelompok.',
    comm: 'Langsung, jelas, dan ringkas. Anda berani menyampaikan ketidaksetujuan.',
    dec: 'Cepat dan percaya diri, terutama saat situasi menuntut tindakan.',
    inter: 'Anda sering menjadi penggerak dalam kelompok dan dipercaya untuk memberi arah.',
    str: ['Leadership', 'Decision making', 'Problem solving', 'Accountability'],
    ch: ['Terkadang kurang memberi ruang bagi pendapat lain', 'Bisa terasa terlalu mengontrol bagi sebagian orang', 'Kolaborasi bisa terlewat saat Anda bergerak cepat'],
    tips: ['Latih bertanya "Menurutmu bagaimana?" sebelum memutuskan.', 'Beri ruang bagi orang lain untuk memimpin bagian tertentu.', 'Dengarkan sampai selesai sebelum merespons.'] },
  SUBMISSIVE: { n: 'THE SUBMISSIVE', i: 'S', tag: 'Listens first, supports with care.',
    desc: 'Anda kooperatif, suportif, dan peka terhadap kebutuhan orang lain. Anda nyaman bekerja dengan arahan yang jelas dan mengutamakan kerja sama.',
    lead: 'Memimpin lewat dukungan: Anda memastikan orang lain terbantu dan tim tetap solid.',
    comm: 'Lembut dan penuh perhatian. Anda pendengar yang baik dan menjaga suasana tetap harmonis.',
    dec: 'Menimbang masukan orang lain dan mengutamakan kesepakatan sebelum bertindak.',
    inter: 'Anda dipercaya sebagai rekan yang dapat diandalkan dan mudah diajak bekerja sama.',
    str: ['Active listening', 'Teamwork', 'Empathy in collaboration', 'Supportiveness'],
    ch: ['Pendapat pribadi bisa kurang tersampaikan', 'Keputusan bisa tertunda menunggu kesepakatan', 'Batasan pribadi kadang sulit ditetapkan'],
    tips: ['Mulai dengan menyampaikan satu pendapat dalam setiap diskusi.', 'Latih mengambil keputusan kecil secara mandiri.', 'Tentukan batasan yang jelas dan sampaikan dengan sopan.'] },
  BALANCED: { n: 'THE BALANCED', i: 'B', tag: 'Can lead, can support.',
    desc: 'Dua sisi Anda sama-sama kuat: Anda mampu mengambil kendali dan juga mendukung orang lain, lalu membagi peran dengan fleksibel.',
    lead: 'Anda bisa memimpin atau mengikuti, tergantung apa yang dibutuhkan kelompok.',
    comm: 'Seimbang antara menyampaikan pendapat dan mendengarkan.',
    dec: 'Menimbang situasi dan orang yang terlibat sebelum memilih bergerak cepat atau berdiskusi.',
    inter: 'Anda sering menjadi jembatan antar peran dan sudut pandang.',
    str: ['Leadership flexibility', 'Collaboration', 'Situational judgment', 'Balanced communication'],
    ch: ['Menentukan prioritas bisa terasa berat', 'Konsistensi keputusan perlu dijaga', 'Terlalu sering menjadi penengah'],
    tips: ['Tetapkan satu atau dua prioritas utama sebelum mulai.', 'Catat alasan keputusan agar tetap konsisten.', 'Sesekali ambil posisi, bukan hanya menengahi.'] },
  ADAPTIVE: { n: 'THE ADAPTIVE', i: 'A', tag: 'Reads the room, shifts with it.',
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
/** Value after reverse scoring: 5 - answer when reversed. */
function itemValue(answer, rev) { return rev ? 5 - answer : answer; }

/** answers: array of 30 numbers (1-4). Returns {dominance, submissiveness} as integers 0-100. */
function calculateScores(answers, questions = QUESTIONS) {
  const sum = { D: 0, S: 0 }, count = { D: 0, S: 0 };
  questions.forEach((q, i) => { sum[q.scale] += itemValue(answers[i], q.rev); count[q.scale]++; });
  const norm = k => Math.round(((sum[k] / count[k] - 1) / 3) * 100);
  return { dominance: norm('D'), submissiveness: norm('S') };
}

/** Mutually exclusive, exhaustive. Uses the rounded integer scores shown to the user. */
function classify(dominance, submissiveness) {
  const diff = dominance - submissiveness;
  if (diff >= 15) return 'DOMINANT';
  if (diff <= -15) return 'SUBMISSIVE';
  return (dominance >= 60 && submissiveness >= 60) ? 'BALANCED' : 'ADAPTIVE';
}

function shareText(type, s) {
  return `My Personality Type: ${TYPES[type].n}\nDominance: ${s.dominance}%\nSubmissiveness: ${s.submissiveness}%\n\nDiscover your personality at Know Your Style.`;
}

if (typeof module !== 'undefined') module.exports = { QUESTIONS, itemValue, calculateScores, classify, shareText, TYPES };

/* ---------- UI ---------- */
if (typeof document !== 'undefined') (function () {
  const KEY = 'kys-progress-v1';
  const $ = id => document.getElementById(id);
  let answers = new Array(QUESTIONS.length).fill(null), idx = 0, result = null;

  /* Storage with error handling (private mode / disabled storage) */
  const store = {
    load() { try { const d = JSON.parse(localStorage.getItem(KEY)); if (d && Array.isArray(d.a) && d.a.length === QUESTIONS.length) return d; } catch (e) {} return null; },
    save() { try { localStorage.setItem(KEY, JSON.stringify({ a: answers, i: idx })); } catch (e) {} },
    clear() { try { localStorage.removeItem(KEY); } catch (e) {} }
  };

  function show(name) {
    document.querySelectorAll('.view').forEach(v => v.hidden = v.id !== 'view-' + name);
    window.scrollTo(0, 0);
    const h = document.querySelector('#view-' + name + ' h1, #view-' + name + ' legend'); if (h) h.focus && h.setAttribute('tabindex', '-1'), h.focus({ preventScroll: true });
  }

  /* Landing: type overview */
  $('type-grid').innerHTML = Object.values(TYPES).map(t => `<div><h3>${t.i} · ${t.n}</h3><p>${t.tag}</p></div>`).join('');
  $('how').onclick = () => $('types').scrollIntoView({ behavior: 'smooth' });
  document.querySelectorAll('[data-go]').forEach(b => b.onclick = () => show(b.dataset.go));
  $('logo').onclick = () => { if (!$('view-assessment').hidden) $('exit').click(); else show('landing'); };

  /* Start / resume */
  $('begin').onclick = () => { startAssessment(); };
  function startAssessment() { show('assessment'); renderQ(); }

  function renderQ(dir) {
    const q = QUESTIONS[idx], card = $('q-form');
    $('q-num').textContent = `Pertanyaan ${idx + 1} dari ${QUESTIONS.length}`;
    $('q-cat').textContent = DIMENSIONS[q.dim];
    $('q-text').textContent = q.text;
    $('q-err').hidden = true;
    $('options').innerHTML = OPTIONS.map((o, i) => `<label class="opt"><input type="radio" name="a" value="${i + 1}"${answers[idx] === i + 1 ? ' checked' : ''}><span><b>${i + 1}</b>${o}</span></label>`).join('');
    $('options').querySelectorAll('input').forEach(r => r.onchange = () => { answers[idx] = +r.value; $('q-err').hidden = true; store.save(); });
    $('pfill').style.width = (idx / QUESTIONS.length * 100) + '%';
    $('pbar').setAttribute('aria-valuenow', idx);
    $('prev').disabled = idx === 0;
    $('next').textContent = idx === QUESTIONS.length - 1 ? 'See result' : 'Next';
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

  /* Exit confirmation */
  $('exit').onclick = () => $('dlg').showModal();
  $('dlg').onclose = () => {
    const v = $('dlg').returnValue;
    if (v === 'leave') show('landing');
    if (v === 'reset') { reset(); show('instructions'); }
  };

  function reset() { answers.fill(null); idx = 0; result = null; store.clear(); }

  function finish() {
    const s = calculateScores(answers);
    result = { s, type: classify(s.dominance, s.submissiveness) };
    store.clear(); // progress removed once the test is complete
    renderResult(); show('result');
  }

  function renderResult() {
    const { s, type } = result, t = TYPES[type];
    $('r-init').textContent = t.i; $('r-tag').textContent = t.tag; $('r-name').textContent = t.n; $('r-desc').textContent = t.desc;
    const bar = (label, v, c) => `<div class="score"><div class="row"><span>${label}</span><span>${v}%</span></div><div class="track" role="img" aria-label="${label} ${v} persen"><i data-w="${v}" style="background:${c}"></i></div></div>`;
    $('r-scores').innerHTML = bar('Dominance Score', s.dominance, '#78856C') + bar('Submissiveness Score', s.submissiveness, '#A39AB7');
    const d = s.dominance - s.submissiveness;
    $('r-diff').textContent = d === 0 ? 'Kedua skor sama besar.' : `Selisih ${Math.abs(d)} poin, lebih tinggi di ${d > 0 ? 'Dominance' : 'Submissiveness'}.`;
    requestAnimationFrame(() => document.querySelectorAll('.track i').forEach(i => i.style.width = i.dataset.w + '%'));
    const card = (h, body) => `<div><h3>${h}</h3>${body}</div>`, ul = a => '<ul>' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
    $('r-insights').innerHTML = card('Leadership Style', `<p>${t.lead}</p>`) + card('Communication Style', `<p>${t.comm}</p>`) + card('Decision Making Style', `<p>${t.dec}</p>`) + card('Interpersonal Style', `<p>${t.inter}</p>`);
    $('r-dev').innerHTML = card('Strengths', ul(t.str)) + card('Potential Challenges', ul(t.ch)) + card('Self-Development Tips', ul(t.tips));
  }

  /* Share: Web Share API, fallback Clipboard, last resort prompt-less message. Only type + scores + link. */
  const toast = m => { $('toast').textContent = m; };
  $('share').onclick = async () => {
    const text = shareText(result.type, result.s), url = location.href.split('#')[0];
    try {
      if (navigator.share) { await navigator.share({ title: 'Know Your Style', text, url }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(text + '\n' + url); toast('Hasil disalin ke clipboard.'); }
    catch (e) { toast('Tidak bisa menyalin otomatis. Salin manual:\n' + text); }
  };

  /* Download PNG via Canvas (1080x1350, local only) */
  $('download').onclick = () => {
    const { s, type } = result, t = TYPES[type], c = document.createElement('canvas'); c.width = 1080; c.height = 1350;
    const x = c.getContext('2d'), F = 'Manrope, DM Sans, Arial, sans-serif';
    x.fillStyle = '#F7F7F5'; x.fillRect(0, 0, 1080, 1350);
    x.fillStyle = '#20211F'; x.font = `800 34px ${F}`; x.fillText('KNOW YOUR STYLE', 90, 120);
    x.fillStyle = '#20211F'; x.beginPath(); x.roundRect(90, 220, 150, 150, 40); x.fill();
    x.fillStyle = '#fff'; x.font = `800 80px ${F}`; x.textAlign = 'center'; x.fillText(t.i, 165, 325); x.textAlign = 'left';
    x.fillStyle = '#20211F'; x.font = `800 84px ${F}`; x.fillText(t.n, 90, 500);
    x.fillStyle = '#78856C'; x.font = `600 38px ${F}`; x.fillText(t.tag, 90, 565, 900);
    [['Dominance', s.dominance, '#78856C'], ['Submissiveness', s.submissiveness, '#A39AB7']].forEach(([l, v, col], k) => {
      const y = 720 + k * 170;
      x.fillStyle = '#20211F'; x.font = `600 38px ${F}`; x.fillText(l, 90, y);
      x.textAlign = 'right'; x.fillText(v + '%', 990, y); x.textAlign = 'left';
      x.fillStyle = '#E7E8E3'; x.beginPath(); x.roundRect(90, y + 24, 900, 28, 14); x.fill();
      x.fillStyle = col; x.beginPath(); x.roundRect(90, y + 24, Math.max(28, 900 * v / 100), 28, 14); x.fill();
    });
    x.fillStyle = '#777A73'; x.font = `400 28px ${F}`; x.fillText('Discover How You Think, Act, and Interact.', 90, 1240);
    x.fillText('Refleksi kepribadian, bukan diagnosis.', 90, 1285);
    c.toBlob(b => {
      if (!b) { toast('Gagal membuat gambar.'); return; }
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = 'know-your-style-' + type.toLowerCase() + '.png';
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }, 'image/png');
  };

  $('retake').onclick = () => { reset(); show('instructions'); };

  /* Init: resume saved progress */
  const saved = store.load();
  if (saved && saved.a.some(v => v != null)) {
    answers = saved.a; idx = Math.min(Math.max(+saved.i || 0, 0), QUESTIONS.length - 1);
    startAssessment();
  }
})();
