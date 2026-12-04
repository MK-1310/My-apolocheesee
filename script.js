/* =============================================================
   EDIT EVERYTHING IN THIS CONFIG BLOCK, the rest just works.

   - pages: 3 pages. Left = her achievements (2-3 each),
            right = your story for that page.
   - story / final note: separate paragraphs with a blank line.
   - music: put your song in /assets as music.mp3
            (the button stays hidden until the file exists).
   - knowing she said YES (one or both):
       1) ntfyTopic: install the free "ntfy" app, subscribe to a
          long random topic like "farzan-letter-8x2kq7", and paste
          the same name here. You get a notification when she
          taps yes.
       2) whatsappNumber: your number with country code, no +
          (e.g. "919876543210"). She gets a button that opens
          WhatsApp with a message to you.
   ============================================================= */
const CONFIG = {
  nickname: "Bunny",
  sealLetter: "B",            // the letter pressed into the wax seal

  introLines: [
    "I owe you an apology.",
    "a proper one, this time.",
    "so I wrote it down for you."
  ],

  pages: [
    {
      chapter: "chapter one",
      title: "Things she conquered",
      achievements: [
        { title: "Cracked FOSSEE 3 times", detail: "twice for herself, and once for this Mr. Dumb" },
        { title: "Scored a good GPA", detail: "in the toughest and roughest semester" },
        { title: "Speaking and answer framing", detail: "her skills here are simply the best" }
      ],
      story: {
        title: "How could you be dumb?",
        text: `Someone cracked the FOSSEE thing 3 times. Even for Mr. Dumbest, the person who was way too lazy to get his own name on the list. Because of WHO?! Obviously you, Bunny. Whose grace gave me the IITB tag on my resume and saved me a 10k kinda expense on some stupid thing.

Juniors can't crack FOSSEE even once. And no matter how much work AI does, it still needs human feedback, and you have to invest so much brain to make things work out. And Maharani doesn't stop at 1 or 2, she goes for 3, 4 projects. Woh toh I insisted ki itna mat karo, varna Maharani was in full flow.....

Who did this much for anyone in this world? You did, for me, Bunny 🥹... HOW could you be dumb...

The toughest sem, the last one. Living in a mental state where people tend to seek validation for too many things, and in the end it disturbs the whole thing, wastes so much time and brings so much negativity. But still, my Maharani scored a decent, good GPA. And and and, the sweet flexing thing: we studied 4 hours there and scored almost the best score we could in PLA, remember?! Unse toh way zyada aa gaye the, even mere se 2-3 marks zyada aaye the 😂..... How could Maharani not be good at things, or anything....

In the iON interview, 6 hours before, in the morning, Maharani with so little context could elaborate an answer for 2-3 minutes, which is a skill tbh..... I can't do it. Many people can't do it, they just go silent in that situation, seriously.....

Who am I to perceive ki Maharani ko kuch nahi aata. Mereko nahi aati cheezein, and yeh sab toh main seekh bhi sakta hoon.... 1 mahine mein bhi Infosys nahi nikaal paya. Sabka aaya, duniya jahan ka, mera nahi aaya 😂 Kisi ko tell this and he/she goes like, what a dumbo, getting his name on the list when he couldn't even prep in 1 month.`
      }
    },
    {
      chapter: "chapter two",
      title: "Things she carries",
      achievements: [
        { title: "Aware of public and current affairs", detail: "and multi-talented on top of it" },
        { title: "Handles way too many people", detail: "and all of their expectations" },
        { title: "Best at quick decision making", detail: "while the rest of us are still thinking" }
      ],
      story: {
        title: "Let me be the one you rely on",
        text: `I sit in front of a laptop the whole day, didn't even have a phone, and still didn't know about current affairs. What a kiddish thing one can think of, but it's true.... Mereko affairs pata hi nahi.. YK it, and you have views on them too.....

And the words.. "Use of nothing".. No wayy Bunnyy. Duniya jahan aapse cheezein puchta hai, sabko handle karte ho, itne sab ko. Isme agar main bhi aa jaun ki yeh karke de do, yeh bata do, yeh pata kar do, toh fir same hi ho gaya na.....

People being dependent on you, ab isme main bhi add ho jaun, then it doesn't make sense. You also deserve one person whom you can rely on blindly, ki yeh bol diya toh I will follow, mereko apna dimaag nahi lagana, faltu mein kyun lagaun aisa..... Depend toh main bhi hoon.... DUNIYA fill for fidelity, I didn't.... People do things, I often forget... I can't manage things. There, who comes to the rescue? You, Bunnyy... I used to ask for your views there, ki aisa batana, am I going good, or are we going good...

27 jaane wali cheez par sab aapse hi advice leke gaye the na. Ab isme agar main bhi aa jata ki you tell, then yeh toh fir unbalanced distribution ho gaya. I try ki you can rely on me, after these many people relying on you. "Sia yeh bata do", "Sia isme kya hoga".... Pehle bhi people relied on you, abhi bhi people rely on you.... I want to be that person whom you can rely on and rest, and I also rely on you baba. Just, I try to be the decision maker here for you, and you'll be the decision maker for the rest of the people.....

Haan, meri telepathy skill achi nahi, toh thoda scene hai, woh I will improve, and will get better at decision making. And agar itna hi nothing nothing lag raha, main rely kar jaun aap par?!! 😂

Mujhe acha lagta hai aapki cheezein sort karna jab log entangle kar dete hain..... Badtameez people.... and badtameezi mein 🤧......`
      }
    },
    {
      chapter: "chapter three",
      // no achievements here: this chapter is just your note, it flows across pages
      achievements: [],
      story: {
        label: "a note",
        title: "From your Mr. Dumb",
        text: `Baba, trust me, I am no one to make a comment like that, and I am not weighted enough to mean it either... Main jiska Capgemini nahi nikla, Infosys nahi nikla (duniya gets selected there), company mein apply karna bhool jaata, mails miss kar deta, work priority nahi aati. Literally, ENGLISH SPEAKING mein I'm the worst till now, ek online assessment nahi nikaal paya..... EVEN in the NVIDIA test, I couldn't even copy the code properly..... Then who the hell am I to mark such things and think of you as a dumbo person..... I should be named Mr. Dumbo, who can't crack anything.....

And bhaiiii, you have wayy too much talent. Yeh itni si baat se, and academics mein insecure kyun hona.... Aise feel nahi karte, itna heavy..... Jo bol raha, like koi bhi, me or anyone, usko kaunsa woh sab aata jo aapko aata hai.... Haina? Am I wrong here, say!??

I really care about you, meri cute si Bunnyy, and I didn't think of you as dumb, or no use, or anything. Mereko roz raat mein baat karni hoti hai, main karta hi hoon insist baat karne ke liye, and you always come. Doesn't matter baat kar pa rahe ho ya nahi, thak rahe ho, cold hai, you always come whenever I ask..... What more can I ask for!??? Mereko ek person mil gya who share same vibe .... More good ki nerd ni mai toh vella hu timepass krta rheta, Hota kch ni hai usse 1% bhi ..... I am too grateful I Have Youuuu 😌.

Wait, I just remembered the whole Japanese thing. Who guided!??? You na, I ask you for things, I rely baba, I rely. Show nahi kar pata, but I rely. Bas I want ki when people ask you for wayy too many things, I can handle you there, ache se..... Acha person nahi banna hai 😂 comforting banna hai thoda sa, ki when you feel heavy or anything, you can talk to me without any thought.... Haan, I'm irritating most of the time, I will take care of it....

Abhi note ko end karta hoon, bada hota ja raha, idk itna padhoge bhi aap ya nahi 😂..... Just kidding, ik you will read it 😌 You are a lil cute kiddo to me baba, and I am Mr. Dumb, okssss......

Abhi plisss smile. FORGIVE ME pliss for it. Pakka nahi karunga agli baar se. Pata nahi kyun aise baat karne laga hoon, change karunga baat karna aisa...... Okss...... I care about you, sachiii. Trust me on this, pliss.

At the end maine aapko firse rula hi diya.... I am Dil se so Sorryyyyy for it baba sachiii bahut bur lagta jb aap emotionally break ho and extra bura lgta jb meri wajah se ho. Ek punishmment due for this workss !?? Silent treatment ni uske alava kich bhi oksss.

I am still here, I am so sorry aisa feel krna pada firse..... I am 100% responsible aapka me issue ni hai yeh sachii😅 Yeh mera issue hai i made u upset again...

Be Happyy Alwaysss!!!!! Abse aisa kuch ni bolunga pakka think og 100 times before speaking. 🫡  Ek smile krdiyega ab Kl Plissss. 😁`
      }
    }
  ],

  storySignature: "your Mr. Dumb",

  noTexts: ["No", "are you sure?", "think again", "please?", "not this one", "it's moving, isn't it", "the other button", "still no?", "okay, catch me then"],
  askSubs: [
    "take your time. (but also, please)",
    "that button seems shy.",
    "the other one is right there.",
    "it keeps growing, have you noticed?",
    "I can do this all night.",
    "just one little tap."
  ],

  finalNote: `Reallyyyy Thank youuu bunnyy Maaf krdiyaa..... agli baar se ni hoga My words to you and pleaseee Maar peet krlo na silent treatment toh Jaan nikaalta hai sidhe 🥹

Chalo ni hoga firse yeh I will assure ek baari aur trsut krliye plisss. You are so sweeett!!!!!✨ `,
  finalSignOff: "Always Greatfull!!!",

  ntfyTopic: "",
  whatsappNumber: "",
  whatsappText: "I said yes. You're forgiven.",

  pageSound: true,            // soft paper sound when a page turns

  musicSrc: "assets/music.mp3",
  musicVolume: 0.5
};

