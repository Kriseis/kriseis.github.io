// Boutons de partage des dossiers, des articles et des fiches « Rappel des faits » (demande de JP, 27/12/2026).
// De simples liens : aucun script, cookie ni traceur des réseaux ; rien ne leur est envoyé avant le clic.
// Utilisé par index.html, par les pages générées et par outils/pages-dossiers.js.
"use strict";
(function(){
  const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  const MOTS = {
    fr:{titre:"Partager", sur:"Partager sur", nouvelle:"nouvelle fenêtre", copier:"Copier le lien", copie:"Lien copié", adresse:"Copiez ce lien :", autre:"Autre appli…"},
    en:{titre:"Share", sur:"Share on", nouvelle:"new window", copier:"Copy link", copie:"Link copied", adresse:"Copy this link:", autre:"Other app…"}
  };
  // url = adresse partagée ; page = page avec son propre aperçu, pour Facebook et LinkedIn, qui ne lisent que la page et ignorent ce qui suit le #.
  function boutons({url, texte, page = url, lang = "fr"}){
    const m = MOTS[lang], u = encodeURIComponent(url), p = encodeURIComponent(page), x = encodeURIComponent(texte), xu = encodeURIComponent(texte + "\n" + url);
    const liens = [
      ["X", `https://x.com/intent/post?text=${x}&url=${u}`],
      ["Bluesky", `https://bsky.app/intent/compose?text=${xu}`],
      ["LinkedIn", `https://www.linkedin.com/sharing/share-offsite/?url=${p}`],
      ["Facebook", `https://www.facebook.com/sharer/sharer.php?u=${p}`],
      ["WhatsApp", `https://wa.me/?text=${xu}`]
    ];
    return `<div class="partage" role="group" aria-label="${m.titre}" data-url="${esc(url)}" data-texte="${esc(texte)}" data-lang-p="${lang}"><span>${m.titre}</span>` +
      liens.map(([n, h]) => `<a href="${esc(h)}" target="_blank" rel="noopener" aria-label="${m.sur} ${n} (${m.nouvelle})">${n}</a>`).join("") +
      `<button type="button" data-partage="copier">${m.copier}</button><button type="button" data-partage="autre">${m.autre}</button><span class="partage-etat" role="status"></span></div>`;
  }
  if (typeof module !== "undefined") { module.exports = boutons; return; }
  window.boutonsPartage = boutons;
  // Sans JavaScript, ou sans menu de partage dans le navigateur, les boutons correspondants restent masqués (voir le style .partage).
  document.documentElement.classList.add("js-partage");
  if (navigator.share) document.documentElement.classList.add("menu-partage");
  document.addEventListener("click", async e => {
    const b = e.target.closest("[data-partage]"); if (!b) return;
    const g = b.closest(".partage"), {url, texte} = g.dataset, m = MOTS[g.dataset.langP], etat = g.querySelector(".partage-etat");
    if (b.dataset.partage === "autre") { try { await navigator.share({title:texte, text:texte, url}); } catch (err) { /* partage annulé */ } return; }
    try { await navigator.clipboard.writeText(url); etat.textContent = m.copie; setTimeout(() => { etat.textContent = ""; }, 3000); }
    catch (err) { etat.textContent = m.adresse + " " + url; }
  });
})();
