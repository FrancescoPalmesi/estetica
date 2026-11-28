// Troque pelo número real da clínica: código do país + DDD + número, só dígitos
const WHATSAPP = "5531999999999";

const wa = (msg) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;

// todos os elementos .wa abrem o WhatsApp com a mensagem do data-msg
document.querySelectorAll(".wa").forEach((el) => {
  el.href = wa(el.dataset.msg || "Olá! Gostaria de mais informações.");
  el.target = "_blank";
  el.rel = "noopener";
});

// cabeçalho com fundo ao rolar
const top = document.getElementById("top");
const onScroll = () => top.classList.toggle("scrolled", scrollY > 30);
onScroll();
addEventListener("scroll", onScroll, { passive: true });

// menu mobile
const burger = document.getElementById("burger");
const nav = document.getElementById("nav");
const setMenu = (open) => {
  nav.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", open);
};
burger.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

// contador animado
const fmt = new Intl.NumberFormat("pt-BR");
const count = (el) => {
  const end = +el.dataset.n, t0 = performance.now(), dur = 1600;
  const tick = (t) => {
    const p = Math.min((t - t0) / dur, 1);
    el.textContent = fmt.format(Math.round(end * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
// contadores: só animam quando entram na tela
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      count(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.5 });
  document.querySelectorAll("[data-n]").forEach((el) => io.observe(el));
}

// formulário: monta a mensagem e abre o WhatsApp
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = new FormData(e.target);
  const msg = `Olá! Meu nome é ${d.get("nome")}. Gostaria de agendar uma avaliação. Interesse: ${d.get("trat")}.`;
  window.open(wa(msg), "_blank", "noopener");
});

// se alguma foto não carregar, o bloco mantém o degradê da marca
document.querySelectorAll("img").forEach((img) => {
  const fail = () => img.classList.add("img-fail");
  img.addEventListener("error", fail);
  if (img.complete && img.naturalWidth === 0) fail();
});
