# Lorondo Services — Carte de vœux Noël 2026 / Nouvel An 2027

Site statique en HTML, CSS et JavaScript, sans dépendance serveur. La carte propose les textes en français, anglais et roumain, un compte à rebours jusqu'à la fin de l'année selon le fuseau horaire du visiteur, ainsi qu'un bouton de partage.

## Prévisualisation

Ouvrez `index.html` dans un navigateur ou servez le dossier avec un serveur HTTP local.

## Déploiement

Copiez `index.html`, `styles.css`, `script.js` et `logo_LS.jpg` dans le dossier public de votre hébergement. Pour conserver un site existant, placez-les dans un sous-dossier, par exemple `voeux-2027`, plutôt que de remplacer sa page d'accueil. Utilisez HTTPS pour le partage et le presse-papiers.

## Personnalisation

Les textes traduits sont dans l'objet `translations` de `script.js` ; le nom et le slogan figurent aussi dans `index.html`.

Les vœux de nouvelle année s'affichent automatiquement à partir du 31 décembre 2026 à 00 h 00, heure de Bucarest (30 décembre à 22 h 00 UTC), pour les trois langues. La date dépend de l'horloge de l'appareil du visiteur ; JavaScript doit être activé.