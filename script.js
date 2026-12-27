// lucide.createIcons();const avatar=document.querySelector(".avatar");const modal=document.getElementById("image-modal");const modalImg=document.getElementById("modal-img");const closeBtn=document.getElementById("closeModal");avatar.addEventListener("click",()=>{modal.classList.add("active");modalImg.src=avatar.src});closeBtn.addEventListener("click",()=>{modal.classList.remove("active")});modal.addEventListener("click",e=>{if(e.target===modal){modal.classList.remove("active")}});document.addEventListener("keydown",e=>{if(e.key==="Escape"){modal.classList.remove("active")}});const profileImg=document.querySelector(".avatar");const favicon=document.getElementById("favicon");profileImg.addEventListener("load",()=>{favicon.href=profileImg.src+"?v="+Date.now()});


lucide.createIcons();

const avatar = document.querySelector(".avatar");
const modal = document.getElementById("image-modal");
const modalImg = document.getElementById("modal-img");
const closeBtn = document.getElementById("closeModal");
const favicon = document.getElementById("favicon");

// abrir modal
avatar.addEventListener("click", () => {
  modal.classList.add("active");
  modalImg.src = avatar.src;
});

// fechar pelo botão
closeBtn.addEventListener("click", () => {
  modal.classList.remove("active");
});

// fechar clicando fora
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
  }
});

// fechar com ESC
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    modal.classList.remove("active");
  }
});

// atualizar favicon com cache-buster
avatar.addEventListener("load", () => {
  favicon.href = avatar.src + "?v=" + Date.now();
});

  const video = document.getElementById('bg-video');

  document.body.classList.add('loading');

  function showSite() {
    video.classList.add('ready');
    document.body.classList.remove('loading');
  }

  // ===== vídeo de fundo: YouTube (não listado), sem som e em loop =====
  const BG_VIDEO_ID = 'i7PEy4RbNoE';

  window.onYouTubeIframeAPIReady = function () {
    new YT.Player('bg-yt', {
      videoId: BG_VIDEO_ID,
      playerVars: {
        autoplay: 1, mute: 1, loop: 1, playlist: BG_VIDEO_ID,
        controls: 0, disablekb: 1, fs: 0, iv_load_policy: 3,
        modestbranding: 1, rel: 0, playsinline: 1, origin: location.origin
      },
      events: {
        onReady: e => { e.target.mute(); e.target.playVideo(); },
        onStateChange: e => {
          if (e.data === YT.PlayerState.PLAYING) showSite();
          if (e.data === YT.PlayerState.ENDED) e.target.playVideo(); // reforço do loop
        }
      }
    });
  };

  const ytApi = document.createElement('script');
  ytApi.src = 'https://www.youtube.com/iframe_api';
  document.head.appendChild(ytApi);

  // se o YouTube demorar (ou for bloqueado), mostra o site mesmo assim
  setTimeout(showSite, 3000);
  
  //

const userId = "890401096617566268";

const activityEl = document.getElementById("activity-text");
let lastText = "";

const ICON_GAME = `
<svg class="icon-game" viewBox="0 0 122.88 79.92" fill="currentColor">
  <g>
    <path d="M23.35,72.21c4.04-4.11,8.82-8.28,12.37-13.68h51.43c3.56,5.39,8.34,9.57,12.37,13.68c30.95,31.52,28.87-42.32,7-64.5h-1.68C102.09,3.11,96.72,0,90.55,0c-6.17,0-11.53,3.11-14.28,7.71H46.61C43.86,3.11,38.49,0,32.32,0c-6.17,0-11.53,3.11-14.29,7.71h-1.68C-5.52,29.89-7.6,103.72,23.35,72.21zM29.85,12.84h11.11v8.85l8.85,0V32.8h-8.85v8.85H29.85V32.8H21V21.69h8.85L29.85,12.84zM83.16,36.9c2.69,0,4.87,2.18,4.87,4.87c0,2.69-2.18,4.88-4.87,4.88s-4.87-2.18-4.87-4.88C78.29,39.08,80.47,36.9,83.16,36.9zM85.82,15.21c3.9,0,7.06,3.16,7.06,7.05c0,3.9-3.16,7.05-7.06,7.05c-3.9,0-7.05-3.16-7.05-7.05C78.77,18.37,81.92,15.21,85.82,15.21zM104.04,26.11c2.69,0,4.87,2.18,4.87,4.87c0,2.69-2.18,4.87-4.87,4.87c-2.69,0-4.88-2.18-4.88-4.87C99.16,28.29,101.35,26.11,104.04,26.11z"/>
  </g>
</svg>
`;

