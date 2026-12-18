"""Met à jour compteurs.json avec le nombre d'abonnés YouTube, Instagram et Facebook.

Lancé chaque jour par GitHub Actions (.github/workflows/compteurs.yml), sans rien installer.
Les clés viennent des « secrets » du dépôt GitHub (jamais écrites dans les fichiers) :
  YOUTUBE_API_KEY  : clé de l'API YouTube Data v3 (Google Cloud, gratuite)
  META_PAGE_TOKEN  : jeton de la page Facebook (donne aussi l'Instagram professionnel lié)
Les identifiants publics (chaîne YouTube, page Facebook) sont dans page.json → "compteurs_auto".
TikTok n'a pas d'accès ouvert : son nombre reste celui saisi dans Kennedy AI.
"""
import datetime
import json
import os
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

RACINE = Path(__file__).resolve().parents[2]
SORTIE = RACINE / "compteurs.json"


def lire_json(url, params):
    requete = urllib.request.Request(url + "?" + urllib.parse.urlencode(params),
                                     headers={"User-Agent": "compteurs-page-liens"})
    try:
        with urllib.request.urlopen(requete, timeout=30) as r:
            return json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        try:
            detail = json.loads(e.read().decode("utf-8"))
            message = (detail.get("error") or {}).get("message") or str(detail)[:200]
        except Exception:
            message = ""
        raise RuntimeError(f"HTTP {e.code} {message}".strip()) from None


def youtube(cle, chaine):
    d = lire_json("https://www.googleapis.com/youtube/v3/channels",
                  {"part": "statistics", "id": chaine, "key": cle})
    items = d.get("items") or []
    if not items:
        raise RuntimeError("chaîne introuvable (vérifie l'identifiant UC…)")
    stats = items[0].get("statistics", {})
    if stats.get("hiddenSubscriberCount"):
        raise RuntimeError("le nombre d'abonnés est masqué sur la chaîne")
    return int(stats["subscriberCount"])


def meta(jeton, page_id):
    d = lire_json(f"https://graph.facebook.com/{page_id}",
                  {"fields": "followers_count,fan_count,instagram_business_account{followers_count}",
                   "access_token": jeton})
    facebook = d.get("followers_count") or d.get("fan_count")
    instagram = (d.get("instagram_business_account") or {}).get("followers_count")
    return facebook, instagram


def main():
    page = json.loads((RACINE / "page.json").read_text(encoding="utf-8"))
    conf = page.get("compteurs_auto") or {}
    try:
        ancien = json.loads(SORTIE.read_text(encoding="utf-8"))
    except Exception:
        ancien = {}
    reseaux = dict(ancien.get("reseaux") or {})
    erreurs = []

    cle_yt, chaine = os.environ.get("YOUTUBE_API_KEY", "").strip(), (conf.get("youtube_chaine_id") or "").strip()
    if cle_yt and chaine:
        try:
            reseaux["youtube"] = youtube(cle_yt, chaine)
        except Exception as e:
            erreurs.append(f"YouTube : {e}")
    else:
        erreurs.append("YouTube : clé YOUTUBE_API_KEY ou identifiant de chaîne manquant")

    jeton, page_id = os.environ.get("META_PAGE_TOKEN", "").strip(), (conf.get("facebook_page_id") or "").strip()
    if jeton and page_id:
        try:
            fb, ig = meta(jeton, page_id)
            if fb is not None:
                reseaux["facebook"] = int(fb)
            if ig is not None:
                reseaux["instagram"] = int(ig)
            else:
                erreurs.append("Instagram : compte non relié à la page ou permission instagram_basic manquante")
        except Exception as e:
            erreurs.append(f"Facebook/Instagram : {e}")
    else:
        erreurs.append("Facebook/Instagram : jeton META_PAGE_TOKEN ou identifiant de page manquant")

    resultat = {
        "maj": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
        "reseaux": reseaux,
        "erreurs": erreurs,
    }
    SORTIE.write_text(json.dumps(resultat, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("Compteurs :", reseaux)
    for e in erreurs:
        print("Attention :", e)


if __name__ == "__main__":
    main()
