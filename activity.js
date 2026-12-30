// ===== ABA DE ATIVIDADE (usa as funções do script.js) =====
(() => {
  const RECENT_URL = "https://raw.githubusercontent.com/Craudinho0/Craudinho0.github.io/data/recent.json";

  const profileView = document.getElementById("view-profile");
  const activityView = document.getElementById("view-activity");
  const currentEl = document.getElementById("av-current");
  const recentEl = document.getElementById("av-recent");

  // a última música só aparece em "Recent activity" depois de 5 min sem ouvir nada
  const SONG_IDLE_MS = 5 * 60 * 1000;

  let recent = null; // null = carregando
  let lastCurrent = "";

  const liveGames = () =>
    (window.presence?.activities || []).filter(a => a.type === 0 && a.name !== "Spotify");

  function ago(ts) {
    const min = Math.floor((Date.now() - ts) / 60000);
    if (min < 60) return `${Math.max(1, min)}m ago`;
    if (min < 1440) return `${Math.floor(min / 60)}h ago`;
    return `${Math.floor(min / 1440)}d ago`;
  }

  function renderCurrent() {
    const spotify = window.presence?.spotify;
    const html = liveGames().map(gameCard).join("") + (spotify ? spotifyCard(spotify) : "");
    const next = html || `<p class="av-empty">Nothing going on right now.</p>`;
    if (next === lastCurrent) return; // evita piscar a cada 15s
    lastCurrent = next;
    currentEl.innerHTML = next;
    tickActivity();
  }

  function renderRecent() {
    if (recent === null) {
      recentEl.innerHTML = `<p class="av-empty">Loading…</p>`;
      return;
    }

    // não repete o que já está em "Current activity"
    const live = new Set(liveGames().map(g => "game:" + g.name));
    const sp = window.presence?.spotify;
    if (sp) live.add("song:" + sp.track_id);

    const now = Date.now();
    const limit = now - 30 * 864e5;

    const items = recent.filter(i => {
      if (i.lastSeen <= limit || live.has(i.key)) return false;

      if (i.type === "song") {
        if (sp) return false;                              // ouvindo agora: só aparece em "Current activity"
        if (now - i.lastSeen < SONG_IDLE_MS) return false; // parou há pouco: espera os 5 min
      }
      return true;
    });

    recentEl.innerHTML = items.map(i => `
      <div class="act-card ${i.type === "song" ? "spotify" : "game"}">
        <div class="act-body">
          ${artHTML(i.image, i.type === "song" ? ICON_MUSIC : ICON_GAME)}
          <div class="act-info">
            <strong class="act-title">${esc(i.name)}</strong>
            ${i.detail ? `<span class="act-sub">${esc(i.detail)}</span>` : ""}
            <span class="act-sub">${ago(i.lastSeen)}</span>
          </div>
        </div>
      </div>`).join("") || `<p class="av-empty">No recent activity yet.</p>`;
  }

  async function loadRecent() {
    try {
      const res = await fetch(RECENT_URL + "?t=" + Date.now(), { cache: "no-store" });
      recent = res.ok ? await res.json() : [];
    } catch {
      recent = recent || [];
    }
    renderRecent();
  }

  // a aba fica no endereço: andrezinho.site/#atividade
  function route() {
    const open = location.hash === "#atividade";
    profileView.hidden = open;
    activityView.hidden = !open;
    if (open) {
      renderCurrent();
      renderRecent();
      loadRecent();
    }
  }

  document.getElementById("openActivity").addEventListener("click", () => location.hash = "atividade");
  document.getElementById("closeActivity").addEventListener("click", () => {
    history.pushState(null, "", location.pathname);
    route();
  });

  document.addEventListener("presence", () => {
    if (activityView.hidden) return;
    renderCurrent();
    renderRecent();
  });
  window.addEventListener("hashchange", route);
  window.addEventListener("popstate", route);
  route();
})();