/* ============================================================= */

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const frame = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
const isPhone = () => window.matchMedia("(max-width: 760px)").matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const paras = (t) => t.trim().split(/\n\s*\n/).map((x) => `<p>${esc(x.trim())}</p>`).join("");
const ROMAN = ["i", "ii", "iii", "iv", "v", "vi", "vii", "viii", "ix", "x"];
const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch (_) {} };

/* tiny seeded random, so the hand-drawn lines look the same every visit */
function rng(seed) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
function wobble(seed, w = 300, h = 6) {
  const r = rng(seed);
  let d = `M${(1 + r() * 3).toFixed(1)} ${(h / 2 + (r() - .5) * 2).toFixed(1)}`;
  const segs = 5;
  for (let i = 1; i <= segs; i++) {
    const x = (w / segs) * i - (i === segs ? 2 + r() * 6 : 0);
    const cx = x - w / segs / 2;
    d += ` Q${cx.toFixed(1)} ${(h / 2 + (r() - .5) * 4).toFixed(1)} ${x.toFixed(1)} ${(h / 2 + (r() - .5) * 2.4).toFixed(1)}`;
  }
  return d;
}
function ringPath(seed) {
  const r = rng(seed), pts = [];
  const start = r() * Math.PI * 2, turns = 1.12;
  for (let i = 0; i <= 26; i++) {
    const a = start + (i / 26) * Math.PI * 2 * turns;
    const rad = 18 + (r() - .5) * 2.2 + (i / 26) * 1.6;
    pts.push([22 + Math.cos(a) * rad, 22 + Math.sin(a) * rad * .92]);
  }
  return "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" L");
}
function deckle(el, seed) {
  const r = rng(seed), j = () => (r() * 2.4).toFixed(2), N = 46, pts = [];
  for (let i = 0; i <= N; i++) pts.push(`${(i / N * 100).toFixed(2)}% ${j()}px`);
  for (let i = 0; i <= N; i++) pts.push(`calc(100% - ${j()}px) ${(i / N * 100).toFixed(2)}%`);
  for (let i = N; i >= 0; i--) pts.push(`${(i / N * 100).toFixed(2)}% calc(100% - ${j()}px)`);
  for (let i = N; i >= 0; i--) pts.push(`${j()}px ${(i / N * 100).toFixed(2)}%`);
  el.style.clipPath = `polygon(${pts.join(",")})`;
}

