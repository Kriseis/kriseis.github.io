// Copie de secours de Kriseis, pour l'appli installée uniquement (enregistrée en bas d'index.html).
// Règle : le réseau d'abord, toujours. La copie ne sert que si le réseau ne répond pas,
// et la page affiche alors un bandeau « Hors connexion ». Rien à modifier ici lors des mises à jour de data.js.
const CACHE = "kriseis-1";
const PAGE = "/", DONNEES = "/data.js";
const FICHIERS = [PAGE, DONNEES, "/partage.js", "/carte-fond.js",
  "/polices/share-tech-mono-latin-400-normal.woff2",
  "/polices/roboto-condensed-latin-400-normal.woff2",
  "/polices/roboto-condensed-latin-700-normal.woff2"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FICHIERS.map(f => new Request(f, {cache:"no-cache"}))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== self.location.origin) return;
  const cle = u.pathname === "/index.html" ? PAGE : u.pathname; // sans le ?v= ni le ?lang=
  if (FICHIERS.includes(cle)) e.respondWith(reseauPuisCopie(e, cle));
});

async function reseauPuisCopie(e, cle){
  let r;
  try {
    // "no-cache" : revalidation auprès du serveur, sans attendre les 10 minutes du cache du navigateur
    r = await fetch(e.request.url, {cache:"no-cache"});
    if (r.ok) {
      const copie = r.clone();
      e.waitUntil(caches.open(CACHE).then(c => c.put(cle, copie)).catch(() => {}));
      return r;
    }
  } catch (err) { /* pas de réseau */ }
  const garde = await caches.match(cle);
  if (!garde) return r || Response.error();
  if (cle !== PAGE && cle !== DONNEES) return garde;
  // Signale à la page qu'elle lit une copie
  const h = new Headers(garde.headers);
  h.set("X-Kriseis-Copie", "1");
  const corps = await garde.text(), signal = "window.KRISEIS_COPIE = true;";
  return new Response(cle === DONNEES ? signal + "\n" + corps
    : corps.replace('<script src="data.js', () => "<script>" + signal + '</script>\n<script src="data.js'), {headers:h});
}
