# Attestation mensuelle simulée des réserves MADT

> **Document simulé, sans valeur d'audit.** Produit dans le cadre du TP3 par le membre du groupe qui joue le rôle d'auditeur. Il n'émane d'aucun cabinet et ne repose sur aucun actif réel.

| Rubrique | Contenu |
|---|---|
| Émetteur (simulé) | Groupe 11, Master FinTech (projet pédagogique TP3) |
| Jeton | MADT, Dirham Stablecoin (simulation), réseau Ethereum Sepolia |
| Adresse du contrat | [À COMPLÉTER] |
| Date d'arrêté | [À COMPLÉTER] |
| Bloc de lecture | [À COMPLÉTER] |
| Offre en circulation (totalSupply) | [À COMPLÉTER, attendu : 1 150 000 MADT] |
| Réserves déclarées | [À COMPLÉTER, attendu : 1 165 500,00 MAD (simulé)] |
| Composition | Liquidités à vue 60 % ; bons du Trésor à court terme 35 % ; compte de ségrégation 5 % (voir `data/reserves.csv`) |
| Ratio de couverture | [À COMPLÉTER, attendu : 101,35 % ; valeur du contrat : 10134 points de base, arrondie vers le bas] |
| Méthode | Lecture de totalSupply et reservesAttestees sur Sepolia Etherscan ; rapprochement avec `data/reserves.csv` ; recalcul indépendant du ratio |
| Travaux non réalisés | Aucune confirmation bancaire, aucune vérification de titres, aucun contrôle d'existence d'actifs réels |
| Transactions updateReserves | [À COMPLÉTER : hash des attestations ATT-S0 à ATT-S5] |
| Rôle d'auditeur tenu par | [À COMPLÉTER : différent du membre émetteur] |