/* soft paper rustle, made on the fly (no file needed) */
let actx;
function rustle() {
  if (!CONFIG.pageSound) return;
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    if (actx.state === "suspended") actx.resume();
    const dur = 0.38, n = Math.floor(actx.sampleRate * dur);
    const buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) {
      const t = i / n;
      const env = Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.3)), 2) * (1 - t * .6);
      d[i] = (Math.random() * 2 - 1) * env * (0.55 + 0.45 * Math.random());
    }
    const src = actx.createBufferSource(); src.buffer = buf;
    const hp = actx.createBiquadFilter(); hp.type = "highpass"; hp.frequency.value = 700;
    const bp = actx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 2400; bp.Q.value = 0.5;
    const g = actx.createGain(); g.gain.value = 0.11;
    src.connect(hp).connect(bp).connect(g).connect(actx.destination);
    src.start();
  } catch (_) {}
}

let state = "scene-intro";
function showScene(id) {
  $$(".scene").forEach((s) => s.classList.toggle("active", s.id === id));
  state = id;
}

$$("[data-nick]").forEach((el) => (el.textContent = CONFIG.nickname));
$("#sealLetter").textContent = CONFIG.sealLetter;

/* ---------------------------- music ---------------------------- */
const audio = $("#bgm");
const musicBtn = $("#musicBtn");
let musicOk = true, musicOn = false;
audio.addEventListener("error", () => { musicOk = false; musicBtn.classList.add("missing"); });
audio.src = CONFIG.musicSrc;
audio.volume = 0;

