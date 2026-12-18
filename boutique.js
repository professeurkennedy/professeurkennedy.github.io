/* Pages de vente : fiche produit, paiement et écran de succès.
   Tout le contenu vient de produits.json (modifiable dans Kennedy AI → Ma page de liens → Produits digitaux).
   Adresse d'un produit : produits/<id>/  (ou produit.html?p=<id>), + ?etape=paiement ou ?etape=merci. */
(function () {
  "use strict";

  var APERCU = window.BOUTIQUE_DATA || null;  // aperçu dans Kennedy AI
  var DONNEES = null, PAGE = null, PRODUIT = null;
  var STATS_URL = "";
  var SCRIPT_URL = "";   // script Google : paiement, confirmation, ventes
  var VENTES = {};       // ventes en ligne par produit (offres limitées)
  var EURO = new Intl.NumberFormat("fr-FR", { style: "currency", currency: "EUR" });

  // ---------- Outils ----------
  function el(tag, classe, texte) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texte !== undefined && texte !== null) e.textContent = texte;
    return e;
  }
  function prix(n) { return EURO.format(Number(n) || 0); }
  function echapper(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("visible");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("visible"); }, 2600);
  }
  function params() { return new URLSearchParams(location.search); }

  // Mise en forme simple de la description : **gras**, *italique*, [texte](lien), --- (ligne), ligne vide = paragraphe.
  function enLigne(s) {
    s = echapper(s);
    s = s.replace(/\*\*\*(.+?)\*\*\*/g, "<strong><em>$1</em></strong>");
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
    s = s.replace(/(^|[^*])\*([^*\s][^*]*?)\*/g, "$1<em>$2</em>");
    s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (m, texte, url) {
      if (url === "#acheter") return '<a href="#acheter" class="bq-vers-paiement">' + texte + "</a>";
      if (!/^(https:\/\/|mailto:)/i.test(url)) return texte;
      return '<a href="' + url + '" target="_blank" rel="noopener">' + texte + "</a>";
    });
    return s;
  }
  function description(txt) {
    var bloc = el("div", "bq-description");
    String(txt || "").split(/\n\s*\n/).forEach(function (para) {
      if (!para.trim()) return;
      if (/^\s*-{3,}\s*$/.test(para)) { bloc.appendChild(el("hr")); return; }
      var p = el("p");
      p.innerHTML = para.split("\n").map(enLigne).join("<br>");
      bloc.appendChild(p);
    });
    return bloc;
  }

  function reduction(p) {
    var a = Number(p.prix) || 0, b = Number(p.prix_barre) || 0;
    return b > a ? Math.round((1 - a / b) * 100) : 0;
  }
  function restant(p) {
    if (!p.limite_active) return null;
    return Math.max(0, (parseInt(p.limite_total, 10) || 0) - (parseInt(p.vendus, 10) || 0) - (VENTES[p.id] || 0));
  }
  function achetable(p) {
    var r = restant(p);
    return !p.bientot && (r === null || r > 0);
  }
  function texteBouton(p) {
    if (p.bientot) return "Bientôt disponible";
    if (restant(p) === 0) return "Épuisé";
    return p.bouton || "Acheter maintenant";
  }
  function image(chemin) { return chemin || (DONNEES.vendeur || {}).photo || "images/profil.png"; }

  // ---------- Statistiques (même feuille Google que la page de liens) ----------
  function sourceVisite() {
    var q = params();
    var forcee = q.get("src") || q.get("utm_source");
    if (forcee) return forcee.slice(0, 40);
    var ua = navigator.userAgent || "";
    if (/musical_ly|BytedanceWebview|TikTok/i.test(ua)) return "TikTok";
    if (/Instagram/i.test(ua)) return "Instagram";
    if (/FBAN|FBAV|FB_IAB/i.test(ua)) return "Facebook";
    var ref = "";
    try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch (e) {}
    if (!ref) return "Direct";
    if (ref === location.hostname) return "Page de liens";
    var connues = { "tiktok": "TikTok", "instagram": "Instagram", "facebook": "Facebook", "youtube": "YouTube",
                    "google": "Google", "t.co": "X / Twitter", "snapchat": "Snapchat", "beacons": "Beacons" };
    for (var k in connues) if (ref.indexOf(k) !== -1) return connues[k];
    return ref.slice(0, 40);
  }
  function appareil() {
    var ua = navigator.userAgent || "";
    if (/iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return "Tablette";
    if (/Mobi|iPhone|Android/i.test(ua)) return "Mobile";
    return "Ordinateur";
  }
  function stat(type, cible) {
    if (!STATS_URL) return;
    var corps = JSON.stringify({ t: type, c: cible, s: sourceVisite(), a: appareil(), p: location.pathname });
    try { if (navigator.sendBeacon && navigator.sendBeacon(STATS_URL, corps)) return; } catch (e) {}
    try { fetch(STATS_URL, { method: "POST", mode: "no-cors", body: corps, keepalive: true }); } catch (e) {}
  }
  function appelScript(corps) {
    return fetch(SCRIPT_URL, { method: "POST", body: JSON.stringify(corps) })
      .then(function (r) { return r.text(); })
      .then(function (t) { try { return JSON.parse(t); } catch (e) { return { ok: false }; } });
  }

  function demarrerStats() {
    var url = ((PAGE || {}).statistiques || {}).url || "";
    if (/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(url)) SCRIPT_URL = url;
    try { if (localStorage.getItem("pas_de_stats") === "1") return; } catch (e) {}
    if (APERCU || !/^https:\/\/script\.google(usercontent)?\.com\//.test(url)) return;
    if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
    STATS_URL = url;
  }

  // ---------- Navigation entre les étapes ----------
  function adresse(etape) {
    var q = params();
    if (etape) q.set("etape", etape); else q.delete("etape");
    if (window.PRODUIT_ID) q.delete("p");
    var s = q.toString();
    return location.pathname + (s ? "?" + s : "");
  }
  function aller(etape, extra) {
    if (APERCU) { APERCU.vue = etape || "fiche"; APERCU.extra = extra || {}; afficher(); window.scrollTo(0, 0); return; }
    location.href = adresse(etape);
  }
  function versPaiement(ev) {
    if (ev) ev.preventDefault();
    if (!achetable(PRODUIT)) return;
    stat("clic", "Acheter : " + PRODUIT.titre);
    aller("paiement");
  }

  // ---------- Morceaux communs ----------
  var SVG_PARTAGE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.7l7.4-4.2M8.3 13.3l7.4 4.2"/></svg>';
  var SVG_CADENAS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>';
  var SVG_FICHIER = '<svg viewBox="0 0 34 34"><path d="M7 3h14l7 7v19a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" fill="#dfe3ff"/><path d="M21 3v7h7" fill="#b9c1ff"/><path d="M16.5 13v9m-4-4 4 4 4-4M11 25h11" stroke="#4a5bff" stroke-width="2" fill="none" stroke-linecap="round"/></svg>';

  function blocPrix(p) {
    var d = el("div", "bq-entete-prix");
    d.appendChild(el("div", "bq-prix", prix(p.prix)));
    var r = reduction(p);
    if (r) {
      var b = el("div", "bq-barre-prix");
      b.appendChild(el("s", "", prix(p.prix_barre)));
      b.appendChild(document.createTextNode(" (" + r + "% " + (p.texte_reduction || "off") + ")"));
      d.appendChild(b);
    }
    return d;
  }
  function boutonAchat(p) {
    var b = el("button", "bq-btn", texteBouton(p));
    b.type = "button";
    if (!achetable(p)) b.disabled = true;
    b.addEventListener("click", versPaiement);
    return b;
  }
  function partager() {
    var url = location.href.split("?")[0];
    if (navigator.share) navigator.share({ title: PRODUIT.titre, url: url }).catch(function () {});
    else if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { toast("Lien copié ✅"); });
    else prompt("Copie ce lien :", url);
  }

  // ---------- Vue 1 : fiche produit ----------
  function vueFiche(p) {
    var racine = el("div");
    var v = DONNEES.vendeur || {};

    var entete = el("header", "bq-entete");
    var ein = el("div", "bq-entete-in");
    ein.appendChild(el("div", "bq-entete-titre", p.titre));
    var bp = el("button", "bq-partage");
    bp.type = "button"; bp.title = "Partager"; bp.innerHTML = SVG_PARTAGE;
    bp.addEventListener("click", partager);
    ein.appendChild(bp);
    ein.appendChild(blocPrix(p));
    ein.appendChild(boutonAchat(p));
    entete.appendChild(ein);
    racine.appendChild(entete);

    var fiche = el("main", "bq-fiche");
    var medias = el("div", "bq-medias");
    var cadre = el("div", "bq-image");
    var img = el("img");
    var liste = (p.medias || []).filter(Boolean);
    img.src = image(liste[0]); img.alt = p.titre;
    cadre.appendChild(img);
    var r = restant(p);
    if (r !== null) cadre.appendChild(el("span", "bq-badge", r + " " + (p.texte_restant || "RESTANT")));
    medias.appendChild(cadre);
    if (liste.length > 1) {
      var vig = el("div", "bq-vignettes");
      liste.forEach(function (m, i) {
        var b = el("button", i === 0 ? "actif" : "");
        b.type = "button"; b.setAttribute("aria-label", "Image " + (i + 1));
        var mi = el("img"); mi.src = m; mi.alt = "";
        b.appendChild(mi);
        b.addEventListener("click", function () {
          img.src = m;
          vig.querySelectorAll("button").forEach(function (x) { x.classList.remove("actif"); });
          b.classList.add("actif");
        });
        vig.appendChild(b);
      });
      medias.appendChild(vig);
    }
    fiche.appendChild(medias);

    var infos = el("div", "bq-infos");
    infos.appendChild(el("h1", "", p.titre));
    infos.appendChild(el("span", "bq-prix", prix(p.prix)));
    var red = reduction(p);
    if (red) {
      var bar = el("span", "bq-barre-prix");
      bar.appendChild(el("s", "", prix(p.prix_barre)));
      bar.appendChild(document.createTextNode(" (" + red + "% " + (p.texte_reduction || "off") + ")"));
      infos.appendChild(bar);
    }
    infos.appendChild(boutonAchat(p));
    if (r !== null) {
      var stock = el("div", "bq-stock");
      stock.appendChild(el("span", "", r + " " + (p.texte_restant || "RESTANT")));
      var jauge = el("div", "bq-jauge"), rempli = el("span");
      var total = parseInt(p.limite_total, 10) || 1;
      rempli.style.width = Math.max(0, Math.min(100, r / total * 100)) + "%";
      jauge.appendChild(rempli);
      stock.appendChild(jauge);
      infos.appendChild(stock);
    }
    var desc = description(p.description);
    desc.querySelectorAll(".bq-vers-paiement").forEach(function (a) { a.addEventListener("click", versPaiement); });
    infos.appendChild(desc);

    if (p.createur !== false) {
      infos.appendChild(el("hr", "bq-sep"));
      var cr = el("section", "bq-createur");
      cr.appendChild(el("h2", "", p.texte_createur || "Rencontrez le créateur"));
      var id = el("div", "bq-createur-id");
      var av = el("img"); av.src = v.photo || "images/profil.png"; av.alt = "";
      id.appendChild(av);
      id.appendChild(el("span", "", "@" + (v.nom || "")));
      cr.appendChild(id);
      if (p.question !== false && v.contact) {
        var msg = el("a", "bq-btn-contour", p.texte_question || "Envoyer un message");
        msg.href = /^mailto:/.test(v.contact) ? v.contact + "?subject=" + encodeURIComponent("Question : " + p.titre) : v.contact;
        cr.appendChild(msg);
      }
      infos.appendChild(cr);
    }
    fiche.appendChild(infos);
    racine.appendChild(fiche);

    var pied = el("footer", "bq-pied");
    var lp = el("a");
    lp.href = "./";
    var pi = el("img"); pi.src = v.photo || "images/profil.png"; pi.alt = "";
    lp.appendChild(pi);
    lp.appendChild(document.createTextNode("Toutes les ressources de @" + (v.nom || "")));
    pied.appendChild(lp);
    var cgv = el("p", "bq-cgv");
    var cgvLien = el("a", "", "Mentions légales et conditions de vente");
    cgvLien.href = "conditions.html";
    cgv.appendChild(cgvLien);
    pied.appendChild(cgv);
    racine.appendChild(pied);

    var bas = el("div", "bq-bas");
    bas.appendChild(blocPrix(p));
    bas.appendChild(boutonAchat(p));
    racine.appendChild(bas);

    stat("vue", "Fiche : " + p.titre);
    return racine;
  }

  // ---------- Vue 2 : paiement ----------
  function vuePaiement(p) {
    var col = el("main", "bq-colonne");
    var ret = el("a", "bq-retour", "← Retour");
    ret.href = adresse("");
    ret.addEventListener("click", function (e) { e.preventDefault(); aller(""); });
    col.appendChild(ret);

    var res = el("div", "bq-resume");
    var ri = el("img"); ri.src = image((p.medias || [])[0]); ri.alt = "";
    res.appendChild(ri);
    var rt = el("div");
    rt.appendChild(el("div", "bq-resume-titre", p.titre));
    var rp = el("div", "bq-resume-prix");
    rp.appendChild(el("span", "", prix(p.prix)));
    var red = reduction(p);
    if (red) {
      rp.appendChild(el("s", "", prix(p.prix_barre)));
      rp.appendChild(el("span", "bq-pastille", "-" + red + "% " + (p.texte_reduction || "off")));
    }
    rt.appendChild(rp);
    res.appendChild(rt);
    col.appendChild(res);

    var form = el("form");
    form.noValidate = true;
    form.appendChild(el("span", "bq-label", (p.paiement_titre || "À qui devons-nous envoyer le fichier ?") + " *"));
    var cadre = el("div", "bq-cadre");
    var champs = el("div", "bq-champs");
    function champ(label, type, nom, auto, exemple) {
      var l = el("label", "", label + " *");
      var i = el("input");
      i.type = type; i.name = nom; i.autocomplete = auto; i.placeholder = exemple; i.required = true;
      l.appendChild(i);
      champs.appendChild(l);
      return i;
    }
    var memo = {};
    try { memo = JSON.parse(sessionStorage.getItem("bq_client") || "{}"); } catch (e) {}
    var nom = champ(p.paiement_nom || "Nom", "text", "nom", "name", "Jane Smith");
    var email = champ(p.paiement_email || "Adresse e-mail", "email", "email", "email", "jane@example.com");
    nom.value = memo.nom || ""; email.value = memo.email || "";
    cadre.appendChild(champs);
    var nl = null;
    if (p.paiement_newsletter) {
      var lc = el("label", "bq-case");
      nl = el("input"); nl.type = "checkbox"; nl.name = "newsletter";
      lc.appendChild(nl);
      lc.appendChild(el("span", "", p.paiement_newsletter));
      cadre.appendChild(lc);
    }
    // Obligatoire en France pour un fichier livré tout de suite (droit de rétractation)
    var lr = el("label", "bq-case");
    var renonce = el("input"); renonce.type = "checkbox"; renonce.name = "renonciation";
    lr.appendChild(renonce);
    lr.appendChild(el("span", "", (p.paiement_renonciation ||
      "Je souhaite recevoir le fichier immédiatement et je renonce à mon droit de rétractation.") + " *"));
    cadre.appendChild(lr);
    form.appendChild(cadre);
    var tot = el("div", "bq-totaux");
    var l1 = el("div"); l1.appendChild(el("span", "", "Sous-total")); l1.appendChild(el("span", "", prix(p.prix)));
    var l2 = el("div"); l2.appendChild(el("span", "", "Total")); l2.appendChild(el("span", "", prix(p.prix)));
    tot.appendChild(l1); tot.appendChild(l2);
    form.appendChild(tot);

    form.appendChild(el("span", "bq-label", "Détails de paiement *"));
    var erreur = el("p", "bq-erreur-champ");
    var payer = el("button", "bq-btn", (p.paiement_bouton || "Payer") + " " + prix(p.prix));
    payer.type = "submit";
    if (!achetable(p)) { payer.disabled = true; payer.textContent = texteBouton(p); }
    form.appendChild(payer);
    form.appendChild(erreur);
    var sec = el("p", "bq-securise");
    sec.innerHTML = SVG_CADENAS + "<span>Paiement sécurisé par Stripe. Tes données bancaires ne passent jamais par ce site.</span>";
    form.appendChild(sec);
    var accepte = el("p", "bq-securise");
    accepte.appendChild(document.createTextNode("En payant, tu acceptes les "));
    var lienCgv = el("a", "", "conditions de vente");
    lienCgv.href = "conditions.html"; lienCgv.target = "_blank";
    accepte.appendChild(lienCgv);
    accepte.appendChild(document.createTextNode("."));
    form.appendChild(accepte);
    var moyens = el("div", "bq-moyens");
    ["Carte bancaire", "Apple Pay", "Google Pay"].forEach(function (m) { moyens.appendChild(el("span", "", m)); });
    form.appendChild(moyens);

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      erreur.textContent = "";
      var n = nom.value.trim(), m = email.value.trim();
      if (!n) { erreur.textContent = "Indique ton nom."; nom.focus(); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) { erreur.textContent = "Adresse e-mail invalide."; email.focus(); return; }
      if (!renonce.checked) { erreur.textContent = "Coche la case de livraison immédiate pour continuer."; return; }
      var client = { nom: n, email: m, newsletter: !!(nl && nl.checked) };
      try { sessionStorage.setItem("bq_client", JSON.stringify(client)); } catch (e) {}
      stat("clic", "Payer : " + p.titre);
      if (APERCU) { toast("Aperçu : paiement simulé"); aller("merci", client); return; }
      if (!p.vente_active || !SCRIPT_URL) {
        erreur.textContent = "Le paiement en ligne sera activé très bientôt. Merci de ta patience !";
        return;
      }
      var texte = payer.textContent;
      payer.disabled = true; payer.textContent = "Redirection vers le paiement sécurisé…";
      appelScript({ t: "commande", produit: p.id, nom: n, email: m, newsletter: client.newsletter,
                    renonciation: true, s: sourceVisite(), a: appareil() })
        .then(function (r) {
          if (r.ok && /^https:\/\/checkout\.stripe\.com\//.test(r.url || "")) { location.href = r.url; return; }
          throw new Error(r.erreur || "");
        })
        .catch(function (e) {
          payer.disabled = false; payer.textContent = texte;
          erreur.textContent = (e && e.message && !(e instanceof TypeError)) ? e.message
            : "Paiement momentanément indisponible. Vérifie ta connexion et réessaie.";
        });
    });
    col.appendChild(form);
    stat("vue", "Paiement : " + p.titre);
    return col;
  }

  // ---------- Vue 3 : écran de succès ----------
  function confettis() {
    var formes = [
      [30, 22, "#ff4d4d", "e"], [55, 15, "#ff6a3d", "z"], [80, 10, "#2ec4ff", "t"], [72, 22, "#ff4d4d", "e"],
      [22, 40, "#ff9f1c", "c"], [84, 37, "#2b2bff", "c"], [31, 48, "#ff4d4d", "e"], [77, 50, "#2ec466", "e"],
      [18, 60, "#2ec4ff", "z"], [86, 63, "#2ec4ff", "z"], [70, 72, "#ff9f1c", "r"], [40, 72, "#ff3dbb", "r"],
      [31, 85, "#4b2bff", "s"], [56, 88, "#a03dff", "t"], [88, 80, "#ff9f1c", "r"], [26, 66, "#ff9f1c", "e"]
    ];
    var s = '<svg viewBox="0 0 100 100" preserveAspectRatio="none">';
    formes.forEach(function (f) {
      var x = f[0], y = f[1], c = f[2];
      if (f[3] === "c") s += '<ellipse cx="' + x + '" cy="' + y + '" rx="1.6" ry="1.6" fill="' + c + '"/>';
      else if (f[3] === "e") s += '<ellipse cx="' + x + '" cy="' + y + '" rx="1.4" ry="0.9" transform="rotate(35 ' + x + " " + y + ')" fill="' + c + '"/>';
      else if (f[3] === "r") s += '<rect x="' + x + '" y="' + y + '" width="2.2" height="2.2" transform="rotate(25 ' + x + " " + y + ')" fill="' + c + '"/>';
      else if (f[3] === "t") s += '<path d="M' + x + " " + y + "l2.4 1.2-2.4 1.2z\" fill=\"" + c + '"/>';
      else if (f[3] === "s") s += '<path d="M' + x + " " + (y - 2) + "l.8 1.6 1.8.2-1.3 1.2.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.2 1.8-.2z\" fill=\"" + c + '"/>';
      else s += '<path d="M' + (x - 2) + " " + y + "q1 -1.5 2 0t2 0\" stroke=\"" + c + '" stroke-width=".5" fill="none"/>';
    });
    return s + "</svg>";
  }
  function vueMerci(p) {
    var v = DONNEES.vendeur || {};
    var col = el("main", "bq-colonne");
    var box = el("div", "bq-succes");
    var cf = el("div", "bq-confettis");
    cf.innerHTML = confettis();
    var av = el("img"); av.src = v.photo || "images/profil.png"; av.alt = "";
    cf.appendChild(av);
    box.appendChild(cf);
    var merci = el("div", "bq-merci");
    merci.appendChild(el("h1", "", p.succes_titre || "Merci pour votre soutien !"));
    if (p.succes_message) merci.appendChild(el("p", "", p.succes_message));
    box.appendChild(merci);
    col.appendChild(box);

    var client = (APERCU && APERCU.extra) || {};
    if (!client.email) { try { client = JSON.parse(sessionStorage.getItem("bq_client") || "{}"); } catch (e) {} }
    var copie = el("p", "bq-copie");
    var zone = el("div");
    var note = el("p", "bq-note", "Tu ne trouves pas l'e-mail ? Pense à regarder dans tes courriers indésirables.");
    col.appendChild(copie); col.appendChild(zone); col.appendChild(note);

    function montrerEmail(email) {
      copie.textContent = email ? (p.succes_copie || "Une copie sera envoyée à :") + " " + email : "";
    }
    function montrerFichiers(liste) {
      zone.innerHTML = "";
      liste.forEach(function (f) {
        var ligne = el("div", "bq-fichier");
        var ic = el("span"); ic.innerHTML = SVG_FICHIER; ic.style.flex = "none"; ic.style.display = "flex";
        ligne.appendChild(ic);
        ligne.appendChild(el("span", "", f.nom));
        var a = el("a", "bq-btn", p.succes_bouton || "Télécharger");
        if (f.url) { a.href = f.url; a.target = "_blank"; a.rel = "noopener"; }
        else {
          a.href = "#"; a.classList.add("inactif");
          a.addEventListener("click", function (e) {
            e.preventDefault();
            toast(APERCU ? "Aperçu : le vrai lien est créé après le paiement" : "Ton lien de téléchargement est dans l'e-mail de reçu.");
          });
        }
        ligne.appendChild(a);
        zone.appendChild(ligne);
      });
    }
    var parDefaut = (p.fichiers || []).length ? p.fichiers.map(function (f) { return { nom: f.nom }; })
                                              : [{ nom: p.titre + ".pdf" }];
    var session = params().get("session_id") || "";
    montrerEmail(params().get("email") || client.email || "");
    if (APERCU || !session || !SCRIPT_URL) {
      montrerFichiers(parDefaut);
    } else {
      zone.appendChild(el("p", "bq-note", "Vérification du paiement…"));
      var essai = 0;
      var verifier = function () {
        appelScript({ t: "confirmer", session_id: session }).then(function (r) {
          if (r.ok && r.paye) {
            montrerEmail(r.email);
            montrerFichiers(r.fichiers && r.fichiers.length ? r.fichiers : parDefaut);
            if (!(r.fichiers && r.fichiers.length)) note.textContent = "Ton lien de téléchargement arrive par e-mail.";
          } else if (r.ok && !r.paye && essai++ < 4) {
            setTimeout(verifier, 3000);
          } else {
            zone.innerHTML = "";
            zone.appendChild(el("p", "bq-note", r.ok ? "Ton paiement est en cours de validation : tu recevras ton fichier par e-mail dès qu'il sera confirmé."
                                                     : "Merci ! Ton fichier t'est envoyé par e-mail dans quelques minutes."));
          }
        }).catch(function () {
          zone.innerHTML = "";
          zone.appendChild(el("p", "bq-note", "Merci ! Ton fichier t'est envoyé par e-mail dans quelques minutes."));
        });
      };
      verifier();
    }
    stat("vue", "Succès : " + p.titre);
    return col;
  }

  // ---------- Affichage ----------
  function afficher() {
    var racine = document.getElementById("boutique");
    racine.innerHTML = "";
    var vue = APERCU ? (APERCU.vue || "fiche") : (params().get("etape") || "fiche");
    var p = PRODUIT;
    if (!p || (!APERCU && p.visible === false)) {
      var e = el("p", "bq-erreur", "Ce produit n'est pas disponible pour le moment. ");
      var a = el("a", "", "Voir toutes mes ressources"); a.href = "./";
      e.appendChild(a);
      racine.appendChild(e);
      return;
    }
    document.title = p.seo_titre || p.titre;
    if (vue === "paiement") racine.appendChild(vuePaiement(p));
    else if (vue === "merci") racine.appendChild(vueMerci(p));
    else racine.appendChild(vueFiche(p));
  }

  function demarrer(produits, page) {
    DONNEES = produits || { produits: [] };
    PAGE = page || {};
    var id = APERCU ? APERCU.id : (window.PRODUIT_ID || params().get("p") || "");
    PRODUIT = (DONNEES.produits || []).filter(function (x) { return x.id === id; })[0] || null;
    demarrerStats();
    if (APERCU || !SCRIPT_URL || !PRODUIT || !PRODUIT.limite_active) { afficher(); return; }
    // Offre limitée : ajoute les ventes déjà faites en ligne (au plus 2,5 s d'attente)
    var fait = false;
    var fin = function () { if (!fait) { fait = true; afficher(); } };
    setTimeout(fin, 2500);
    fetch(SCRIPT_URL + "?ventes=1").then(function (r) { return r.json(); })
      .then(function (v) { if (v && typeof v === "object" && !v.erreur) VENTES = v; })
      .catch(function () {}).then(fin);
  }

  if (APERCU) {
    demarrer(APERCU.produits, APERCU.page);
  } else {
    var json = function (u) {
      return fetch(u, { cache: "no-cache" }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); });
    };
    Promise.all([json("produits.json"), json("page.json").catch(function () { return {}; })])
      .then(function (r) { demarrer(r[0], r[1]); })
      .catch(function () {
        document.getElementById("boutique").innerHTML =
          '<p class="bq-erreur">Impossible de charger cette page. Réessaie dans un instant.</p>';
      });
  }
})();
