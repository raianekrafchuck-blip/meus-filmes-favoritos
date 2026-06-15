/* ═══════════════════════════════════════════════════════
   DADOS — Episódios e vídeos de Romina Poderosa
   IDs reais do YouTube
═══════════════════════════════════════════════════════ */
const videos = [
  {
    id: 1,
    tipo: "trailer",
    numero: "Trailer Oficial",
    titulo: "Romina Poderosa — Tráiler Oficial",
    desc: "Conheça a história de Romina Páez, uma ciclista que assume a identidade da irmã para vingar sua morte. Produção original da Caracol Televisión.",
    youtubeId: "ZrWQUsK2lx8",
    duracao: "2:14",
    views: "1.2M",
    tags: ["Trailer", "Caracol TV", "2023"]
  },
  {
    id: 2,
    tipo: "especial",
    numero: "Resumo",
    titulo: "A História de Romina — Do Início ao Fim",
    desc: "Recapitulação completa da trajetória de Romina Poderosa, desde o primeiro episódio até o desfecho da série.",
    youtubeId: "XAYTTqxPQOE",
    duracao: "12:30",
    views: "890K",
    tags: ["Resumo", "Especial", "Netflix"]
  },
  {
    id: 3,
    tipo: "episodio",
    numero: "Capítulo 1",
    titulo: "A Corrida que Mudou Tudo",
    desc: "Romina Páez vence uma competição de ciclismo e conquista admiradores — mas também desperta a inveja de rivais perigosos.",
    youtubeId: "ZrWQUsK2lx8",
    duracao: "45:00",
    views: "2.1M",
    tags: ["Episódio 1", "Estreia", "Caracol TV"]
  },
  {
    id: 4,
    tipo: "episodio",
    numero: "Capítulo 64",
    titulo: "Virginia é Detida pela Polícia",
    desc: "Em um dos capítulos mais tensos da série, Virginia é finalmente presa pelas autoridades após semanas de perseguição.",
    youtubeId: "X29trbnHQ14",
    duracao: "44:20",
    views: "46K",
    tags: ["Capítulo 64", "Ação", "Drama"]
  },
  {
    id: 5,
    tipo: "episodio",
    numero: "Capítulo 64 — Alt",
    titulo: "Romina Poderosa — Capítulo 64 Completo",
    desc: "Versão alternativa do capítulo 64 com cenas estendidas e bastidores exclusivos da produção colombiana.",
    youtubeId: "ep2dc0oROWs",
    duracao: "44:50",
    views: "7.1K",
    tags: ["Capítulo 64", "Completo", "HD"]
  },
  {
    id: 6,
    tipo: "episodio",
    numero: "Capítulo Final 66",
    titulo: "O Grande Final — Capítulo 66 Completo HD",
    desc: "O desfecho épico de Romina Poderosa: a verdade é revelada, os culpados são punidos e Romina encontra sua redenção.",
    youtubeId: "X7FIGWhN6HA",
    duracao: "52:10",
    views: "39K",
    tags: ["Final", "Capítulo 66", "HD"]
  },
  {
    id: 7,
    tipo: "episodio",
    numero: "Capítulo Final",
    titulo: "Romina Poderosa — Capítulo Final Completo",
    desc: "Assista ao capítulo final completo da série que emocionou milhões de telespectadores em toda a América Latina.",
    youtubeId: "zd0FQIZWVrA",
    duracao: "51:30",
    views: "143K",
    tags: ["Final", "Completo", "Emocionante"]
  },
  {
    id: 8,
    tipo: "episodio",
    numero: "Capítulos 66–67",
    titulo: "O Final da Série — Capítulos 66 e 67",
    desc: "Edição especial reunindo os dois últimos capítulos da série em uma única exibição. O fim da jornada de Romina Poderosa.",
    youtubeId: "4RbOI0ztw7s",
    duracao: "1:38:00",
    views: "95K",
    tags: ["Final", "Capítulos 66-67", "Especial"]
  },
  {
    id: 9,
    tipo: "especial",
    numero: "Música Oficial",
    titulo: "Quédate — Canção Oficial | Caracol TV",
    desc: "Ouça 'Quédate', a canção oficial da série Romina Poderosa interpretada por Calina, com letra na tela.",
    youtubeId: "Vm2PYACo-_o",
    duracao: "3:42",
    views: "320K",
    tags: ["Música", "Quédate", "Calina"]
  },
  {
    id: 10,
    tipo: "especial",
    numero: "Música Oficial",
    titulo: "Triángulo — Canção Oficial | Caracol TV",
    desc: "Assista ao videoclipe oficial de 'Triángulo', uma das músicas mais marcantes da trilha sonora de Romina Poderosa.",
    youtubeId: "z5WPjNMXvpQ",
    duracao: "3:58",
    views: "180K",
    tags: ["Música", "Triángulo", "Trilha Sonora"]
  },
  {
    id: 11,
    tipo: "trailer",
    numero: "Trailer — Temporada 2",
    titulo: "Romina Poderosa 2 — Tráiler Oficial: A Vingança Continua",
    desc: "A vingança não terminou. Confira o trailer oficial da segunda temporada de Romina Poderosa com ainda mais ação e drama.",
    youtubeId: "OpDvLcZcHN4",
    duracao: "1:45",
    views: "540K",
    tags: ["Trailer", "Temporada 2", "Vingança"]
  },
  {
    id: 12,
    tipo: "especial",
    numero: "Melhores Momentos",
    titulo: "Calidoso e Bedoya — Os Melhores Momentos",
    desc: "Compilação dos momentos mais marcantes e emocionantes do par Calidoso e Bedoya ao longo de toda a série.",
    youtubeId: "ZrWQUsK2lx8",
    duracao: "18:22",
    views: "210K",
    tags: ["Melhores Momentos", "Calidoso", "Bedoya"]
  }
];