function fadeTo(target, ms = 1500) {
  const start = audio.volume, t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / ms);
    audio.volume = Math.max(0, Math.min(1, start + (target - start) * k));
    if (k < 1) requestAnimationFrame(step);
    else if (target === 0) audio.pause();
  };
  requestAnimationFrame(step);
}
function startMusic() {
  if (!musicOk || musicOn) return;
  audio.play().then(() => { musicOn = true; musicBtn.classList.add("on"); fadeTo(CONFIG.musicVolume); }).catch(() => {});
}
musicBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  if (musicOn) { musicOn = false; musicBtn.classList.remove("on"); fadeTo(0, 600); }
  else startMusic();
});

/* --------------------- tilt (mouse / gyroscope) --------------------- */
const tilt = { x: 0, y: 0 };
let gyroAsked = false;
function onOrient(e) {
  if (e.gamma == null) return;
  tilt.x = Math.max(-1, Math.min(1, e.gamma / 30));
  tilt.y = Math.max(-1, Math.min(1, (e.beta - 45) / 30));
}
function askGyro() {
  if (gyroAsked) return;
  gyroAsked = true;
  try {
    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      DeviceOrientationEvent.requestPermission().then((p) => { if (p === "granted") addEventListener("deviceorientation", onOrient); }).catch(() => {});
    } else addEventListener("deviceorientation", onOrient);
  } catch (_) {}
}
addEventListener("pointermove", (e) => {
  if (e.pointerType !== "mouse") return;
  tilt.x = (e.clientX / innerWidth) * 2 - 1;
  tilt.y = (e.clientY / innerHeight) * 2 - 1;
});
addEventListener("pointerdown", askGyro, { once: true });

/* ============================ 1. envelope ============================ */
const env = $("#env");
const envStage = $("#envStage");
const introLine = $("#introLine");

async function introLines() {
  await sleep(1600);
  for (let i = 0; i < CONFIG.introLines.length; i++) {
    if (state !== "scene-intro") return;
    introLine.classList.add("swap");
    await sleep(700);
    introLine.textContent = CONFIG.introLines[i];
    introLine.classList.remove("swap");
    await sleep(2600);
  }
}

let tx = 0, ty = 0;
function envTilt() {
  if (state !== "scene-intro") return;
  tx += (tilt.x - tx) * 0.08;
  ty += (tilt.y - ty) * 0.08;
  if (!opened) env.style.transform = `rotateY(${tx * 12}deg) rotateX(${-ty * 9}deg)`;
  requestAnimationFrame(envTilt);
}
requestAnimationFrame(envTilt);

