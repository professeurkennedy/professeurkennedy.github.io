# Ma page de liens — mini-guide

Dossier : `C:\Users\YF\Documents\page-liens-kennedy`

| Fichier | Rôle | À modifier ? |
|---|---|---|
| `page.json` | **Tout le contenu** : textes, liens, ordre, blocs visibles ou masqués, couleurs | **Oui, c'est le seul** |
| `images/` | Photo de profil, couvertures, icônes | Oui, pour ajouter des images |
| `outils/` | Script Google (statistiques + inscriptions) et texte de l'e-mail de bienvenue (non publiés) | À copier (parties 3 et 5) |
| `fichiers/` | PDF offerts (guide gratuit) | Via Kennedy AI |
| `produits.json` | Tes produits digitaux (pages de vente) | Via Kennedy AI |
| `produits/<nom>/` | Pages de vente générées par Kennedy AI à chaque enregistrement | Non |
| `prive/` | Fichiers vendus (PDF…) : **jamais publiés** | Via Kennedy AI |
| `emails/` | Modèles des e-mails de reçu (générés par Kennedy AI) | Non |
| `conditions.html` | Mentions légales, conditions de vente, confidentialité (générée par Kennedy AI) | Non |
| `index.html`, `style.css`, `app.js` | Affichage de la page | Non |
| `produit.html`, `boutique.css`, `boutique.js` | Affichage des pages de vente | Non |

> Les achats des deux guides passent toujours par la **boutique Beacons** (les boutons « Découvrir » y mènent).
> Garde donc ton compte Beacons tant que tu vends par là. Quand tu auras tes propres pages de vente, il suffira de changer le lien.

---

## 1. Mettre la page en ligne (une seule fois, gratuit)

C'est toi qui crées le compte, le dépôt et le jeton, et qui tapes ton mot de passe.

1. Va sur **github.com** → *Sign up*. Choisis un nom d'utilisateur, par exemple `professeurkennedy`.
   Ton adresse sera `https://<nom-utilisateur>.github.io`.
2. Une fois connecté : bouton **+** en haut à droite → **New repository**.
   - *Repository name* : exactement `<nom-utilisateur>.github.io` (ex. `professeurkennedy.github.io`)
   - Coche **Public** → **Create repository**. Laisse-le vide.
