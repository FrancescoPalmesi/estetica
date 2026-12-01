// Troque pelo número real da clínica: país + DDD + número, só dígitos
const WHATSAPP = "5531999999999";
const wa = (m) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(m)}`;
const U = (id, w = 800) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;

// ---------- dados (edite aqui) ----------
const DOCS = [
  { n: "Dra. Helena Duarte Moraes", i: "HM", r: "Biomédica esteta · CRBM-1 nº 00000", e: "Harmonização facial e skinbooster", b: "Fundadora da clínica, com 12 anos de experiência em procedimentos faciais minimamente invasivos.", img: U("1559839734-2b71ea197ec2", 700) },
  { n: "Dr. Rafael Albuquerque", i: "RA", r: "Médico dermatologista · CRM 00000", e: "Dermatologia clínica e laser", b: "Especialista em tratamento de manchas, acne e rejuvenescimento a laser.", img: U("1612349317150-e413f6a5b16d", 700) },
  { n: "Dra. Beatriz Lemos", i: "BL", r: "Fisioterapeuta dermatofuncional · CREFITO 00000", e: "Tratamentos corporais e drenagem", b: "Atua com recuperação pós-operatória, modelagem corporal e drenagem linfática.", img: U("1594824476967-48c8b964273f", 700) },
  { n: "Dr. Camilo Torres", i: "CT", r: "Enfermeiro esteta · COREN 00000", e: "Peelings e microagulhamento", b: "Conduz protocolos de renovação da pele com foco em segurança e conforto.", img: U("1582750433449-648ed127bb54", 700) },
];
const TRAT = [
  { t: "Limpeza de pele profunda", c: "facial", m: "60 min", d: "Extração, hidratação e máscara calmante para renovar a textura.", img: U("1596178060810-72f53ce9a65c") },
  { t: "Peelings", c: "facial", m: "45 min", d: "Uniformizam o tom, tratam manchas e controlam a oleosidade.", img: U("1556228720-195a672e8a03") },
  { t: "Microagulhamento", c: "facial", m: "60 min", d: "Estimula colágeno e melhora cicatrizes de acne e linhas finas.", img: U("1522335789203-aabd1fc54bc9") },
  { t: "Skinbooster", c: "facial", m: "40 min", d: "Hidratação profunda para uma pele com brilho e elasticidade.", img: U("1512290923902-8a9f81dc236c") },
  { t: "Laser para manchas", c: "facial", m: "30 min", d: "Tecnologia que clareia manchas com acompanhamento dermatológico.", img: U("1570172619644-dfd03ed5d881") },
  { t: "Drenagem linfática", c: "corporal", m: "60 min", d: "Reduz inchaço e retenção com técnica manual e ritmo lento.", img: U("1544161515-4ab6ce6db874") },
  { t: "Modelagem corporal", c: "corporal", m: "50 min", d: "Protocolos para firmeza, contorno e cuidado com celulite.", img: U("1540555700478-4be289fbecef") },
  { t: "Cuidados pós-operatórios", c: "corporal", m: "60 min", d: "Sessões indicadas após cirurgias, com liberação médica.", img: U("1487412947147-5cebf100ffc2") },
];
const NAV = [["index.html", "Início", "home"], ["tratamentos.html", "Tratamentos", "trat"], ["equipe.html", "Equipe", "equipe"], ["contato.html", "Contato", "contato"]];
const page = document.body.dataset.page;

// ---------- estrutura comum ----------
const links = NAV.map(([h, t, p]) => `<a href="${h}"${p === page ? " aria-current=page" : ""}>${t}</a>`).join("");
document.body.insertAdjacentHTML("afterbegin", `<div class="bar"></div>
<header class="top" id="top"><a class="logo" href="index.html" aria-label="Lumina Estética"><i></i>Lumina</a>
<nav id="nav" aria-label="Principal">${links}<a class="btn btn-sm wa" href="#" data-msg="Olá! Gostaria de agendar uma avaliação.">Agendar avaliação</a></nav>
<button class="burger" id="burger" aria-label="Abrir menu" aria-expanded="false"><span></span><span></span></button></header>`);

const cta = page === "contato" ? "" : `<section class="band"><p class="eyebrow">Primeiro passo</p><h2>Vamos entender o que a sua pele precisa?</h2><a class="btn gold wa" href="#" data-msg="Olá! Gostaria de agendar uma avaliação.">Agendar avaliação pelo WhatsApp</a></section>`;
document.body.insertAdjacentHTML("beforeend", `${cta}
<footer><div class="wrap"><div class="fgrid">
<div><a class="logo" href="index.html"><i></i>Lumina</a><p>Estética facial e corporal com avaliação individual, tecnologia atual e resultados naturais.</p></div>
<div><h4>Navegação</h4>${NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}</div>
<div><h4>Visite-nos</h4><p>Av. das Palmeiras, 1450 — sala 302<br>Jardim Aurora · CEP 00000-000<br>Seg a sex, 9h às 19h · Sáb, 9h às 14h<br>(00) 90000-0000</p></div></div>
<div class="legal"><span>© 2026 Lumina Estética · CNPJ 00.000.000/0001-00 · Resp. técnica: Dra. Helena Duarte Moraes — CRBM-1 nº 00000</span>
<span>Site criado por <a href="https://francesco-ohlabd9nz-fp-criacao-de-sites.vercel.app/" target="_blank" rel="noopener">FP Criação de Sites</a></span></div></div></footer>
<a class="fab wa" href="#" data-msg="Olá! Vim pelo site e gostaria de mais informações." aria-label="Falar no WhatsApp"><svg viewBox="0 0 32 32" width="30" height="30" fill="#fff" aria-hidden="true"><path d="M16 3C9 3 3.3 8.6 3.3 15.5c0 2.4.7 4.7 1.9 6.600L3 29l7.100-2.100A12.800 12.800 0 0 0 16 28c7 0 12.700-5.600 12.700-12.500S23 3 16 3zm0 23c-2 0-3.900-.6-5.500-1.600l-.4-.2-4.200 1.200 1.300-4-.3-.4A10.300 10.300 0 0 1 5.600 15.500C5.600 9.900 10.200 5.300 16 5.300s10.400 4.600 10.400 10.200S21.800 26 16 26zm5.700-7.700c-.3-.2-1.900-.9-2.200-1s-.5-.2-.7.200-.8 1-1 1.200-.4.200-.7.100a8.500 8.500 0 0 1-4.200-3.700c-.3-.6.300-.5.900-1.700.1-.2 0-.4 0-.5l-1-2.300c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.100-.8.400s-1 1-1 2.500 1.100 2.900 1.200 3.100c.2.200 2.100 3.300 5.200 4.500 1.900.8 2.700.9 3.600.7.600-.1 1.900-.8 2.200-1.500s.3-1.400.2-1.500-.3-.2-.6-.4z"/></svg><span class="tip">Falar no WhatsApp</span></a>`);

// ---------- listas a partir dos dados ----------
const ph = (src, alt, i = "") => `<div class="ph" data-i="${i}"><img src="${src}" alt="${alt}" loading="lazy"></div>`;
const cards = {
  docs: (d, bio) => `<article class="doc rv">${ph(d.img, d.n, d.i)}<h3>${d.n}</h3><p class="role">${d.r}</p><p class="esp">${d.e}</p>${bio ? `<p class="bio">${d.b}</p>` : ""}<a class="lnk wa" href="#" data-msg="Olá! Gostaria de agendar com ${d.n}.">Agendar com ${d.n.split(" ")[1]}</a></article>`,
  trat: (t) => `<article class="card rv" data-c="${t.c}">${ph(t.img, t.t, t.t[0])}<div class="meta"><span>${t.c}</span><span>${t.m}</span></div><h3>${t.t}</h3><p>${t.d}</p><a class="lnk wa" href="#" data-msg="Olá! Quero saber mais sobre: ${t.t}.">Saber mais</a></article>`,
};
document.querySelectorAll("[data-render]").forEach((el) => {
  const k = el.dataset.render, list = (k === "docs" ? DOCS : TRAT).slice(0, +el.dataset.limit || 99);
  el.innerHTML = list.map((x) => cards[k](x, "bio" in el.dataset)).join("");
});
const sel = document.getElementById("sel");
if (sel) sel.innerHTML = "<option>Ainda não sei</option>" + TRAT.map((t) => `<option>${t.t}</option>`).join("");

// ---------- links do WhatsApp ----------
document.querySelectorAll(".wa").forEach((el) => {
  el.href = wa(el.dataset.msg || "Olá! Gostaria de mais informações.");
  el.target = "_blank"; el.rel = "noopener";
});

// ---------- filtro de tratamentos ----------
document.querySelectorAll(".pills button").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".pills button").forEach((x) => x.classList.toggle("on", x === b));
  document.querySelectorAll(".card[data-c]").forEach((c) => (c.hidden = b.dataset.f !== "todos" && c.dataset.c !== b.dataset.f));
}));

// ---------- cabeçalho: vidro ao rolar, esconde ao descer ----------
const hdr = document.getElementById("top"), nav = document.getElementById("nav"), burger = document.getElementById("burger");
let last = 0;
addEventListener("scroll", () => {
  const y = scrollY;
  hdr.classList.toggle("scrolled", y > 30);
  hdr.classList.toggle("hide", y > last && y > 300 && !nav.classList.contains("open"));
  last = y;
}, { passive: true });
const setMenu = (o) => { nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o); };
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// ---------- botões magnéticos (só com mouse) ----------
if (matchMedia("(pointer:fine)").matches) document.querySelectorAll(".btn").forEach((b) => {
  b.addEventListener("pointermove", (e) => { const r = b.getBoundingClientRect(); b.style.translate = `${(e.clientX - r.left - r.width / 2) * .15}px ${(e.clientY - r.top - r.height / 2) * .25}px`; });
  b.addEventListener("pointerleave", () => (b.style.translate = ""));
});

// ---------- contadores ----------
const fmt = new Intl.NumberFormat("pt-BR");
const count = (el) => {
  const end = +el.dataset.n, t0 = performance.now();
  const tick = (t) => { const p = Math.min((t - t0) / 1600, 1); el.textContent = fmt.format(Math.round(end * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
};
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { count(e.target); io.unobserve(e.target); } }), { threshold: 0.6 });
  document.querySelectorAll("[data-n]").forEach((el) => io.observe(el));
}

// ---------- formulário → WhatsApp ----------
const form = document.getElementById("form");
if (form) form.addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(form);
  window.open(wa(`Olá! Meu nome é ${d.get("nome")}. Gostaria de agendar uma avaliação. Interesse: ${d.get("trat")}. ${d.get("obs") || ""}`), "_blank", "noopener");
});

// ---------- foto que não carrega: mantém o degradê (e as iniciais) ----------
const fail = (img) => { img.classList.add("img-fail"); img.closest(".ph")?.classList.add("fail"); };
addEventListener("error", (e) => { if (e.target.tagName === "IMG") fail(e.target); }, true);
document.querySelectorAll("img").forEach((img) => { if (img.complete && img.naturalWidth === 0) fail(img); });