let opened = false;
async function openLetter() {
  if (opened) return;
  opened = true;
  askGyro();
  startMusic();
  buzz(15);
  envStage.classList.add("leaving");
  $(".intro-copy").classList.add("leaving");
  env.style.transform = "none";
  env.classList.add("open");
  await sleep(480);
  env.classList.add("flap-behind");
  await sleep(450);
  env.classList.add("rise");
  await sleep(1150);

  showScene("scene-book");
  const u = $("#unfold");
  await frame();
  u.classList.add("grow");
  await sleep(700);
  u.classList.add("open-top");
  await sleep(650);
  u.classList.add("open-bot");
  await sleep(850);
  await bookReady;
  if (!pf) await buildBook();
  $("#book").classList.add("show");
  markSeen();
  u.classList.add("fade");
}
env.addEventListener("click", openLetter);
env.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") openLetter(); });

/* ============================ 2. the book (page curl) ============================ */
const stage = $("#flipStage");
let pf = null, pageEls = [], landscape = false, built = null, builtKey = "";

const sprigDoodle = `<svg class="sprig-doodle" viewBox="0 0 120 60"><use href="#sprig"/></svg>`;
const inkRule = (seed) => `<svg class="ink-rule" viewBox="0 0 100 10" preserveAspectRatio="none"><path pathLength="100" d="${wobble(seed, 100, 10)}"/></svg>`;

function winsHTML(ci) {
  const p = CONFIG.pages[ci];
  const wins = p.achievements.map((a, k) => `
    <li class="win" style="--i:${k}">
      <span class="num"><svg class="ring" viewBox="0 0 44 44"><path pathLength="100" d="${ringPath(ci * 10 + k + 3)}"/></svg><b>${k + 1}</b></span>
      <span class="t">${esc(a.title)}</span>
      ${a.detail ? `<span class="d">${esc(a.detail)}</span>` : ""}
      <svg class="ink-line" viewBox="0 0 300 6" preserveAspectRatio="none"><path pathLength="100" d="${wobble(ci * 31 + k * 7 + 11)}"/></svg>
    </li>`).join("");
  return `<div class="pf-inner wins-page">
            <div><p class="eyebrow">${esc(p.chapter || "")} &nbsp;·&nbsp; her wins</p><h2>${esc(p.title || "")}</h2>${inkRule(ci * 5 + 2)}</div>
            <ul class="wins">${wins}</ul>
            <p class="folio">{{n}}</p>
          </div>`;
}
const storyHead = (ci) => {
  const p = CONFIG.pages[ci];
  return `${sprigDoodle}<div><p class="eyebrow">${esc(p.chapter || "")} &nbsp;·&nbsp; ${esc(p.story.label || "the story")}</p><h2>${esc(p.story.title || "")}</h2>${inkRule(ci * 5 + 3)}</div>`;
};
const runningHead = (ci) => `<p class="running">${esc(CONFIG.pages[ci].story.title || "")}</p>`;
const fillerHTML = () => `<div class="pf-inner filler"><svg class="sprig-big" viewBox="0 0 120 60"><use href="#sprig"/></svg><p class="note">turn the page</p><p class="folio">{{n}}</p></div>`;