3. Crée le **jeton** qui permet à Kennedy AI de publier : photo de profil → **Settings** → **Developer settings** →
   **Personal access tokens** → **Fine-grained tokens** → **Generate new token**.
   - *Repository access* : **Only select repositories** → ton dépôt `….github.io`
   - *Permissions* : **Contents**, **Pages**, **Workflows** et **Actions** → *Read and write*
     (Workflows et Actions servent aux compteurs d'abonnés automatiques, partie 4)
   - *Expiration* : la plus longue proposée (il faudra le renouveler ensuite)
   - **Generate token**, puis copie-le (il commence par `github_pat_`).
4. Dans **Kennedy AI** → **🔗 Ma page de liens** → onglet **Publication** : colle le nom du dépôt
   (ex. `professeurkennedy/professeurkennedy.github.io`) et le jeton → **Vérifier et enregistrer**.
   Le jeton reste sur ton PC (fichier `.kennedy_page_liens.json` de ton dossier utilisateur), jamais dans la page publiée.
5. Clique sur **Publier en ligne** : Kennedy AI envoie tout le dossier et active GitHub Pages.
6. Attends 1 à 2 minutes : la page est en ligne à `https://<nom-utilisateur>.github.io`.
   Mets cette adresse dans la bio de TikTok, Instagram, YouTube et Facebook.

Si GitHub Pages ne s'active pas tout seul : dans le dépôt, **Settings** → **Pages** → *Source* :
**Deploy from a branch**, *Branch* : **main** / **(root)** → **Save**.

---

## 2. Modifier la page

### Depuis Kennedy AI (recommandé)
Barre latérale → **🔗 Ma page de liens**.
- **Blocs** : ouvre un bloc pour modifier ses textes, son lien, son image (bouton d'envoi depuis ton PC,
  l'image est réduite automatiquement), le rendre visible ou non, lui donner une **animation**
  (gonfle / dégonfle, secousse, rebond), le **monter / descendre**, le **dupliquer** ou le **supprimer**.
  En bas : **Ajouter un bloc** (produit, lien, titre, vidéo, texte, compteurs, contact), en haut ou en bas de la page.
- **En-tête et réseaux** : nom, accroche, photo, bouton « S'abonner », icônes des réseaux.
- **Apparence** : couleurs du fond et des boutons.
- L'**aperçu en direct** à droite montre le résultat immédiatement.
- **Enregistrer** garde les changements sur ton PC (l'ancienne version est gardée dans `page.json.bak`) ;
  **Annuler les modifications** revient à la dernière version enregistrée ;
  **Publier en ligne** enregistre puis met la page à jour sur Internet (1 à 2 minutes).

### À la main, directement sur GitHub (dépannage)
Ouvre ton dépôt → clique sur `page.json` → icône crayon ✏️ → modifie → **Commit changes**.
⚠️ Fais ensuite la même modification dans Kennedy AI, sinon la prochaine publication depuis Kennedy AI
remettra l'ancienne version.

Règles du fichier `page.json` :
- garde les guillemets `"..."` autour des textes ;
- une virgule **entre** deux blocs `{ ... }`, mais **pas** après le dernier ;
- si la page affiche « Impossible de charger la page », il manque une virgule ou un guillemet :
  colle le contenu sur **jsonlint.com** pour trouver l'erreur.

### Les blocs (dans `"blocs"`, affichés dans cet ordre)

Pour **déplacer** un bloc : coupe-colle-le plus haut ou plus bas dans la liste.
Pour **masquer** un bloc sans le supprimer : `"visible": false`.
Pour **animer** un bloc : `"animation": "gonfle"` (ou `"secousse"`, `"rebond"`, `""` pour aucune).

**Titre de section**
```json
{ "type": "titre", "visible": true, "texte": "🚀 Deviens entrepreneur 🚀" }
```

**Produit / page de vente** (carte avec image et bouton vert)
```json
{
  "type": "produit", "visible": true,
  "image": "images/ma-couverture.webp",
  "titre": "Mon nouveau guide",
  "sous_titre": "Idées / Méthode / Résultats",
  "bouton": "Découvrir",
  "lien": "https://adresse-de-la-page-de-vente"
}
```

**Lien simple** (`icone` au choix : `instagram`, `tiktok`, `facebook`, `youtube`, `email`, ou vide ; ou une petite `image`)
```json
{ "type": "lien", "visible": true, "titre": "Mon lien", "icone": "", "image": "images/logo.webp", "lien": "https://..." }
```

**Vidéo YouTube** (colle simplement l'adresse de la vidéo, Shorts acceptés)
```json
{ "type": "video", "visible": true, "lien": "https://www.youtube.com/watch?v=EQVIlEEDdHk" }
```

**Compteurs d'abonnés** : change les nombres dans `"nombre": "76.1k"`.

**Formulaire de contact** (masqué par défaut)
- Simple : mets ton adresse dans `"email": "..."` et `"visible": true` → bouton « M'écrire un e-mail ».
- Vrai formulaire : crée un compte gratuit sur **formspree.io** (50 messages/mois), crée un formulaire,
  copie son code (ex. `xyzabcd`) dans `"formspree": "xyzabcd"` et mets `"visible": true`.
  L'icône e-mail de l'en-tête apparaît alors et mène au formulaire.

### Le reste
- **En-tête** : `"profil"` → `nom`, `accroche`, `photo`.
- **Icônes réseaux** sous le nom : `"reseaux"` (laisse `"lien": ""` pour en masquer une).
- **Bouton S'abonner** : `"bouton_abonnement"` (mène à YouTube avec la demande d'abonnement).
- **Couleurs** : `"theme"` (codes couleur, ex. `#0b5cab`).

### Ajouter une image
Sur GitHub : ouvre le dossier `images` → **Add file** → **Upload files** → glisse l'image → **Commit changes**.
Puis utilise `"images/nom-du-fichier.webp"` dans `page.json`.
Conseil : des images de moins de 300 Ko pour que la page reste rapide sur téléphone.

---

## 3. Statistiques (visites, clics, provenance, appareils) — gratuit

Ta page enregistre chaque visite et chaque clic dans **une feuille Google à toi**, et Kennedy AI les affiche
(onglet **Statistiques** de « 🔗 Ma page de liens »). Aucune donnée personnelle : ni adresse IP, ni cookie.

### Mise en place (une seule fois, environ 10 minutes)
1. Va sur **sheets.google.com** (avec ton compte Google) → **Feuille de calcul vierge**.
   Nomme-la par exemple « Stats page de liens ».
2. Menu **Extensions** → **Apps Script**. Efface le code présent, puis colle **tout** le contenu du fichier
   `outils/statistiques_google_apps_script.gs` (dans le dossier de la page ; ouvre-le avec le Bloc-notes).
   Clique sur l'icône **Enregistrer** 💾.
3. En haut, choisis la fonction **initialiser** puis clique sur **▶ Exécuter**.
   Google demande une autorisation : **Examiner les autorisations** → ton compte →
   (si « Google n'a pas validé cette application » : **Paramètres avancés** → **Accéder à … (non sécurisé)** :
   c'est normal, c'est ton propre script) → **Autoriser**.
   Le **journal d'exécution** affiche « Clé de lecture à coller dans Kennedy AI : … » : copie cette clé.
4. **Déployer** (bouton bleu en haut à droite) → **Nouveau déploiement** → roue ⚙️ → **Application Web** :
   - *Exécuter en tant que* : **Moi**
   - *Qui peut accéder* : **Tout le monde**
   - **Déployer** → copie l'**URL de l'application Web** (elle finit par `/exec`).
5. Dans **Kennedy AI** → **🔗 Ma page de liens** → onglet **Statistiques** :
   colle l'URL dans « Adresse du script Google », colle la clé dans « Clé de lecture » → **Enregistrer la clé**,
   puis **Enregistrer** et **Publier en ligne** (en haut) pour que la page commence à compter.
6. Pour ne **pas compter tes propres visites** : ouvre une fois ta page avec `?moi=1` à la fin de l'adresse
   (ex. `https://professeurkennedy.github.io/?moi=1`) sur ton téléphone et ton ordinateur. `?moi=0` pour annuler.

### Ce que tu vois dans Kennedy AI
- **Vues**, **Clics**, **Taux de clic** sur 7, 30 ou 90 jours, et la courbe par jour.
- **Provenance** (TikTok, Instagram, Facebook, YouTube, Google, Direct…) et **appareils** (mobile, ordinateur, tablette).
- **Clics par élément** : chaque produit, lien, icône de réseau et compteur.
- Astuce : pour être sûr de la provenance, mets en bio l'adresse avec `?src=` :
  `…github.io/?src=TikTok` sur TikTok, `?src=Instagram` sur Instagram, etc.

Si tu modifies le script plus tard : **Déployer** → **Gérer les déploiements** → crayon ✏️ →
*Version* : **Nouvelle version** → **Déployer** (l'URL reste la même).
Toutes les données restent consultables dans la feuille Google, onglet `evenements`.

---

## 4. Compteurs d'abonnés automatiques — gratuit

Chaque jour (vers 6 h), une tâche GitHub gratuite (« GitHub Actions ») lit tes abonnés **YouTube**, **Instagram**
et **Facebook** et met la page à jour, même PC éteint. Elle est envoyée sur GitHub avec le reste de la page
(dossier `.github`) quand tu cliques sur **Publier en ligne**.
**TikTok** n'ouvre pas ses chiffres aux petits outils : son nombre reste celui saisi dans Kennedy AI
(onglet Blocs → « Compteurs d'abonnés »). Si une source ne répond pas, la page garde le dernier nombre connu.

Les deux clés ci-dessous se rangent dans les **secrets** de ton dépôt GitHub (jamais dans les fichiers de la page) :
dépôt → **Settings** → **Secrets and variables** → **Actions** → **New repository secret**.

### A. YouTube (environ 10 minutes)
1. Va sur **console.cloud.google.com** (ton compte Google) → **Créer un projet** (ex. « Compteurs Kennedy »).
   Aucune carte bancaire n'est demandée pour cet usage.
2. Menu **API et services** → **Bibliothèque** → cherche **YouTube Data API v3** → **Activer**.
3. **API et services** → **Identifiants** → **Créer des identifiants** → **Clé API** → copie la clé.
   (Conseillé : **Modifier la clé** → *Restrictions d'API* → **YouTube Data API v3** → Enregistrer.)
4. Kennedy AI → **🔗 Ma page de liens** → onglet **Publication** → « Vérifier ta clé YouTube » : colle-la → **Tester la clé**.
5. Sur GitHub, crée le secret **`YOUTUBE_API_KEY`** avec cette clé.

### B. Instagram + Facebook (environ 30 minutes)
Prérequis : ton Instagram est un **compte professionnel** (Créateur ou Entreprise) **relié à ta page Facebook**
(Instagram → Paramètres → Type de compte ; et page Facebook → Paramètres → Comptes liés → Instagram).
1. Va sur **developers.facebook.com** (ton compte Facebook) → **Mes apps** → **Créer une app**.
   Choisis le cas d'usage « Autre », puis le type **Entreprise** (Business). Nom : « Compteurs Kennedy ».
2. Dans l'app : **Paramètres de l'app** → **Général** : copie l'**ID de l'app** et la **Clé secrète** (bouton Afficher).
3. Menu **Outils** → **Explorateur de l'API Graph** : en haut à droite, choisis ton app ; *Utilisateur ou Page* :
   **Obtenir un token d'accès utilisateur** ; ajoute les autorisations
   `pages_show_list`, `pages_read_engagement`, `instagram_basic`, `business_management` →
   **Generate Access Token** → coche ta page **Professeur Kennedy** et ton compte Instagram → copie le jeton.
4. Kennedy AI → onglet **Publication** → « Assistant Facebook / Instagram » : colle l'ID, la clé secrète et le jeton →
   **Obtenir le jeton permanent**. Il affiche tes abonnés Facebook et Instagram et un **jeton de page** (qui n'expire pas).
5. Sur GitHub, crée le secret **`META_PAGE_TOKEN`** avec ce jeton de page.
   L'app Meta peut rester en mode « Développement » : elle ne lit que ta propre page.
   Si tu changes ton mot de passe Facebook, refais les étapes 3 à 5.

### C. Lancer
- Clique sur **Publier en ligne**, puis **Mettre à jour maintenant** (onglet Publication) : 2-3 minutes plus tard,
  le résultat s'affiche dans Kennedy AI (« Dernière mise à jour… ») et sur ta page.
- Ensuite tout se fait seul, chaque jour. Le détail de chaque passage est visible sur GitHub, onglet **Actions**.
- Si GitHub t'écrit qu'il a mis en pause la tâche (cela arrive après 60 jours sans activité sur le dépôt) :
  onglet **Actions** → « Compteurs d'abonnés » → **Enable workflow**.

---

## 5. Guide gratuit contre prénom + e-mail (récupération d'e-mails) — gratuit

Le bloc **« Guide gratuit »** (tout en haut de la page) demande le prénom et l'e-mail. À chaque inscription :
1. ton **script Google** (le même que pour les statistiques) range le prénom et l'e-mail dans ta feuille,
   onglet **`inscrits`**, et compte l'inscription dans les statistiques de Kennedy AI ;
2. il ajoute la personne à ta **liste Brevo** ;
3. **Brevo** lui envoie automatiquement l'e-mail avec le guide (et plus tard, si tu veux, d'autres e-mails vers ton guide payant).

Brevo gratuit : contacts illimités, **300 e-mails par jour**, lien de désinscription ajouté automatiquement.
Prérequis : la partie 3 (script Google) est faite.

### A. Le PDF
Kennedy AI → **🔗 Ma page de liens** → **Blocs** → ouvre « Guide gratuit » → **Envoyer le PDF du guide gratuit**.
Puis **Enregistrer** et **Publier en ligne**. Le lien public du PDF s'affiche sous le bouton d'envoi : garde-le pour l'e-mail.

### B. Brevo (environ 20 minutes)
1. Va sur **brevo.com** → inscription gratuite (offre **Free**).
2. **Expéditeur** : menu de ton profil → **Expéditeurs, domaines et IP dédiées** → **Expéditeurs** → ajoute
   « Professeur Kennedy » avec ton adresse e-mail et valide le code reçu.
   (Avec une adresse Gmail, Brevo peut signaler une délivrabilité moins bonne ; un nom de domaine à toi, environ 10 €/an,
   l'améliorera plus tard. Ce n'est pas obligatoire pour démarrer.)
3. **Liste** : **Contacts** → **Listes** → **Créer une liste**, par ex. « Guide gratuit 5 produits ». Note son **ID** (un numéro).
4. **Prénom** : **Contacts** → **Paramètres** → **Attributs de contact** : repère le nom de l'attribut du prénom
   (`PRENOM` ou `FIRSTNAME`).
5. **Clé API** : menu du profil → **SMTP et API** → onglet **Clés API** → **Générer une nouvelle clé API** → copie-la.
   Si Brevo bloque les « adresses IP non reconnues » (menu **Sécurité** → **Adresses IP autorisées**) :
   désactive ce blocage, car les serveurs de Google changent d'adresse.

### C. Relier le script Google à Brevo
1. Ouvre ta feuille de statistiques → **Extensions** → **Apps Script**. Remplace tout le code par la **nouvelle version**
   du fichier `outils/statistiques_google_apps_script.gs`, puis **Enregistrer** 💾.
2. Roue ⚙️ **Paramètres du projet** → **Propriétés du script** → **Ajouter une propriété** :
   - `BREVO_CLE` = ta clé API Brevo
   - `BREVO_LISTE` = l'ID de ta liste (le numéro)
   - `BREVO_ATTRIBUT_PRENOM` = `FIRSTNAME` (seulement si l'attribut du prénom ne s'appelle pas `PRENOM`)
3. Retour à l'éditeur : choisis la fonction **testerBrevo** → **▶ Exécuter** → accepte la nouvelle autorisation
   (connexion à un service externe). Le journal doit afficher « envoyé à Brevo », et ton adresse apparaît dans la liste Brevo.
4. **Déployer** → **Gérer les déploiements** → crayon ✏️ → *Version* : **Nouvelle version** → **Déployer**
   (l'adresse `/exec` ne change pas).

### D. L'e-mail automatique dans Brevo
1. **Automatisations** → **Créer une automatisation** → modèle **Message de bienvenue**.
2. Point de départ : **un contact est ajouté à la liste** « Guide gratuit 5 produits ».
3. Étape **Envoyer un e-mail** → objet : celui du bloc dans Kennedy AI → éditeur **Coder votre propre HTML** →
   colle le code affiché par Kennedy AI (bloc « Guide gratuit » → **Afficher l'e-mail prêt à coller dans Brevo**).
   Le prénom, le bouton du PDF et le bouton vers ton guide complet sont déjà dedans.
4. **Activer** l'automatisation.

### E. Tester
Inscris-toi sur ta page en ligne avec une **autre** de tes adresses e-mail : tu dois recevoir l'e-mail en moins d'une
minute, voir la ligne dans l'onglet `inscrits` de ta feuille (colonne `brevo` = « envoyé à Brevo ») et
l'inscription dans Kennedy AI (onglet **Statistiques**).
Si la colonne `brevo` affiche une erreur, elle en donne la raison (clé, liste, attribut, adresse IP…).

### Modifier le bloc
Dans Kennedy AI : titre, description, image, textes des champs et du bouton, mention de consentement,
message de remerciement et **redirection** facultative (par ex. vers ta page de vente quelques secondes après l'inscription).
Pour plusieurs guides gratuits : ajoute un autre bloc « Guide gratuit » ; la colonne `formulaire` de la feuille indique lequel.

---

## 6. Produits digitaux (pages de vente)

Dans Kennedy AI : **🔗 Ma page de liens → Produits digitaux**.

- **La liste** : chaque produit avec son image, son prix, ses ventes. **Modifier**, **Voir** (page en ligne),
  **⋯** (dupliquer, monter/descendre, supprimer) et **Nouveau produit**.
- **Modifier un produit**, en 4 parties (comme Beacons), avec l'aperçu téléphone à droite :
  1. **Page produit** : titre, adresse, visible / bientôt disponible, prix + prix barré (le « 60% off » est calculé
     tout seul), texte du bouton, **offre limitée** (nombre total, déjà vendus → « 28 RESTANT » + barre),
     description, images, **fichiers vendus** (PDF), « Rencontrez le créateur » / bouton message, référencement.
  2. **Paiement** : textes du formulaire (nom, e-mail, case newsletter, bouton « Payer »).
  3. **Écran de succès** : titre, message de remerciement, bouton de téléchargement.
  4. **E-mail reçu** : l'e-mail de reçu de l'acheteur (objet, remerciement, bouton, récapitulatif, aide).
- **Enregistrer** crée la page `produits/<adresse>/` de chaque produit ; **Publier en ligne** l'envoie sur GitHub.
  Adresse d'un produit : `https://TON-NOM.github.io/produits/guide-produits-innovants/`.
- Les **fichiers vendus** restent dans `prive/` sur ton PC : ils ne sont jamais publiés (le dépôt GitHub est public).
- Les **statistiques** des pages de vente (visites, clics « Acheter », pages de paiement, achats) sont dans
  l'onglet **Statistiques** de la page de liens, tableau « Pages de vente ».

Tant que la **vente n'est pas ouverte** pour un produit (Paiement → « Vente ouverte »), le bouton « Payer » affiche
« Le paiement en ligne sera activé très bientôt ». Garde les liens Beacons sur ta page de liens jusqu'à la partie 7.

---

## 7. Paiement Stripe (vente et livraison automatiques) — sans abonnement

**Comment ça marche :** le client remplit le formulaire de paiement → ton script Google crée le paiement chez Stripe
(le prix est lu dans ta page publiée, jamais envoyé par le navigateur) → le client paie sur la page sécurisée de
Stripe (carte, Apple Pay, Google Pay) → il revient sur l'écran de succès avec son bouton **Télécharger** → il reçoit
l'**e-mail de reçu** envoyé depuis ton Gmail. La vente s'inscrit dans ta feuille Google (onglet `ventes`) et dans
Kennedy AI. Si le client ferme la page trop tôt, le script rattrape la vente dans les 10 minutes et envoie le reçu.

**Coût :** aucun abonnement. Stripe prend une commission par vente (en Europe, environ 1,5 % + 0,25 € par carte
européenne : vérifie sur stripe.com/fr/pricing), soit environ 0,40 € sur 9,90 €.
Limite : Gmail envoie au plus 100 e-mails par jour depuis un compte gratuit (donc 100 reçus par jour).

### A. Compte Stripe (toi seul)
1. Crée ton compte sur **stripe.com/fr**. Le **mode test** marche tout de suite ; pour encaisser pour de vrai,
   Stripe te demandera ensuite ton identité, ton activité et ton IBAN (« Activer les paiements »).
2. **Paramètres → Moyens de paiement** : la carte est active ; vérifie Apple Pay et Google Pay.
3. **Développeurs → Clés API → Créer une clé restreinte** (en mode test d'abord) :
   nom « Page Kennedy », permission **Checkout Sessions : Écriture**, tout le reste « Aucun ».
   Copie la clé (elle commence par `rk_test_`). Ne la donne à personne, ne la colle que dans le script Google.

### B. Le script Google
1. Ouvre ta feuille de statistiques → **Extensions → Apps Script**, remplace **tout** le code par la nouvelle
   version de `outils/statistiques_google_apps_script.gs`, enregistre.
2. ⚙️ **Paramètres du projet → Propriétés du script** → ajoute `STRIPE_CLE` = ta clé `rk_test_…`.
3. Choisis la fonction **`activerBoutique`** → **Exécuter** → autorise (Google demande l'accès à Drive pour les
   fichiers vendus, à l'envoi d'e-mails pour les reçus et aux déclencheurs). Le journal affiche « Boutique activée (MODE TEST) ».
4. **Déployer → Gérer les déploiements → ✏️ → Version : Nouvelle version → Déployer** (l'adresse ne change pas).

### C. Kennedy AI
1. Dans chaque produit, ajoute le **PDF** (Page produit → Fichiers du produit).
2. **Publier en ligne** : ta page part sur GitHub, puis Kennedy AI donne l'adresse de ton site au script et
   envoie tes PDF dans ton Google Drive (dossier « Professeur Kennedy — fichiers vendus », jamais publié).
3. Liste des produits → **Paiement Stripe** : les 4 étapes doivent être cochées.
4. Ouvre un produit → **Paiement** → active **Vente ouverte** → **Enregistrer** → **Publier en ligne**.

### D. Achat de test
Sur ta page en ligne, achète le produit avec la carte de test **4242 4242 4242 4242**, une date future et
n'importe quel code (aucun argent réel). Vérifie : l'écran de succès et son bouton Télécharger, l'e-mail de reçu,
la ligne dans l'onglet `ventes` (colonne `recu` = « reçu envoyé »), et Kennedy AI → Statistiques → Ventes.

### E. Passer en réel
Une fois les paiements activés par Stripe : crée la même clé restreinte en **mode réel** (`rk_live_…`) et
remplace la valeur de `STRIPE_CLE` (pas besoin de redéployer). Fais un vrai achat pour vérifier, puis remplace les
liens Beacons de ta page de liens par les liens de tes pages de vente (`…/produits/<adresse>/`).

### Bon à savoir
- **Remboursement** : depuis Stripe (Paiements → le paiement → Rembourser).
- **Newsletter** : si le client coche la case et que Brevo est relié (partie 5), il est ajouté à ta liste.
- **Offre limitée** : le nombre restant compte les ventes Stripe en plus des « déjà vendus » saisis à la main.
- **Droit de rétractation** : la case obligatoire « je renonce à mon droit de rétractation » est sur la page de paiement.
- **Mentions légales et conditions de vente** (demandées par la loi et par Stripe) : Kennedy AI → Produits digitaux →
  « Mentions légales et conditions de vente » (en bas de la liste). Remplis ton nom, statut, SIRET, adresse, e-mail et
  ton **médiateur de la consommation** (obligatoire pour vendre à des particuliers : adhésion payante auprès d'un médiateur
  agréé, liste sur economie.gouv.fr/mediation-conso). La page `conditions.html` est générée et liée en bas de toutes tes
  pages et sur la page de paiement. C'est un modèle : fais-le relire en cas de doute.
