/* Page de liens du Professeur Kennedy.
   Ce fichier affiche la page à partir de page.json : on ne le modifie normalement pas. */
(function () {
  "use strict";

  var ICONES = {
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.3"/><circle cx="17.6" cy="6.4" r="1.1" fill="currentColor" stroke="none"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2h-4.8v-7.3h2.5l.4-3h-2.9V9.8c0-.9.3-1.5 1.5-1.5h1.5V5.6c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H9.8v3h2.5V22H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.4-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>',
    email: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><path d="M3 6.5l9 6.5 9-6.5"/></svg>',
    lien: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M10 14a4.5 4.5 0 0 0 6.4 0l3.2-3.2a4.5 4.5 0 0 0-6.4-6.4L11.6 6"/><path d="M14 10a4.5 4.5 0 0 0-6.4 0l-3.2 3.2a4.5 4.5 0 0 0 6.4 6.4l1.6-1.6"/></svg>',
    cloche: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg>',
    partager: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="M8.2 10.8l7.6-4.4M8.2 13.2l7.6 4.4"/></svg>'
  };

  // Valeurs possibles du champ "animation" d'un bloc
  var ANIMATIONS = { gonfle: "anim-gonfle", secousse: "anim-secousse", rebond: "anim-rebond" };

  // ---------- Statistiques (feuille Google, voir outils/ et GUIDE.md) ----------
  var STATS_URL = "";      // rempli seulement si les visites doivent être comptées
  var SCRIPT_URL = "";     // adresse du script Google (aussi utilisée par le formulaire du guide gratuit)

  function suivi(noeud, libelle) {
    if (noeud && libelle) noeud.setAttribute("data-suivi", String(libelle).slice(0, 150));
    return noeud;
  }

  function sourceVisite() {
    var q = new URLSearchParams(location.search);
    var forcee = q.get("src") || q.get("utm_source");
    if (forcee) return forcee.slice(0, 40);
    var ua = navigator.userAgent || "";
    if (/musical_ly|BytedanceWebview|TikTok/i.test(ua)) return "TikTok";
    if (/Instagram/i.test(ua)) return "Instagram";
    if (/FBAN|FBAV|FB_IAB/i.test(ua)) return "Facebook";
    var ref = "";
    try { ref = document.referrer ? new URL(document.referrer).hostname.replace(/^www\./, "") : ""; } catch (e) {}
    if (!ref || ref === location.hostname) return "Direct";
    var connues = { "tiktok": "TikTok", "instagram": "Instagram", "facebook": "Facebook", "fb.": "Facebook",
                    "youtube": "YouTube", "youtu.be": "YouTube", "google": "Google", "t.co": "X / Twitter",
                    "twitter": "X / Twitter", "snapchat": "Snapchat", "linkedin": "LinkedIn", "beacons": "Beacons" };
    for (var k in connues) if (ref.indexOf(k) !== -1) return connues[k];
    return ref.slice(0, 40);
  }

  function appareil() {
    var ua = navigator.userAgent || "";
    if (/iPad|Tablet/i.test(ua) || (/Android/i.test(ua) && !/Mobile/i.test(ua))) return "Tablette";
    if (/Mobi|iPhone|Android/i.test(ua)) return "Mobile";
    return "Ordinateur";
  }

  function envoyerStat(type, cible) {
    if (!STATS_URL) return;
    var corps = JSON.stringify({ t: type, c: cible || "", s: sourceVisite(), a: appareil(), p: location.pathname });
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(STATS_URL, corps)) return;
    } catch (e) {}
    try { fetch(STATS_URL, { method: "POST", mode: "no-cors", body: corps, keepalive: true }); } catch (e) {}
  }

  function demarrerStats(config) {
    var url = (config && config.url) || "";
    if (/^https:\/\/script\.google\.com\//.test(url)) SCRIPT_URL = url;
    var q = new URLSearchParams(location.search);
    // ?moi=1 : ne plus compter les visites de ce téléphone/ordinateur ; ?moi=0 pour annuler.
    try {
      if (q.get("moi") === "1") localStorage.setItem("pas_de_stats", "1");
      if (q.get("moi") === "0") localStorage.removeItem("pas_de_stats");
      if (localStorage.getItem("pas_de_stats") === "1") return;
    } catch (e) {}
    if (window.PAGE_DATA || !/^https:\/\/script\.google(usercontent)?\.com\//.test(url)) return;
    if (/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
    STATS_URL = url;
    envoyerStat("vue", "");
    document.addEventListener("click", function (ev) {
      var cible = ev.target.closest ? ev.target.closest("[data-suivi]") : null;
      if (cible) envoyerStat("clic", cible.getAttribute("data-suivi"));
    }, true);
  }

  // ---------- Petits outils ----------
  function el(tag, classe, texte) {
    var e = document.createElement(tag);
    if (classe) e.className = classe;
    if (texte !== undefined && texte !== null) e.textContent = texte;
    return e;
  }

  function lienSur(url) {
    url = String(url || "").trim();
    if (!url) return "";
    if (/^(https?:|mailto:|tel:)/i.test(url)) return url;
    if (/^[\w.+-]+@[\w-]+\.[\w.]+$/.test(url)) return "mailto:" + url;
    if (/^(images\/|\.\/|[\w-]+\.html)/i.test(url)) return url;
    if (/^[\w-]+(\.[\w-]+)+/.test(url)) return "https://" + url;
    return "";
  }

  function lienExterne(url, classe) {
    var a = el("a", classe);
    a.href = lienSur(url) || "#";
    if (/^https?:/i.test(a.getAttribute("href"))) {
      a.target = "_blank";
      a.rel = "noopener";
    }
    return a;
  }

  function idYouTube(url) {
    url = String(url || "").trim();
    var m = url.match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/|\/live\/)([\w-]{11})/);
    if (m) return m[1];
    if (/^[\w-]{11}$/.test(url)) return url;
    return "";
  }

  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("visible");
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { t.classList.remove("visible"); }, 2200);
  }

  function partager() {
    var url = location.href.split("#")[0];
    if (navigator.share) {
      navigator.share({ title: document.title, url: url }).catch(function () {});
    } else if (navigator.clipboard) {
      navigator.clipboard.writeText(url).then(function () { toast("Lien copié ✅"); });
    } else {
      prompt("Copie ce lien :", url);
    }
  }

  // ---------- Construction des blocs ----------
  var CONSTRUCTEURS = {
    titre: function (b) {
      return el("h3", "titre-bloc", b.texte);
    },

    texte: function (b) {
      var p = el("p", "titre-bloc", b.texte);
      p.style.fontWeight = "400";
      return p;
    },

    produit: function (b) {
      var carte = el("article", "produit");
      if (b.image) {
        var v = suivi(lienExterne(b.lien, "visuel"), "Produit : " + (b.titre || ""));
        var img = el("img");
        img.src = b.image;
        img.alt = b.titre || "";
        img.loading = "lazy";
        v.appendChild(img);
        carte.appendChild(v);
      }
      var infos = el("div", "infos");
      if (b.titre) infos.appendChild(el("h2", "", b.titre));
      if (b.sous_titre) infos.appendChild(el("p", "", b.sous_titre));
      if (b.lien) {
        var btn = suivi(lienExterne(b.lien, "btn-vert"), "Produit : " + (b.titre || ""));
        btn.textContent = b.bouton || "Découvrir";
        infos.appendChild(btn);
      }
      carte.appendChild(infos);
      return carte;
    },

    video: function (b) {
      var id = idYouTube(b.lien);
      if (!id) return null;
      var box = el("div", "video");
      var f = el("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + id;
      f.title = b.titre || "Vidéo YouTube";
      f.loading = "lazy";
      f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      f.allowFullscreen = true;
      box.appendChild(f);
      return box;
    },

    lien: function (b) {
      var a = suivi(lienExterne(b.lien, "lien"), "Lien : " + (b.titre || ""));
      var ico = el("div", "ico");
      if (b.image) {
        var img = el("img");
        img.src = b.image;
        img.alt = "";
        img.loading = "lazy";
        ico.appendChild(img);
      } else {
        ico.innerHTML = ICONES[b.icone] || ICONES.lien;
      }
      a.appendChild(ico);
      a.appendChild(el("span", "", b.titre));
      return a;
    },

    compteurs: function (b) {
      var grille = el("div", "compteurs");
      (b.elements || []).forEach(function (c) {
        var a = suivi(lienExterne(c.lien, "compteur"), "Compteur : " + (c.type || ""));
        a.setAttribute("data-reseau", c.type || "");
        a.innerHTML = ICONES[c.type] || ICONES.lien;
        a.appendChild(el("span", "nb", c.nombre));
        grille.appendChild(a);
      });
      return grille;
    },

    // Guide gratuit contre prénom + e-mail (inscription envoyée au script Google, puis à Brevo)
    capture: function (b) {
      var box = el("section", "capture");
      if (b.image) {
        var img = el("img", "capture-img");
        img.src = b.image;
        img.alt = b.titre || "";
        img.loading = "lazy";
        box.appendChild(img);
      }
      if (b.titre) box.appendChild(el("h2", "", b.titre));
      if (b.description) box.appendChild(el("p", "capture-desc", b.description));

      var form = el("form");
      form.noValidate = true;
      var piege = el("input", "piege");
      piege.name = "site"; piege.tabIndex = -1; piege.autocomplete = "off";
      piege.setAttribute("aria-hidden", "true");
      var prenom = el("input");
      prenom.name = "prenom"; prenom.type = "text"; prenom.autocomplete = "given-name";
      prenom.placeholder = b.champ_prenom || "Ton prénom"; prenom.required = true; prenom.maxLength = 60;
      var email = el("input");
      email.name = "email"; email.type = "email"; email.autocomplete = "email"; email.inputMode = "email";
      email.placeholder = b.champ_email || "Ton adresse e-mail"; email.required = true; email.maxLength = 254;
      var btn = el("button", "btn-vert", b.bouton || "Recevoir mon guide gratuit");
      btn.type = "submit";
      [piege, prenom, email, btn].forEach(function (x) { form.appendChild(x); });
      // Bouton « éteint » tant que le prénom et un e-mail valide ne sont pas saisis
      function etatBouton() {
        var ok = prenom.value.trim() && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim());
        btn.classList.toggle("eteint", !ok);
      }
      prenom.addEventListener("input", etatBouton);
      email.addEventListener("input", etatBouton);
      etatBouton();
      if (b.consentement) form.appendChild(el("p", "capture-mention", b.consentement));
      box.appendChild(form);
      var merci = el("p", "capture-merci", b.message_succes || "Merci ! Ton guide arrive dans ta boîte mail.");
      merci.hidden = true;
      box.appendChild(merci);

      function reussite() {
        form.hidden = true;
        merci.hidden = false;
        var url = lienSur(b.redirection);
        if (url && !window.PAGE_DATA) setTimeout(function () { location.href = url; }, 2500);
      }

      form.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var p = prenom.value.trim(), m = email.value.trim();
        if (!p) { toast("Indique ton prénom 🙂"); prenom.focus(); return; }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) { toast("Adresse e-mail invalide"); email.focus(); return; }
        if (window.PAGE_DATA) { toast("Aperçu : rien n'est envoyé"); reussite(); return; }
        if (!SCRIPT_URL) { toast("Formulaire pas encore activé"); return; }
        btn.disabled = true;
        btn.textContent = "Envoi…";
        var corps = JSON.stringify({ t: "inscription", prenom: p, email: m, piege: piege.value, c: b.titre || "",
                                     s: sourceVisite(), a: appareil(), p: location.pathname });
        fetch(SCRIPT_URL, { method: "POST", body: corps })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (j && j.ok === false) throw new Error("email");
            reussite();
          })
          .catch(function (err) {
            if (err && err.message === "email") {
              toast("Adresse e-mail invalide");
            } else if (navigator.onLine === false) {
              toast("Pas de connexion internet, réessaie.");
            } else {
              reussite(); // réponse illisible (sécurité du navigateur) mais l'inscription est bien partie
              return;
            }
            btn.disabled = false;
            btn.textContent = b.bouton || "Recevoir mon guide gratuit";
          });
      });
      return box;
    },

    contact: function (b) {
      var box = el("section", "contact");
      box.id = "contact";
      box.appendChild(el("h2", "", b.titre || "Me contacter"));
      if (b.formspree) {
        var form = el("form");
        form.action = /^https?:/.test(b.formspree) ? b.formspree : "https://formspree.io/f/" + b.formspree;
        form.method = "POST";
        [["input", "nom", "text", "Ton nom"],
         ["input", "email", "email", "Ton e-mail"],
         ["textarea", "message", "", "Ton message"]].forEach(function (c) {
          var champ = el(c[0]);
          champ.name = c[1];
          if (c[2]) champ.type = c[2];
          champ.placeholder = c[3];
          champ.required = true;
          form.appendChild(champ);
        });
        var envoyer = el("button", "btn-vert", "Envoyer");
        envoyer.type = "submit";
        form.appendChild(envoyer);
        form.addEventListener("submit", function (ev) {
          ev.preventDefault();
          envoyer.disabled = true;
          envoyerStat("clic", "Contact : message envoyé");
          fetch(form.action, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } })
            .then(function (r) {
              if (!r.ok) throw new Error();
              form.reset();
              toast("Message envoyé, merci ! ✅");
            })
            .catch(function () { toast("Échec de l'envoi, réessaie plus tard."); })
            .then(function () { envoyer.disabled = false; });
        });
        box.appendChild(form);
      } else if (b.email) {
        var c = el("div", "centre");
        var a = el("a", "btn-vert", "M'écrire un e-mail");
        a.href = "mailto:" + b.email;
        c.appendChild(a);
        box.appendChild(c);
      } else {
        return null;
      }
      return box;
    }
  };

  // ---------- Page ----------
  function afficher(d) {
    var page = document.getElementById("page");
    page.innerHTML = "";
    var profil = d.profil || {};
    var theme = d.theme || {};
    var racine = document.documentElement.style;
    if (theme.couleur_haut) racine.setProperty("--haut", theme.couleur_haut);
    if (theme.couleur_centre) racine.setProperty("--centre", theme.couleur_centre);
    if (theme.couleur_bas) racine.setProperty("--bas", theme.couleur_bas);
    if (theme.couleur_bouton) racine.setProperty("--bouton", theme.couleur_bouton);
    if (theme.texte_bouton) racine.setProperty("--texte-bouton", theme.texte_bouton);
    document.title = profil.titre_onglet || profil.nom || "Mes liens";

    // Barre du haut
    var barre = el("div", "barre");
    var abo = d.bouton_abonnement || {};
    if (abo.visible !== false && abo.lien) {
      var ba = suivi(lienExterne(abo.lien, "btn-abo"), "Bouton S'abonner");
      ba.innerHTML = ICONES.cloche;
      ba.appendChild(el("span", "", abo.texte || "S'abonner"));
      barre.appendChild(ba);
    }
    var bp = el("button", "btn-partager");
    bp.type = "button";
    bp.setAttribute("aria-label", "Partager cette page");
    bp.innerHTML = ICONES.partager;
    bp.addEventListener("click", partager);
    barre.appendChild(bp);
    page.appendChild(barre);

    // En-tête
    var entete = el("header", "entete");
    if (profil.photo) {
      var ph = el("img", "photo");
      ph.src = profil.photo;
      ph.alt = profil.nom || "";
      entete.appendChild(ph);
    }
    if (profil.nom) entete.appendChild(el("h1", "nom", profil.nom));
    if (profil.accroche) entete.appendChild(el("p", "accroche", profil.accroche));

    var contactVisible = (d.blocs || []).some(function (b) {
      return b.type === "contact" && b.visible !== false && (b.formspree || b.email);
    });
    var reseaux = el("nav", "reseaux");
    (d.reseaux || []).forEach(function (r) {
      var url = r.lien;
      if (r.type === "email" && !url) {
        if (!contactVisible) return;
        url = "#contact";
      }
      if (!url) return;
      var a = url === "#contact" ? el("a") : lienExterne(url);
      if (url === "#contact") a.href = "#contact";
      a.setAttribute("aria-label", r.type);
      suivi(a, "Réseau : " + r.type);
      a.innerHTML = ICONES[r.type] || ICONES.lien;
      reseaux.appendChild(a);
    });
    if (reseaux.children.length) entete.appendChild(reseaux);
    page.appendChild(entete);

    // Blocs, dans l'ordre du fichier
    var precedent = null;
    (d.blocs || []).forEach(function (b) {
      if (!b || b.visible === false) return;
      var f = CONSTRUCTEURS[b.type];
      if (!f) return;
      var noeud = f(b);
      if (!noeud) return;
      if (ANIMATIONS[b.animation]) noeud.classList.add(ANIMATIONS[b.animation]);
      // Les liens qui se suivent sont regroupés comme sur Beacons
      if (b.type === "lien" && precedent && precedent.type === "lien") {
        precedent.noeud.appendChild(noeud);
        return;
      }
      if (b.type === "titre" || b.type === "texte") {
        page.appendChild(noeud);
        precedent = null;
        return;
      }
      var wrap = el("section", "bloc");
      wrap.appendChild(noeud);
      page.appendChild(wrap);
      precedent = { type: b.type, noeud: wrap };
    });

    var pied = el("footer", "pied", "© " + new Date().getFullYear() + " " + (profil.nom || "") + " · ");
    var cgv = el("a", "", "Mentions légales et conditions de vente");
    cgv.href = "conditions.html";
    cgv.style.textDecoration = "underline";
    pied.appendChild(cgv);
    page.appendChild(pied);
    demarrerStats(d.statistiques);
    compteursAJour();
  }

  // ---------- Compteurs d'abonnés mis à jour chaque jour (compteurs.json, écrit par GitHub Actions) ----------
  function formatAbonnes(n) {
    if (n < 1000) return String(n);
    if (n < 999950) return (Math.round(n / 100) / 10).toFixed(1) + "k";
    return (Math.round(n / 100000) / 10).toFixed(1) + "M";
  }

  function compteursAJour() {
    if (window.PAGE_DATA) return; // aperçu Kennedy AI : nombres saisis
    fetch("compteurs.json?v=" + Date.now(), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        var res = (j && j.reseaux) || {};
        document.querySelectorAll(".compteur[data-reseau]").forEach(function (a) {
          var n = Number(res[a.getAttribute("data-reseau")]);
          var nb = a.querySelector(".nb");
          if (nb && isFinite(n) && n > 0) nb.textContent = formatAbonnes(n);
        });
      })
      .catch(function () {});
  }

  // window.PAGE_DATA sert à l'aperçu en direct de Kennedy AI ; en ligne, on lit page.json.
  var donnees = window.PAGE_DATA
    ? Promise.resolve(window.PAGE_DATA)
    : fetch("page.json?v=" + Date.now(), { cache: "no-store" }).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.json();
      });
  donnees
    .then(afficher)
    .catch(function (e) {
      var page = document.getElementById("page");
      page.innerHTML = "";
      page.appendChild(el("p", "erreur", "Impossible de charger la page (" + e.message + ")."));
      console.error(e);
    });
})();
