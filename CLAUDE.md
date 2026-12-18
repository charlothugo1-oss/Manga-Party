# Manga Party : consignes pour Claude

Toute l'appli tient dans `index.html` (PWA, interface en français). Les données des jeux sont en haut du script.

## Règle permanente : propager chaque nouveau perso dans tous les jeux

Demande de Hugo (18 décembre 2026) : **à chaque fois qu'un nouveau perso est ajouté quelque part, l'ajouter aussi dans tous les jeux où il peut aller**, solo comme en équipe, avec des **informations exactes et les plus récentes possibles** (vérifiées sur le web, jamais de mémoire : primes, tailles, âges, rangs, répliques…).

Quand tu ajoutes ou touches un perso, passe cette liste et complète chaque table où il a sa place :

| Table (dans `index.html`) | Jeux concernés | Ce qu'il faut pour le perso |
|---|---|---|
| `ANIME[a].cats` | Chrono, Imposteur, Intrus (solo), La chaîne, Perso mystère | L'ajouter à toutes les catégories de persos (`p:1`) dont il fait partie |
| `HARD` | Imposteur et Chrono en Expert | Paires et catégories pointues |
| `AUC` | Enchères, Perso flou, Perso mystère | Persos connus de l'animé |
| `ENC_T` | Enchères (classement S à D), Plus ou moins « le plus fort » | Son rang, à la bonne place dans le rang |
| `POW_RAW`, `SYN_T` | Enchères et Draft (force des équipes, synergies) | Place dans le classement, groupes |
| `QSJ` + `X(...)` (`QX`) | Qui suis-je ?, solo, Pendu, Boss du jour, Perso mystère | 4 indices du plus dur au plus facile, indices de rechange |
| `VF` | Vrai ou faux, solo | Affirmations vérifiées |
| `QD` | Qui a dit ça ? | Répliques exactes |
| `MI_RAW` | Mot interdit | 3 mots interdits |
| `PM_RAW` | Plus ou moins (primes, tailles, âges) | Chiffres officiels à jour (primes : après le dernier arc) |
| `BOSS` | Boss du jour | Seulement pour un grand méchant |
| `PIC_SRC`, images AniList (`outils/anilist_*.py/js`, `outils/alias-persos.js`) | Images des persos partout | Portrait dessiné + image AniList |
| `TPQ`, `RK_CRIT` | Tu préfères ?, classements | Si le perso s'y prête |

Garde exactement le même nom de perso dans toutes les tables (sinon l'image et les correspondances ne marchent pas).

## Habitudes du projet

- Récupérer `main` avant de commencer : plusieurs fils modifient `index.html` en même temps.
- Tester dans Chromium (Playwright) avant d'ouvrir la PR.
- Hugo valide puis demande de fusionner. La fusion sur `main` publie le site sur GitHub Pages.
