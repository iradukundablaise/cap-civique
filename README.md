# Cap civique

Application web de révision pour l'examen civique français (carte de séjour pluriannuelle et carte de résident).

- Les 227 fiches de la formation civique, classées par thématique et sous-thème, avec leurs images et un lien vers la page officielle
- Parcours suivi : fiches lues ou à revoir, reprise là où on s'est arrêté, réinitialisation d'une fiche, d'un sous-thème ou d'une thématique
- Un mini quiz par sous-thème (124 questions à choix multiples, 4 propositions, correction expliquée et lien vers la fiche), avec le meilleur score enregistré
- Questions officielles CSP et CR à cocher (« Je sais » / « À revoir »)
- Recherche dans le texte des fiches, notes personnelles, mode clair ou sombre

- Installable comme une application (téléphone, tablette, ordinateur) et utilisable hors connexion

La progression est enregistrée dans le navigateur (localStorage). Réglages > « Copier ma progression » permet de la transférer d'un appareil à l'autre.

## Mise en ligne

Site statique, sans étape de build : il suffit de servir le dossier tel quel (GitHub Pages, branche `main`, dossier racine).

## Application installable (PWA)

- `manifest.webmanifest` et `icons/` : nom, icônes et affichage plein écran.
- `sw.js` : service worker qui met en cache toutes les fiches et images pour un usage hors connexion.
- Après toute modification d'un fichier du site, régénérer le service worker pour que les appareils reçoivent la mise à jour :

```bash
python3 outils/gen_sw.py
```

La nouvelle version s'installe en arrière-plan, sans message, et s'affiche à la prochaine ouverture de l'appli.

## Source et licence des contenus

Contenus issus du site officiel [formation-civique.interieur.gouv.fr](https://formation-civique.interieur.gouv.fr/) (ministère de l'Intérieur), réutilisés sous [licence Etalab 2.0](https://github.com/etalab/licence-ouverte/blob/master/LO.md), relevés en décembre 2026.

Application de révision **non officielle**, sans lien avec le ministère de l'Intérieur.
