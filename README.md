# Portfolio de Mohammed Tabibi

Site statique en HTML, CSS et JavaScript, sans dépendance, déployé sur Netlify.
En ligne : https://mohammed-tabibi.netlify.app/

## Structure

- `index.html` : tout le contenu. Le français est dans la page, l'anglais dans les attributs `data-en`.
- `assets/css/style.css` : styles. Les couleurs sont en haut, dans `:root`.
- `assets/js/main.js` : cubes animés, filtre des compétences, langue, démo vidéo.
- `assets/scenes/` : illustrations animées des projets, reprises du profil GitHub.
- `assets/cv/TABIBI_Mohammed_CV.pdf` : le CV téléchargeable. Remplacez ce fichier pour le mettre à jour.

## Voir le site en local

    python -m http.server 4173

Puis ouvrir http://localhost:4173

Après une modification du CSS ou du JS, augmentez le numéro `?v=` dans `index.html` pour contourner le cache.