/* lays the story out word by word, so it flows onto as many pages as it needs */
function paginate(ci, W, H) {
  const ch = CONFIG.pages[ci];
  const m = document.createElement("div");
  m.className = "pf-page";
  m.style.cssText = `position:absolute;left:-10000px;top:0;width:${W}px;height:${H}px;visibility:hidden;`;
  document.body.appendChild(m);
  const out = [];
  let first = true, body;
  const start = () => {
    m.innerHTML = `<div class="pf-inner">${first ? storyHead(ci) : runningHead(ci)}<div class="story"></div><p class="folio">{{n}}</p></div>`;
    body = m.querySelector(".story");
  };
  const over = () => {
    const last = body.lastElementChild;
    return !!last && last.offsetTop + last.offsetHeight > body.clientHeight - 6;
  };
  const flush = () => { out.push(m.innerHTML); first = false; start(); };
  start();

  const paras = ch.story.text.trim().split(/\n\s*\n/).map((t) => t.trim().replace(/\s+/g, " "));
  if (ci === CONFIG.pages.length - 1 && CONFIG.storySignature) paras.push({ sig: CONFIG.storySignature });

  paras.forEach((para, pi) => {
    if (para.sig) {
      const el = document.createElement("p");
      el.className = "signed"; el.textContent = para.sig;
      body.appendChild(el);
      if (over() && body.children.length > 1) { el.remove(); flush(); body.appendChild(el); }
      return;
    }
    const words = para.split(" ");
    let el = document.createElement("p");
    if (pi === 0) el.className = "lead";
    body.appendChild(el);
    let txt = "";
    for (let i = 0; i < words.length;) {
      const t = txt ? txt + " " + words[i] : words[i];
      el.textContent = t;
      if (over() && !(body.children.length === 1 && !txt)) {
        if (txt) el.textContent = txt; else el.remove();
        flush();
        el = document.createElement("p");
        if (txt) el.className = "cont";
        body.appendChild(el);
        txt = "";
      } else { txt = t; i++; }
    }
  });
  out.push(m.innerHTML);
  m.remove();
  return out;
}

function buildPages(W, H) {
  const list = [];
  CONFIG.pages.forEach((_, ci) => {
    if (landscape && list.length % 2 === 1) list.push({ html: fillerHTML(), ci: ci - 1 });
    if (CONFIG.pages[ci].achievements && CONFIG.pages[ci].achievements.length) list.push({ html: winsHTML(ci), ci });
    paginate(ci, W, H).forEach((h) => list.push({ html: h, ci }));
  });
  if (landscape && list.length % 2 === 1) list.push({ html: fillerHTML(), ci: CONFIG.pages.length - 1 });
  return list;
}

function visibleIdx() {
  const i = pf ? pf.getCurrentPageIndex() : 0;
  if (!landscape) return [i];
  const left = i % 2 === 0 ? i : i - 1;
  return [left, left + 1].filter((x) => x < pageEls.length);
}
function atEnd() {
  const v = visibleIdx();
  return v[v.length - 1] >= pageEls.length - 1;
}
function markSeen() {
  visibleIdx().forEach((i) => pageEls[i] && pageEls[i].classList.add("seen"));
}
function updateChrome() {
  const v = visibleIdx(), total = pageEls.length;
  const ci = +(pageEls[v[0]] ? pageEls[v[0]].dataset.ci : 0);
  $("#counter").textContent = v.length > 1 ? `pages ${v[0] + 1}–${v[1] + 1} of ${total}` : `page ${v[0] + 1} of ${total}`;
  $("#sideTag").textContent = CONFIG.pages[ci] ? CONFIG.pages[ci].chapter : "";
  $("#prevBtn").disabled = v[0] === 0;
  $("#nextBtn").innerHTML = atEnd() ? `one last thing <span class="arr">&rarr;</span>` : `next <span class="arr">&rarr;</span>`;
  $("#progressFill").style.width = ((v[v.length - 1] + 1) / total * 100).toFixed(1) + "%";
}

