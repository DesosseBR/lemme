/* Reçoit les signalements et les documents proposés depuis le site, et les range dans l'espace de stockage privé du projet.
   Rien n'est publié : on lit les messages dans Vercel (projet « lemme », Storage, Browser).
   signalements/2026-12-27/14h05-erreur-cnc23-1-ex-q1.2-xxxx.txt   documents/2026-12-27/14h05-devoir-….txt (et le fichier joint à côté). */
import { put, list } from "@vercel/blob";

const GENRES = { signalement: ["signalements", ["erreur", "demonstration", "autre"]], document: ["documents", ["devoir", "sujet", "oral", "conseil"]] };
const JOUR_MAX = 300, MIN = 60e3, vus = new Map();
const rep = (code, msg) => Response.json(code < 300 ? { ok: true } : { erreur: msg }, { status: code, headers: { "cache-control": "no-store" } });
const txt = (v, n) => typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b-\u001f\u007f]/g, "").trim().slice(0, n) : "";
const nomSur = (v, n) => txt(v, 200).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^[-.]+|[-.]+$/g, "").slice(0, n);
/* le type est lu dans les premiers octets, pas dans le nom du fichier */
const typeDe = b => b.subarray(0, 5).toString("latin1") === "%PDF-" ? ["pdf", "application/pdf"] : b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff ? ["jpg", "image/jpeg"] : b.subarray(0, 8).toString("hex") === "89504e470d0a1a0a" ? ["png", "image/png"] : null;

export async function POST(req) {
  const hote = req.headers.get("host"), o = req.headers.get("origin");
  try { if (!o || new URL(o).host !== hote) return rep(403, "origine"); } catch { return rep(403, "origine"); }
  if (+(req.headers.get("content-length") || 0) > 4.4e6) return rep(413, "trop gros");
  /* cinq envois par adresse en dix minutes ; l'adresse n'est pas enregistrée */
  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0], t = Date.now(), h = (vus.get(ip) || []).filter(x => t - x < 10 * MIN);
  if (h.length >= 5) return rep(429, "trop de messages");
  if (vus.size > 2000) vus.clear();
  vus.set(ip, [...h, t]);

  let m; try { m = await req.json(); } catch { return rep(400, "illisible"); }
  if (!m || typeof m !== "object") return rep(400, "illisible");
  if (m.site) return rep(200); /* case piège remplie par un robot */
  const G = Object.hasOwn(GENRES, m.genre) ? GENRES[m.genre] : null; if (!G || !G[1].includes(m.type)) return rep(400, "genre");
  const texte = txt(m.texte, 6000), lien = txt(m.lien, 400), titre = txt(m.titre, 120), contact = txt(m.contact, 120), ex = nomSur(m.ex, 60), q = nomSur(m.q, 12);
  let f = null;
  if (m.genre === "document" && m.fichier && typeof m.fichier.b64 === "string") {
    const b = Buffer.from(m.fichier.b64, "base64"), k = typeDe(b);
    if (!k) return rep(415, "format"); if (b.length > 3.1e6) return rep(413, "trop gros");
    f = { b, k };
  }
  if (lien && !/^https?:\/\//.test(lien)) return rep(400, "lien");
  if (m.genre === "signalement" ? !ex || texte.length < 10 : !f && !lien && texte.length < 10) return rep(400, "vide");

  const d = new Intl.DateTimeFormat("sv-SE", { timeZone: "Europe/Paris", dateStyle: "short", timeStyle: "short" }).format(t).split(" "), dos = `${G[0]}/${d[0]}/`;
  const base = dos + [d[1].replace(":", "h"), m.type, ex || nomSur(titre, 50), q && "q" + q].filter(Boolean).join("-") + "-" + Math.random().toString(36).slice(2, 6);
  const fiche = [`Type : ${m.type}`, ex && `Exercice : https://${hote}/#e-${ex}`, q && `Question : ${q}`, titre && `Titre : ${titre}`, lien && `Lien : ${lien}`, f && `Fichier : ${base}.${f.k[0]}`, contact && `Réponse à : ${contact}`, "", texte].filter(x => x || x === "").join("\n");
  try {
    const { blobs, hasMore } = await list({ prefix: dos, limit: JOUR_MAX });
    if (hasMore || blobs.length >= JOUR_MAX) return rep(429, "limite du jour");
    if (f) await put(`${base}.${f.k[0]}`, f.b, { access: "private", contentType: f.k[1] });
    await put(`${base}.txt`, fiche, { access: "private", contentType: "text/plain; charset=utf-8" });
  } catch (e) { console.error("message non enregistré :", e && e.name); return rep(502, "stockage"); }
  return rep(200);
}