/* ═══════════════════════════════════════════════════════
   ESTADO
═══════════════════════════════════════════════════════ */
let filtroAtivo = "all";
let termoBusca  = "";

/* ═══════════════════════════════════════════════════════
   UTILITÁRIOS
═══════════════════════════════════════════════════════ */
const $ = id => document.getElementById(id);

function embedUrl(ytId) {
  return `https://www.youtube.com/embed/${ytId}?rel=0&modestbranding=1&showinfo=0`;
}

function tipoBadgeClass(tipo) {
  const map = { episodio: "badge-episodio", trailer: "badge-trailer", especial: "badge-especial" };
  return map[tipo] || "badge-episodio";
}

function tipoLabel(tipo) {
  const map = { episodio: "Episódio", trailer: "Trailer", especial: "Especial" };
  return map[tipo] || tipo;
}

/* ═══════════════════════════════════════════════════════
   RENDERIZAR CARDS
═══════════════════════════════════════════════════════ */
function renderCards() {
  const grid     = $("videoGrid");
  const noResult = $("noResults");

  // Filtrar
  const lista = videos.filter(v => {
    const matchTipo  = filtroAtivo === "all" || v.tipo === filtroAtivo;
    const matchBusca = termoBusca === "" ||
      v.titulo.toLowerCase().includes(termoBusca) ||
      v.numero.toLowerCase().includes(termoBusca) ||
      v.desc.toLowerCase().includes(termoBusca);
    return matchTipo && matchBusca;
  });

  if (lista.length === 0) {
    grid.innerHTML = "";
    noResult.classList.remove("hidden");
    return;
  }

  noResult.classList.add("hidden");

  grid.innerHTML = lista.map((v, idx) => `
    <article
      class="card"
      data-id="${v.id}"
      style="animation-delay: ${idx * 0.05}s"
      tabindex="0"
      role="button"
      aria-label="Assistir: ${v.titulo}"
    >
      <!-- Thumbnail com iframe -->
      <div class="card__thumb">
        <iframe
          src="${embedUrl(v.youtubeId)}"
          title="${v.titulo}"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>

        <!-- Overlay de play -->
        <div class="card__play-overlay">
          <div class="play-icon">
            <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>

        <!-- Badge de tipo -->
        <span class="card__type-badge ${tipoBadgeClass(v.tipo)}">${tipoLabel(v.tipo)}</span>

        <!-- Duração -->
        <span class="card__duration">${v.duracao}</span>
      </div>

      <!-- Corpo -->
      <div class="card__body">
        <span class="card__ep-number">${v.numero}</span>
        <h3 class="card__title">${v.titulo}</h3>
        <p class="card__desc">${v.desc}</p>
        <div class="card__footer">
          <span class="card__views">
            <svg viewBox="0 0 24 24"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg>
            ${v.views}
          </span>
          <button class="card__watch-btn" data-id="${v.id}">▶ Assistir</button>
        </div>
      </div>
    </article>
  `).join("");

  // Eventos nos cards
  grid.querySelectorAll(".card").forEach(card => {
    card.addEventListener("click", () => abrirModal(Number(card.dataset.id)));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") abrirModal(Number(card.dataset.id));
    });
  });
}