async function buildBook(keepChapter) {
  if (!window.St || !St.PageFlip) return;
  // fonts load lazily, so ask for them explicitly before measuring text
  if (document.fonts && document.fonts.load) {
    await Promise.race([
      Promise.all(["300 18px Kalam", "italic 400 30px 'Cormorant Garamond'", "400 18px 'Cormorant Garamond'", "500 18px 'Cormorant Garamond'", "400 30px 'Pinyon Script'"]
        .map((f) => document.fonts.load(f, "Aa").catch(() => {}))),
      sleep(3000)
    ]);
    await Promise.race([document.fonts.ready, sleep(1500)]);
  }
  landscape = !isPhone();
  const SW = stage.clientWidth, SH = stage.clientHeight;
  if (!SW || !SH) return;
  let pw = landscape ? Math.floor(SW / 2) : SW;
  let ph = SH;
  if (landscape) pw = Math.min(pw, Math.floor(ph * 0.74));
  else if (pw / ph > 0.8) pw = Math.floor(ph * 0.8);
  const key = `${landscape}-${pw}-${ph}`;
  if (key === builtKey && pf) return;
  builtKey = key;

  let startPage = 0;
  const list = buildPages(pw, ph);
  if (keepChapter != null) {
    const idx = list.findIndex((p) => p.ci === keepChapter);
    startPage = Math.max(0, idx);
  }
  if (pf) { try { pf.destroy(); } catch (_) {} pf = null; }
  stage.innerHTML = `<div class="book-back" style="width:${landscape ? pw * 2 : pw}px;height:${ph}px"></div><div class="flipbook" id="flipbook"></div>`;
  const root = $("#flipbook");
  root.innerHTML = list.map((p, i) =>
    `<div class="pf-page ${landscape ? (i % 2 ? "is-right" : "is-left") : ""} ${i % 5 === 2 ? "stain" : ""}" data-ci="${p.ci}">${p.html.replace("{{n}}", i + 1)}</div>`
  ).join("");
  pageEls = $$(".pf-page", root);
  pageEls.forEach((el, i) => deckle(el.firstElementChild, 100 + i));

  pf = new St.PageFlip(root, {
    width: pw, height: ph, size: "fixed",
    minWidth: pw, maxWidth: pw, minHeight: ph, maxHeight: ph,
    usePortrait: !landscape, showCover: false, autoSize: true,
    drawShadow: true, maxShadowOpacity: 0.55, flippingTime: 1100,
    mobileScrollSupport: false, showPageCorners: true, swipeDistance: 25,
    startPage
  });
  pf.loadFromHTML(pageEls);
  pf.on("flip", () => { markSeen(); updateChrome(); });
  pf.on("changeState", (e) => { if (e.data === "flipping") { rustle(); buzz(6); } });
  updateChrome();
  if (state === "scene-book") markSeen();
}

const bookReady = (async () => { await sleep(50); await buildBook(); })();

function next() {
  if (!pf || state !== "scene-book") return;
  if (atEnd()) return toAsk();
  if (pf.getState && pf.getState() !== "read") return;
  pf.flipNext("bottom");
}
function prev() {
  if (!pf || state !== "scene-book") return;
  if (pf.getState && pf.getState() !== "read") return;
  pf.flipPrev("bottom");
}
$("#nextBtn").addEventListener("click", next);
$("#prevBtn").addEventListener("click", prev);
addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") next();
  if (e.key === "ArrowLeft") prev();
});

let rT;
addEventListener("resize", () => {
  clearTimeout(rT);
  rT = setTimeout(() => {
    const v = pageEls.length ? visibleIdx() : [0];
    const ci = pageEls[v[0]] ? +pageEls[v[0]].dataset.ci : 0;
    buildBook(ci).then(() => { if (state === "scene-book") markSeen(); });
  }, 350);
});

/* ============================ 3. the question ============================ */
const yesBtn = $("#yesBtn");
const noBtn = $("#noBtn");
let noCount = 0, lastDodge = 0;

async function toAsk() {
  $("#book").classList.add("closing");
  await sleep(700);
  showScene("scene-ask");
}

function dodge(e) {
  if (e) e.preventDefault();
  const now = performance.now();
  if (now - lastDodge < 200) return;
  lastDodge = now;
  noCount++;
  buzz(8);
  noBtn.textContent = CONFIG.noTexts[Math.min(noCount, CONFIG.noTexts.length - 1)];
  $("#askSub").textContent = CONFIG.askSubs[Math.min(noCount, CONFIG.askSubs.length - 1)];
  yesBtn.style.setProperty("--s", (1 + Math.min(noCount, 7) * 0.09).toFixed(2));

  if (!noBtn.classList.contains("runaway")) {
    const r = noBtn.getBoundingClientRect();
    noBtn.style.left = r.left + "px";
    noBtn.style.top = r.top + "px";
    document.body.appendChild(noBtn);
    noBtn.classList.add("runaway");
  }
  requestAnimationFrame(() => {
    const w = noBtn.offsetWidth, h = noBtn.offsetHeight, pad = 16;
    const yr = yesBtn.getBoundingClientRect();
    let x, y, tries = 0;
    do {
      x = pad + Math.random() * (innerWidth - w - pad * 2);
      y = pad + 70 + Math.random() * (innerHeight - h - pad * 2 - 70);
      tries++;
    } while (tries < 30 && x < yr.right + 24 && x + w > yr.left - 24 && y < yr.bottom + 24 && y + h > yr.top - 24);
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  });
}
noBtn.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") dodge(e); });
noBtn.addEventListener("pointerdown", dodge);
noBtn.addEventListener("click", dodge);
yesBtn.addEventListener("click", sayYes);

