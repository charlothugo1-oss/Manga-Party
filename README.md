# Soirée Manga

Jeux de soirée sur les mangas et animés (One Piece, Naruto, Dragon Ball Z), à jouer sur un seul téléphone qu'on se passe :

- **Imposteur** : tout le monde a le même perso, sauf l'imposteur.
- **Enchères** : on parie combien de persos d'une catégorie on peut citer, puis on le prouve.
- **Chrono 1 minute** : un maximum de noms en 60 secondes.
- **Vrai ou faux** : des affirmations sur les animés.
- **Qui suis-je ?** : quatre indices, du plus dur au plus facile.
- **Mot interdit** : fais deviner un perso sans dire les mots interdits.
- **Pendu manga** : trouve le perso lettre par lettre.
- **Blind test fredonné** : un joueur fredonne un opening, les autres trouvent l'animé.
- **Qui a dit ça ?** : retrouve le perso derrière une réplique culte.
- **Tu préfères ?** : des dilemmes manga, la majorité gagne.
- **Draft d'équipe** : chacun choisit ses persos à tour de rôle, puis on vote pour la meilleure équipe.
- **Tournoi** (aussi en ligne), **mode solo**, **défi du jour** et **jeu en ligne** (chacun sur son téléphone).

**Profils joueurs** : chaque joueur a un pseudo et une tête de perso. Les têtes se débloquent avec la progression par animé (pourcentage : +1 % par partie terminée, +2 % au défi du jour réussi, 2 % max par animé et par jour ; séries d’Entraînement en Expert ; défis cachés ; les persos les plus adorés à 100 %). Tout reste sur le téléphone.

Chaque jeu explique ses règles en 3 étapes (bouton « ? » en haut à droite pendant la partie).

Appli web en HTML/CSS/JS pur, installable sur l'écran d'accueil (PWA) et jouable hors ligne.

## Fichiers

- `index.html` : toute l'appli (contenu des jeux compris, en haut du script).
- `manifest.webmanifest` + `icons/` : nom et icône pour l'installation.
- `sw.js` : service worker, garde l'appli en cache pour le hors-ligne.
- `.github/workflows/deploy.yml` : publie le site sur GitHub Pages à chaque modif fusionnée sur `main`.

## Installer sur le téléphone

Ouvre l'adresse GitHub Pages dans le navigateur, puis :
- **iPhone (Safari)** : bouton Partager, puis « Sur l'écran d'accueil ».
- **Android (Chrome)** : menu ⋮, puis « Installer l'application ».

Fan-jeu non officiel, sans image officielle.