const ICON_MUSIC = `
<svg class="icon-music" viewBox="0 0 104.23 122.88" fill="currentColor">
  <g>
    <path d="M87.9,78.04c2.74-0.48,5.33-0.4,7.6,0.13V24.82L39.05,41.03v61.95c0.03,0.34,0.05,0.69,0.05,1.03c0,8.34-8.75,16.62-19.55,18.49C8.76,124.37,0,119.12,0,110.77c0-8.34,8.76-16.62,19.55-18.48c4.06-0.7,7.84-0.39,10.97,0.71l0-76.26h0.47L104.04,0v85.92c0.13,0.63,0.2,1.27,0.2,1.91c0,6.97-7.32,13.89-16.33,15.44c-9.02,1.56-16.33-2.83-16.33-9.8C71.57,86.51,78.88,79.59,87.9,78.04z"/>
  </g>
</svg>
`;

const ICON_SPOTIFY = `<svg class="icon-spotify" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`;

function esc(s) {
  return String(s ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[c]));
}

// monta a URL da imagem de um jogo/atividade do Discord
function activityImage(act) {
  const img = act?.assets?.large_image;
  if (!img) return "";
  if (img.startsWith("mp:")) return "https://media.discordapp.net/" + img.slice(3);
  if (img.startsWith("spotify:")) return "https://i.scdn.co/image/" + img.slice(8);
  if (act.application_id) return `https://cdn.discordapp.com/app-assets/${act.application_id}/${img}.png`;
  return "";
}

// capa/imagem; se a imagem falhar, fica o ícone de fallback
function artHTML(url, icon) {
  const img = url
    ? `<img src="${esc(url)}" alt="" loading="lazy" referrerpolicy="no-referrer" onerror="this.remove()">`
    : "";
  return `<div class="act-art">${icon}${img}</div>`;
}

const pad2 = n => String(n).padStart(2, "0");

// 65000 -> "01:05"  |  3725000 -> "01:02:05"
function fmtClock(ms) {
  const t = Math.max(0, Math.floor(ms / 1000));
  const h = Math.floor(t / 3600);
  const m = Math.floor((t % 3600) / 60);
  const s = t % 60;
  return h ? `${pad2(h)}:${pad2(m)}:${pad2(s)}` : `${pad2(m)}:${pad2(s)}`;
}

// ícones de aplicativo já buscados (application_id -> url, "" = sem ícone)
const appIcons = {};
const appIconPending = new Set();

// imagem do jogo: arte do rich presence; se não tiver, o ícone oficial do app no Discord
function gameImage(game) {
  const url = activityImage(game);
  if (url) return url;

  const id = game.application_id;
  if (!id) return "";
  if (id in appIcons) return appIcons[id];

  if (!appIconPending.has(id)) {
    appIconPending.add(id);

    fetch(`https://discord.com/api/v10/applications/${id}/rpc`)
      .then(r => (r.ok ? r.json() : null))
      .then(j => {
        appIcons[id] = j?.icon
          ? `https://cdn.discordapp.com/app-icons/${id}/${j.icon}.png?size=128`
          : "";
      })
      .catch(() => { appIcons[id] = ""; })
      .finally(() => {
        appIconPending.delete(id);
        fetchDiscord(); // redesenha o card já com a imagem
      });
  }

  return "";
}

function gameCard(game) {
  const details = game.details || "";
  const state = game.state || "";
  const start = game.timestamps?.start || "";

  const timer = start
    ? `<div class="act-timer" data-start="${esc(start)}">${ICON_GAME}<span class="t-run">00:00</span></div>`
    : "";

  return `
<div class="act-card game">
  <div class="act-head"><span>Playing</span></div>
  <div class="act-body">
    ${artHTML(gameImage(game), ICON_GAME)}
    <div class="act-info">
      <strong class="act-title">${esc(game.name)}</strong>
      ${details ? `<span class="act-sub">${esc(details)}</span>` : ""}
      ${state ? `<span class="act-sub">${esc(state)}</span>` : ""}
      ${timer}
    </div>
  </div>
</div>`;
}

function spotifyCard(sp) {
  const t = sp.timestamps || {};
  const artist = String(sp.artist || "").replace(/;\s*/g, ", ");
  const total = t.end && t.start ? fmtClock(t.end - t.start) : "00:00";

  return `
<div class="act-card spotify">
  <div class="act-head"><span>Listening to Spotify</span>${ICON_SPOTIFY}</div>
  <div class="act-body">
    ${artHTML(sp.album_art_url, ICON_MUSIC)}
    <div class="act-info">
      <strong class="act-title">${esc(sp.song)}</strong>
      <span class="act-sub">${esc(artist)}</span>
      <div class="act-time" data-start="${esc(t.start || 0)}" data-end="${esc(t.end || 0)}">
        <span class="t-now">00:00</span>
        <div class="act-progress"><i></i></div>
        <span class="t-end">${total}</span>
      </div>
    </div>
  </div>
</div>`;
}

