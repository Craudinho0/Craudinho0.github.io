// Lê o status no Lanyard e guarda o histórico em recent.json
import { readFile, writeFile } from "node:fs/promises";

const USER_ID = "890401096617566268";
const FILE = process.argv[2];
// quantos itens guardar de cada tipo no histórico.
// música: só a última (igual ao Discord, a nova substitui a antiga); jogos: os 5 mais recentes
const MAX_PER_TYPE = { song: 1, game: 5 };

const old = await readFile(FILE, "utf8").then(JSON.parse).catch(() => []);
const res = await fetch(`https://api.lanyard.rest/v1/users/${USER_ID}`);
const json = await res.json();
if (!json.success) throw new Error("Lanyard não respondeu");

const now = Date.now();
const items = new Map(old.map(i => [i.key, i]));

async function gameImage(act) {
  const img = act.assets?.large_image;
  const id = act.application_id;
  if (img?.startsWith("mp:")) return "https://media.discordapp.net/" + img.slice(3);
  if (img && id) return `https://cdn.discordapp.com/app-assets/${id}/${img}.png`;
  if (!id) return "";
  const app = await fetch(`https://discord.com/api/v10/applications/${id}/rpc`)
    .then(r => (r.ok ? r.json() : null)).catch(() => null);
  return app?.icon ? `https://cdn.discordapp.com/app-icons/${id}/${app.icon}.png?size=128` : "";
}

for (const a of json.data.activities.filter(a => a.type === 0 && a.name !== "Spotify")) {
  const key = "game:" + a.name;
  items.set(key, {
    key, type: "game", name: a.name, detail: "",
    image: (await gameImage(a)) || items.get(key)?.image || "",
    lastSeen: now
  });
}

const sp = json.data.spotify;
if (sp) {
  const key = "song:" + sp.track_id;
  items.set(key, {
    key, type: "song", name: sp.song,
    detail: sp.artist.replace(/;\s*/g, ", "),
    image: sp.album_art_url, lastSeen: now
  });
}

const count = {};
const list = [...items.values()]
  .filter(i => i.lastSeen > now - 30 * 864e5)
  .sort((a, b) => b.lastSeen - a.lastSeen)
  .filter(i => (count[i.type] = (count[i.type] || 0) + 1) <= (MAX_PER_TYPE[i.type] ?? 5));

await writeFile(FILE, JSON.stringify(list, null, 2));
