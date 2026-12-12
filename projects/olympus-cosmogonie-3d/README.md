# OLYMPUS — Cosmogonie 3D · V0.1

Prototype WebGL autonome, en lecture seule. Ne modifie pas SOL, Cosmos, Hermes, le shell commun ni les branches stables.

## Preview

Ouvrir `index.html` dans un navigateur moderne, ou servir le dossier :

```powershell
cd projects/olympus-cosmogonie-3d
python -m http.server 8795 --bind 127.0.0.1
```

http://127.0.0.1:8795/

Le serveur FastAPI du monorepo détecte automatiquement `projects/olympus-cosmogonie-3d/index.html`. Depuis le monorepo lancé sur son port documenté 8123 : http://127.0.0.1:8123/preview/olympus-cosmogonie-3d/index.html

Pour Claude, AI Studio, Hermes ou un agent de code, fournir le lien de la branche et demander de prévisualiser ce fichier autonome, sans recréer un autre projet ni fusionner main.

## Dépendance

Three.js 0.158.0 (MIT), version déjà utilisée dans SOL historique. Chargée depuis `./three.min.js` si disponible, sinon depuis jsDelivr. Pas de modèle IA requis, pas de coût d'API. Pour une utilisation hors ligne complète, télécharger une fois la version épinglée dans le dossier du module :

```powershell
Invoke-WebRequest -Uri "https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.min.js" -OutFile "three.min.js"
```

Conserver la licence MIT avec toute redistribution du fichier tiers. Le module n'intègre pas de ressources d'artwork privées.

## Canon et provenance

- Source des 15 lieux et 21 habitants : [cosmos/olympus.py](https://github.com/Sathancabrol/ETAT-DE-LART-PSYCHOLOGIE/blob/feat/sathyr-optional-interjections-2026-11-12/cosmos/olympus.py), registre extrait mécaniquement du code.
- Contrat API : [app/templates/sol.html](https://github.com/Sathancabrol/ETAT-DE-LART-PSYCHOLOGIE/blob/feat/sathyr-optional-interjections-2026-11-12/app/templates/sol.html), GET /api/olympus.
- Direction artistique de référence (bibliothèque utilisateur, non republiée) : Interface pixel-art de la cité céleste OLYMPUS.png ; Entité cosmique de métal liquide.png ; Mindmap-Olympus.png.
- Vue Mont Olympe : cité flottante, architecture gréco-romaine, dômes, temples, forge, porte des Enfers, cascades ; coordonnées relatives issues du plan 2D.
- Vue cosmologique : VOID (espace sans temps), tuyauterie (infrastructure), Plombier (intervention), CRONOS (temps/flow issu du courant), Laplace, Sathyr (second envoyé), SOL (incarnation locale 3D). Les dimensions sont des niveaux de représentation, pas des plans divins. Les liens de cette vue sont schématiques, pas une hiérarchie exhaustive ; CRONOS n'est pas présenté comme autorité absolue.
- Les formes low-poly sont des placeholders artistiques, pas les modèles définitifs ni une conversion 3D des portraits historiques. Le registre de la cité n'est pas le registre cosmologique complet de 55 entités.

## Connexion réelle

Par défaut : aperçu statique hors ligne, aucune activité inventée. Le bouton Connecter effectue un GET toutes les cinq secondes sur l'URL renseignée (par défaut /api/olympus), sans credentials ni clé. Pour une API sur une autre origine, CORS doit être configuré côté serveur de manière restrictive. Ne pas exposer l'API sur Internet pour la preview.

Contrat : `{places: {...}, agents: [...], drama: {beats: [...]}, chronique: [...]}`. Utilise les événements source et les champs historiques niveau/interactions/dernier/pouvoir/devoir. Le JSON peut aussi être importé manuellement comme snapshot, explicitement marqué non direct. Les déplacements vers un lieu dérivent des beats reçus ; les agents rentrent à leur poste ensuite. Aucun ordre d'exécution ou suppression n'est envoyé. Les données réelles non reçues restent inconnues.

## Consignes pour agents développeurs

1. Préserver la branche stable et le canon source. Ne pas inventer d'activité, de rôle, d'autorité ni de preuve.
2. Ajouter la représentation des 55 entités à partir d'un inventaire vérifié avant d'étendre la hiérarchie ; ne pas créer de doublons SOL/Sol ou Hadès/Pluton.
3. Rechercher les artworks de référence et produire des modèles GLB/GLTF optimisés avec provenance et licences. Ne pas écraser les originaux.
4. Ajouter une navigation personnage à la troisième personne, les portails vers modules existants, et le suivi de missions Hermes uniquement après vérification des contrats.
5. Conserver un mode léger pour i5-10300H, GTX 1650 4 Go et 8 Go RAM (objectif 30 FPS, pas de benchmark mesuré). Inférence indépendante du rendu.
6. Tester au navigateur, puis API réelle, et documenter les preuves. V0.1 : syntaxe JS vérifiée, rendu WebGL et connexion réelle non testés sur le portable.

## Contrôles

Glisser : orbiter. Maj+glisser : déplacer. Molette : zoom. Clic sur lieu ou personnage : inspecter. Clic dans liste : focus caméra. Flèches et +/- lorsque le canvas a le focus. Boutons Mont Olympe / Cosmogonie : changer de vue. Vue générale : réinitialiser caméra.