function statusLine(custom) {
  const e = custom.emoji;
  let emoji = "";

  if (e?.id) {
    emoji = `<img class="act-emoji" src="https://cdn.discordapp.com/emojis/${esc(e.id)}.${e.animated ? "gif" : "png"}?size=32" alt="">`;
  } else if (e?.name) {
    emoji = esc(e.name);
  }

  const text = esc(custom.state || "");
  if (!emoji && !text) return "";

  return `<div class="act-status">${emoji} ${text}</div>`;
}

// html dos dois cards (jogo + Spotify), usado no modal do "+1"
let allCardsHTML = "";

// ===== modal com todas as atividades =====
const actModal = document.createElement("div");
actModal.id = "act-modal";
actModal.innerHTML = `
<div class="act-modal-box" role="dialog" aria-modal="true" aria-label="Current activity">
  <div class="act-modal-head">
    <span>Current activity</span>
    <button class="act-modal-close" type="button" aria-label="Fechar">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
    </button>
  </div>
  <div class="act-modal-body"></div>
</div>`;
document.body.appendChild(actModal);

const actModalBody = actModal.querySelector(".act-modal-body");

function openActModal() {
  if (!allCardsHTML) return;
  actModalBody.innerHTML = allCardsHTML;
  tickActivity();
  actModal.classList.add("open");
}

function closeActModal() {
  actModal.classList.remove("open");
}

// mantém o modal atualizado (ou fecha se a atividade acabou)
function syncActModal() {
  if (!actModal.classList.contains("open")) return;
  if (!allCardsHTML) return closeActModal();
  actModalBody.innerHTML = allCardsHTML;
  tickActivity();
}

activityEl.addEventListener("click", e => {
  if (e.target.closest(".act-peek")) openActModal();
});

actModal.addEventListener("click", e => {
  if (e.target === actModal || e.target.closest(".act-modal-close")) closeActModal();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeActModal();
});

function formatActivity(data) {
  const activities = data.activities || [];

  const game = activities.find(a => a.type === 0 && a.name !== "Spotify");
  const spotify = data.spotify;
  const custom = activities.find(a => a.type === 4);

  let html = "";

  allCardsHTML = "";

  // um card só: o jogo tem prioridade sobre o Spotify
  if (game || spotify) {
    html += `<div class="act-title-label">Current activity</div>`;

    if (game && spotify) {
      // card do jogo por cima; atrás dele aparece só uma borda com "+1"
      allCardsHTML = gameCard(game) + spotifyCard(spotify);
      html += `
<div class="act-stack">
  <button class="act-peek" type="button" aria-label="See the 2 activities"><span>+1</span></button>
  ${gameCard(game)}
</div>`;
    } else {
      html += game ? gameCard(game) : spotifyCard(spotify);
    }
  }

  // status personalizado: com card só se tiver emoji; sozinho, aparece sempre
  if (custom && (!(game || spotify) || custom.emoji)) {
    html += statusLine(custom);
  }

  return html;
}

// atualiza tempo/barra sem refazer o card
function tickActivity() {
  const now = Date.now();

  document.querySelectorAll(".act-time").forEach(el => {
    const s = +el.dataset.start;
    const e = +el.dataset.end;
    if (!s || !e || e <= s) return;

    const elapsed = Math.min(Math.max(now - s, 0), e - s);
    el.querySelector(".t-now").textContent = fmtClock(elapsed);
    el.querySelector(".act-progress i").style.width = (elapsed / (e - s) * 100) + "%";
  });

  document.querySelectorAll(".act-timer").forEach(el => {
    const s = +el.dataset.start;
    if (s) el.querySelector(".t-run").textContent = fmtClock(now - s);
  });
}

async function fetchDiscord() {
  try {
    const res = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
    const json = await res.json();

    if (!json.success) return;

    // avisa a aba de atividade (activity.js)
    window.presence = json.data;
    document.dispatchEvent(new Event("presence"));

    const newText = formatActivity(json.data);

    if (newText === lastText) return;

    lastText = newText;

    activityEl.parentElement.classList.add("fade");

    setTimeout(() => {
      activityEl.innerHTML = newText;
      tickActivity();
      syncActModal();
      activityEl.parentElement.classList.remove("fade");
    }, 200);

  } catch (err) {
    console.error("Erro Discord:", err);
  }
}

fetchDiscord();
setInterval(fetchDiscord, 15000);
setInterval(tickActivity, 1000);