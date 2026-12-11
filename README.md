# Le Musée de l'info

Projet réalisé en une nuit pour la **Nuit de l'Info 2026**, sur le thème des grandes innovations de 2006 à 2046.

Le visiteur traverse un musée du futur. Chaque affiche représente une innovation et ouvre un mini-jeu. Mais un mur avance pendant la visite : si vous traînez, il efface vos souvenirs un par un.

**Jouer :** https://lemuseedelinfo.fr/ ou https://tomh0999.github.io/Musee-de-l-info/

![Capture du musée](Ressources%20Images/capture.png)

## Comment ça marche

1. On clique sur « Entrer dans le musée ».
2. On clique sur une affiche : le personnage marche jusqu'à elle, puis le mini-jeu s'ouvre dans une fenêtre.
3. Pendant ce temps, le **mur de l'oubli** progresse de gauche à droite. À chaque palier franchi, il fait oublier une affiche : elle devient inaccessible, et sa fenêtre se ferme si le jeu était ouvert. Quand il a tout recouvert, la visite est perdue.

## Les mini-jeux

| Année | Innovation | Le jeu |
|-------|------------|--------|
| 2006 | Voiture électrique | Maintenir le bouton pour recharger la batterie, et s'arrêter entre 90 % et 99 % |
| 2025 | Test de Turing | Une conversation où il faut répondre de façon à convaincre qu'on est humain, sans faire monter la jauge de suspicion |
| 2026 | Tesla Roadster | Un jeu de type Flappy Bird avec une voiture volante |
| 2028 | Artemis IV | Piloter une fusée jusqu'à la Lune en évitant les astéroïdes |

## L'équipe : No Claude Code

On s'était fixé une contrainte : coder sans IA, pour apprendre JavaScript pour de vrai. 

- **Loan Travail** : la majorité des mini-jeux.
- **Tom Hacot** : l'intégration des jeux dans le musée (déplacement vers les affiches, fenêtre de jeu), le mur de l'oubli et les animations.

Le site est hébergé sur un Raspberry Pi qui sert de serveur web.

## Technique

HTML, CSS et JavaScript, sans framework ni bibliothèque.

```
index.html           page unique : musée, affiches et fenêtre de jeu
css/style.css        mise en page du musée
css/style*.css       une feuille de style par mini-jeu
js/script.js         déplacements, ouverture des jeux, mur de l'oubli
js/games/*.js        un fichier par mini-jeu
Ressources Images/   affiches, sprites et images de fin
```

Chaque jeu vit dans son propre fichier et expose une fonction de lancement (`lancerJeuTuring()`, `lancerJeuArtemis()`, etc.). `script.js` l'appelle quand on ouvre l'affiche correspondante, ce qui nous a permis de travailler en parallèle sans se marcher dessus.

## Lancer en local

Aucune installation : clonez le dépôt et ouvrez `index.html` dans un navigateur.

```
git clone https://github.com/TomH0999/Musee-de-l-info.git
```

## Ce qu'on améliorerait

- Remplacer l'`alert()` de fin par un vrai écran de fin, avec un bouton pour rejouer.
- Rendre le jeu jouable sur mobile.
- Ajouter d'autres innovations entre 2028 et 2046.
