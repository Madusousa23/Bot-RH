const $ = s => document.querySelector(s);
const stage = $('#stage'), log = $('#log'), form = $('#form'), input = $('#input');
const status = $('#status'), voiceBox = $('#voice'), mouth = $('#mouthOpen');

$('#botName').textContent = CONFIG.nomeBot;
$('#title').textContent = 'RH da ' + CONFIG.empresa;
document.title = 'RH da ' + CONFIG.empresa;

// voz feminina: procura uma voz pt-BR feminina e, se não houver, sobe o tom
let voice = null, voiceIsFemale = false;
const FEM = /maria|francisca|luciana|fernanda|vit[oó]ria|camila|thalita|raquel|helena|giovanna|feminin|female|google/i;
const MALE = /daniel|felipe|antonio|ant[oô]nio|jorge|ricardo|masculin|\bmale\b/i;
function pickVoice() {
  if (!('speechSynthesis' in window)) return;
  const all = speechSynthesis.getVoices();
  const br = all.filter(v => /pt[-_]BR/i.test(v.lang));
  const pt = br.length ? br : all.filter(v => /^pt/i.test(v.lang));
  voice = pt.find(v => FEM.test(v.name) && !MALE.test(v.name)) || pt.find(v => !MALE.test(v.name)) || pt[0] || null;
  voiceIsFemale = !!voice && FEM.test(voice.name) && !MALE.test(voice.name);
}
if ('speechSynthesis' in window) { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; }

let token = 0, mouthTimer = null, waveTimer = null;
const norm = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim();

function setTalking(on) {
  stage.classList.toggle('talking', on);
  status.textContent = on ? 'Falando…' : 'Online';
  clearInterval(mouthTimer);
  if (on) {
    mouthTimer = setInterval(() => {
      mouth.style.transform = 'scale(' + (0.85 + Math.random() * 0.25).toFixed(2) + ',' + (0.2 + Math.random() * 0.8).toFixed(2) + ')';
    }, 110);
  }
}

function wave(ms = 2600) {
  stage.classList.add('waving');
  clearTimeout(waveTimer);
  waveTimer = setTimeout(() => stage.classList.remove('waving'), ms);
}

function addMsg(text, who) {
  const d = document.createElement('div');
  d.className = 'msg ' + who;
  d.textContent = text;
  log.appendChild(d);
  log.scrollTop = log.scrollHeight;
  return d;
}

function botSay(text) {
  const my = ++token;
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  setTalking(true);
  const el = addMsg('', 'bot');

  if (voiceBox.checked && 'speechSynthesis' in window) {
    el.textContent = text;
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'pt-BR';
    if (voice) u.voice = voice;
    u.pitch = voiceIsFemale ? 1.1 : 1.45;
    u.rate = 1.03;
    const stop = () => { if (my === token) setTalking(false); };
    u.onend = stop; u.onerror = stop;
    speechSynthesis.speak(u);
    setTimeout(stop, text.length * 90 + 2000);
    return;
  }

  let i = 0;
  const step = Math.max(15, Math.min(35, 2500 / text.length));
  const t = setInterval(() => {
    if (my !== token) return clearInterval(t);
    el.textContent = text.slice(0, ++i);
    log.scrollTop = log.scrollHeight;
    if (i >= text.length) { clearInterval(t); setTalking(false); }
  }, step);
}

function findAnswer(q) {
  const nq = ' ' + norm(q) + ' ';
  let best = null, top = 0;
  for (const item of FAQ) {
    let score = 0;
    for (const k of item.keywords) {
      const nk = norm(k);
      if (nq.includes(' ' + nk + ' ') || (nk.length > 4 && nq.includes(nk))) score += nk.split(' ').length + 1;
    }
    if (score > top) { top = score; best = item; }
  }
  return best;
}

function reply(q) {
  const n = norm(q);
  if (/^(oi|ola|bom dia|boa tarde|boa noite|e ai)\b/.test(n)) { wave(); return 'Olá! Como posso ajudar com o RH hoje?'; }
  if (/\b(obrigad|valeu|thanks)/.test(n)) return 'Por nada! Se tiver outra dúvida, é só perguntar.';
  const hit = findAnswer(q);
  if (hit) return hit.a;
  return 'Não encontrei essa resposta. Tente usar outras palavras ou fale com o RH: ' + CONFIG.emailRH + ' ou ' + CONFIG.telefoneRH + '.';
}

function ask(q) {
  q = q.trim();
  if (!q) return;
  addMsg(q, 'user');
  setTimeout(() => botSay(reply(q)), 350);
}

form.addEventListener('submit', e => { e.preventDefault(); const q = input.value; input.value = ''; ask(q); });

FAQ.slice(0, 6).forEach(item => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = item.q;
  b.onclick = () => ask(item.q);
  $('#chips').appendChild(b);
});

wave();
botSay(CONFIG.saudacao);