/* ═══════════════════════════════════════════════════════
   MODAL
═══════════════════════════════════════════════════════ */
function abrirModal(id) {
  const v = videos.find(x => x.id === id);
  if (!v) return;

  $("modalTitle").textContent  = v.titulo;
  $("modalDesc").textContent   = v.desc;
  $("modalIframe").src         = embedUrl(v.youtubeId) + "&autoplay=1";
  $("modalTags").innerHTML     = v.tags.map(t => `<span>${t}</span>`).join("");

  $("modalOverlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function fecharModal() {
  $("modalOverlay").classList.remove("open");
  $("modalIframe").src = "";
  document.body.style.overflow = "";
}

$("modalClose").addEventListener("click", fecharModal);
$("modalOverlay").addEventListener("click", e => {
  if (e.target === $("modalOverlay")) fecharModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") fecharModal();
});

/* ═══════════════════════════════════════════════════════
   TABS / FILTROS
═══════════════════════════════════════════════════════ */
$("tabGroup").querySelectorAll(".tab").forEach(tab => {
  tab.addEventListener("click", () => {
    $("tabGroup").querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    filtroAtivo = tab.dataset.filter;
    renderCards();
  });
});

/* ═══════════════════════════════════════════════════════
   BUSCA
═══════════════════════════════════════════════════════ */
function executarBusca() {
  termoBusca = $("searchInput").value.trim().toLowerCase();
  renderCards();
  if (termoBusca) {
    document.querySelector("#episodes").scrollIntoView({ behavior: "smooth" });
  }
}

$("searchBtn").addEventListener("click", executarBusca);
$("searchInput").addEventListener("keydown", e => {
  if (e.key === "Enter") executarBusca();
});
$("searchInput").addEventListener("input", () => {
  termoBusca = $("searchInput").value.trim().toLowerCase();
  renderCards();
});

/* ═══════════════════════════════════════════════════════
   HERO BUTTONS
═══════════════════════════════════════════════════════ */
$("heroPlayBtn").addEventListener("click", () => {
  abrirModal(1); // Abre o trailer
});

$("heroInfoBtn").addEventListener("click", () => {
  document.querySelector("#about").scrollIntoView({ behavior: "smooth" });
});

/* ═══════════════════════════════════════════════════════
   HAMBURGER (mobile)
═══════════════════════════════════════════════════════ */
$("menuToggle").addEventListener("click", () => {
  const nav = $("navLinks");
  if (nav) {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
  }
});

/* ═══════════════════════════════════════════════════════
   NAVBAR SCROLL EFFECT
═══════════════════════════════════════════════════════ */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 60) {
    navbar.style.background = "rgba(10,10,10,0.98)";
  } else {
    navbar.style.background = "var(--bg-nav)";
  }
});

/* ═══════════════════════════════════════════════════════
   NAV LINKS — scroll ativo
═══════════════════════════════════════════════════════ */
const sections = ["home", "episodes", "about", "cast"];
const navLinks  = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - 120) current = id;
  });
  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) link.classList.add("active");
  });
});

/* ═══════════════════════════════════════════════════════
   INIT
═══════════════════════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  renderCards();
});
