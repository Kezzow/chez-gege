# Chez Gégé

Site vitrine d'un snack de burgers fictif : carte, composition de burger, sauces, horaires et ticket de commande.
HTML, CSS et JavaScript simples, sans installation ni compilation.

## Voir le site en local

Ouvrir `index.html` dans un navigateur, ou lancer `python -m http.server` puis aller sur http://localhost:8000.

## Modifier le contenu

- `script.js` (en haut du fichier) : carte, prix, ingrédients, sauces, horaires, offres, téléphone
- `index.html` : nom, adresse, téléphone, textes
- `style.css` : couleurs et mise en page

Le nom, les prix, l'adresse, le téléphone et les horaires sont des exemples.

## Travailler à plusieurs et mettre en ligne

1. La première fois : `git clone https://github.com/Kezzow/chez-gege.git`
2. Avant chaque session : `git pull`
3. Après les modifications : `git add -A`, `git commit -m "description"`, puis `git push`

Chaque push sur la branche `main` met le site en ligne automatiquement sur Vercel.

`vercel.json` empêche Google de référencer cette démo. À retirer si le site devient un vrai site public.