/* soft falling petals */
const PETAL_COLORS = ["#e7c9c9", "#d9acb6", "#c58d9c", "#f4eee5", "#b07a90", "#e9d6c6"];
function spawnPetal(fromX, fromY, burst) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  s.innerHTML = `<use href="#petal" fill="${PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)]}"/>`;
  const size = 10 + Math.random() * 14;
  s.style.width = s.style.height = size + "px";
  s.style.opacity = (0.65 + Math.random() * 0.35).toFixed(2);
  $("#petals").appendChild(s);
  const rot = Math.random() * 360, spin = (Math.random() - 0.5) * 720;
  const sway = (Math.random() - 0.5) * 160;
  let frames, duration;
  if (burst) {
    const a = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.1;
    const v = 120 + Math.random() * Math.min(innerWidth, 520) * 0.6;
    const px = fromX + Math.cos(a) * v, py = fromY + Math.sin(a) * v;
    s.style.left = fromX + "px"; s.style.top = fromY + "px";
    frames = [
      { transform: `translate(0,0) rotate(${rot}deg) scale(.3)` },
      { transform: `translate(${px - fromX}px, ${py - fromY}px) rotate(${rot + spin * 0.4}deg) scale(1)`, offset: .35 },
      { transform: `translate(${px - fromX + sway}px, ${innerHeight - fromY + 60}px) rotate(${rot + spin}deg) scale(.9)` }
    ];
    duration = 3200 + Math.random() * 2200;
  } else {
    s.style.left = Math.random() * innerWidth + "px";
    frames = [
      { transform: `translate(0,-40px) rotate(${rot}deg)` },
      { transform: `translate(${sway * 0.6}px, ${innerHeight * 0.5}px) rotate(${rot + spin * 0.5}deg)`, offset: .5 },
      { transform: `translate(${sway}px, ${innerHeight + 60}px) rotate(${rot + spin}deg)` }
    ];
    duration = 7000 + Math.random() * 6000;
  }
  s.animate(frames, { duration, easing: burst ? "cubic-bezier(.2,.7,.4,1)" : "linear", fill: "forwards" }).finished.then(() => s.remove());
}

function notifyHim() {
  const msg = `${CONFIG.nickname} said yes. (She tried the no button ${noCount} time${noCount === 1 ? "" : "s"} first.)`;
  if (CONFIG.ntfyTopic) {
    const url = `https://ntfy.sh/${encodeURIComponent(CONFIG.ntfyTopic)}?title=${encodeURIComponent("Apology accepted")}&tags=heart&priority=high`;
    fetch(url, { method: "POST", body: msg }).catch(() => {});
  }
  if (CONFIG.whatsappNumber) {
    const wa = $("#waBtn");
    wa.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappText)}`;
    wa.hidden = false;
  }
}

let saidYes = false;
async function sayYes() {
  if (saidYes) return;
  saidYes = true;
  buzz([20, 60, 30]);
  noBtn.remove();
  notifyHim();
  const r = yesBtn.getBoundingClientRect();
  for (let i = 0; i < 46; i++) spawnPetal(r.left + r.width / 2, r.top + r.height / 2, true);
  $("#finalBody").innerHTML = paras(CONFIG.finalNote);
  $("#signOff").textContent = CONFIG.finalSignOff;
  await sleep(1100);
  showScene("scene-final");
  setInterval(() => { if (!document.hidden) spawnPetal(0, 0, false); }, isPhone() ? 650 : 420);
}

deckle($(".final-card"), 42);
introLines();
