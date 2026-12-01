# ProtoCog — Convergence monorepo-first (2026-12-01)

## Règle de travail

Le monorepo est le socle de référence. Les dépôts autonomes et les branches servent de sources de mises à jour ciblées, non de nouvelles applications à reconstruire. Préserver les données et le code existant; travailler en branches, ne pas écraser les arbres ni actualiser MANIFEST.json avant import réellement vérifié. Aucun dossier bénéficiaire réel dans Git (dépôt public).

## Baseline inspectée

- Monorepo main : a18938d4f309c3de753c3cbe587ad06a111ecbea.
- MANIFEST.json daté du 7 septembre; import ProtoCog référencé à 05058b39df78fae082a56f0b6d7beab054b5590e. Ce manifeste est une provenance historique, pas la preuve du contenu actuel.
- Comparaison ciblée des blobs (non exhaustive):
  - ProtoCog package.json identique dans les deux dépôts : 134f49548723ec825f2f09d8ecebbe1b09547dd7.
  - src/types.ts : monorepo 1b1fe97404af0e03ff3e7b61eb68fd56b5a4d93f vs autonome e4ea972b46788d08c8993793b9ba5129539da79a.
  - src/App.tsx : monorepo b22e73b2302f90d10a92563c27a95bea843314f4 vs autonome 1e610f34c25cf3b29066c55ae2ac8828d83c9c40.
  - HCSM validator/README.md identique : 6b0e16bc481e24357a378c548c360f636b6e59fc. Cela ne démontre pas l'identité de tous les fichiers.
- Monorepo README et app/main.py : preview statique; aucune exécution du serveur Express ProtoCog dans l'iframe. Il faut relier les services, pas créer un deuxième portail.
- ProtoCog intégré : profil, expériences, graphe, temporalité, ROME, évaluations, atlas, ExperimentStudio, experimentCatalog et LabDemos.
- ProtoCog autonome : imports et types supplémentaires pour projets professionnels, CV ciblé, biais cognitifs, navigation et comptes locaux. Les comptes localStorage ne constituent pas une preuve d'authentification sécurisée.
- HCSM intégré : contrat V1 forme et V5 admissibilité, pas estimateur numérique. Attention : le CLI --admit est un mode de rapport; code retour 0 ne veut pas dire inférence admise. Ne jamais le brancher comme un booléen naïf.
- Research Engine intégré : graphe de preuves, contradictions, checkpoints et récupération documentaire.
- PR monorepo #7 : audit des incertitudes/branches; réutiliser après revue plutôt que dupliquer l'inventaire général. #5 : continuité et KPI.

## Backlog d'intégration prioritaire

| ID | Travail | Statut | Critère d'acceptation |
|---|---|---|---|
| C01 | Inventaire arbres Git, branches et versions locales; comparaison fichier par fichier | Partiel | Chaque delta classé conserver / porter / adapter / rejeter, source et SHA consignés |
| C02 | Porter les vues projets et CV et navigation utiles de ProtoCog autonome | À faire | Migration sans perte de profil, build, tests des vues et des parcours |
| C03 | Exécuter ProtoCog backend local et raccord au portail | À faire | Tests API/preview, pas d'exposition publique de données ou de clés, configuration locale explicite |
| C04 | Séparer confirmation utilisateur, preuve et estimation dans les modèles | À faire | Une confirmation de récit ne devient jamais validation psychométrique; inconnues conservées |
| C05 | Adapter les observations et hypothèses au contrat HCSM existant | À faire | Pseudonymisation; V1 et V5 séparés; refus explicite; tests sur fixtures synthétiques; aucun calcul inventé |
| C06 | Enrichir ExperimentStudio et LabDemos | Premier patch | Export versionné par essai et statistiques descriptives; contrôle du protocole et timing ensuite |
| C07 | Relier atlas métiers / tâches / processus / protocoles | À faire | Fiche métier pilote, liens sourcés et hypothèses réfutables; pas d'équivalence test-métier |
| C08 | Relier résultats et dossier individuel, suivi longitudinal | À faire | Observations contextualisées, unités, provenance, historique; aucun score global non validé |
| C09 | Matching explicable / formation / praticien | À faire | Préférences séparées des aptitudes, critères éliminatoires, sécurité et validation humaine |
| C10 | Audit scientifique, licences et sécurité | Permanent | Statuts distincts logiciel, psychométrie et usages; tests et revue avant fusion |

## Premier patch : Stroop existant

Le composant LabDemos.tsx conserve le catalogue, les autres démos et l'interface actuelle.
- Démarrage explicite; nouvelle session avec confirmation de perte des essais.
- Enregistrement des stimuli, condition, réponse attendue et donnée, réussite, index et temps en ms.
- Export JSON local versionné, sans nom, compte ni identifiant civil, avec avertissements et statistiques descriptives.
- Une condition absente n'affiche plus un effet d'interférence fictif de zéro.
- Le résultat est une démonstration pédagogique, pas une mesure d'aptitude. Timing navigateur non calibré, nombre d'essais libre, randomisation non équilibrée. Pas d'envoi réseau. Les essais restent en mémoire dans la vue et peuvent être perdus à la navigation/recharge : exporter avant de quitter.

## Recette à exécuter (non réalisée dans ce passage)

Depuis projects/proto-cognitorium :
```sh
npm ci
npm run lint
npm run build
npm run dev
```

1. Ouvrir ExperimentStudio, Stroop. Avant démarrage, réponses et export désactivés.
2. Démarrer, répondre à plusieurs essais, avec réponses correctes et incorrectes.
3. Vérifier JSON local : protocolId, version, statut non validé, dates, limites, essais numérotés et données brutes cohérentes.
4. Si une des deux conditions correctes manque, interférence null; lorsque les deux existent, différence des médianes.
5. Nouvelle session : annuler conserve les essais; confirmer remet à zéro. Vérifier les autres démos.
6. Refaire le build statique prévu par le monorepo si la preview doit refléter le patch; ne pas confondre dist ancienne et source nouvelle.

## Limites du passage

Pas de clone local (résolution réseau indisponible dans le conteneur), pas d'accès aux PC, pas de test build/browser, pas d'audit complet des branches, pas de changement dans main. Cette branche constitue un premier incrément et un registre d'intégration; aucune validation scientifique ni fusion automatique.
