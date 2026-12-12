# Attestation mensuelle simulée des réserves MADT

> **Document simulé, sans valeur d'audit.** Produit dans le cadre du TP3 par le membre du groupe qui joue le rôle d'auditeur. Il n'émane d'aucun cabinet et ne repose sur aucun actif réel.

| Rubrique | Contenu |
|---|---|
| Émetteur (simulé) | Groupe 11, Master FinTech (projet pédagogique TP3) |
| Jeton | MADT, Dirham Stablecoin (simulation), réseau Ethereum Sepolia |
| Adresse du contrat | [0x12CE9255F1973Af42a2C67CDC3C3C4259b7Ad779](https://sepolia.etherscan.io/address/0x12CE9255F1973Af42a2C67CDC3C3C4259b7Ad779) |
| Date d'arrêté | 4 décembre 2026 (attestation ATT-S5) |
| Bloc de lecture | 12266198 (dernière transaction du scénario S5) |
| Offre en circulation (totalSupply) | 115000000 unités, soit 1 150 000,00 MADT |
| Réserves attestées (reservesAttestees) | 116550000 unités, soit 1 165 500,00 MAD (simulé) |
| Composition | Liquidités à vue 60 % ; bons du Trésor à court terme 35 % ; compte de ségrégation 5 % (voir `data/reserves.csv`) |
| Ratio de couverture | 101,35 % (recalcul indépendant : 1 165 500 / 1 150 000) ; valeur du contrat : 10134 points de base, arrondie vers le bas |
| Méthode | Lecture de totalSupply et reservesAttestees sur Sepolia Etherscan ; rapprochement avec `data/reserves.csv` ; recalcul indépendant du ratio |
| Travaux non réalisés | Aucune confirmation bancaire, aucune vérification de titres, aucun contrôle d'existence d'actifs réels |
| Transactions updateReserves | ATT-S0 : [0x4fc05f55…cb03b40e](https://sepolia.etherscan.io/tx/0x4fc05f55b79a6a8fc4d5ff33dc880b924659ed25b036f8c1c01f673ecb03b40e) ; ATT-S1 : [0x5bc6f4ba…e41493d8](https://sepolia.etherscan.io/tx/0x5bc6f4bab2c96b9e479cba39411eff9b68f739346e41b24254fd37f9e41493d8) ; ATT-S4 : [0x5af51787…c629f3ff](https://sepolia.etherscan.io/tx/0x5af517870dc3d4e688c59b483834f87adcc09542d8dec7904ae00cfbc629f3ff) ; ATT-S5 : [0xa8be6f06…7c0ed112](https://sepolia.etherscan.io/tx/0xa8be6f060601ee8f08938398772453002db2ca50b4d9a4d0fc1680827c0ed112) |
| Relecture de l'attestation | Mehdi Adraoui. Les transactions updateReserves ont été signées depuis le compte de l'émetteur lors du premier déploiement : la séparation des comptes reste à appliquer (voir docs/rapport.md, section 7) |

## Conclusion de la relecture

À la date d'arrêté, la réserve attestée (1 165 500,00 MAD simulés) couvre l'offre en circulation (1 150 000,00 MADT) avec un excédent de 15 500,00 MAD, soit un ratio de 101,35 %. La composition déclarée (60 % liquidités, 35 % bons du Trésor, 5 % ségrégation) est cohérente avec `data/reserves.csv`. L'épisode de sous-couverture du scénario S4 (97,00 %) a bien été signalé publiquement par l'événement CoverageAlert, puis corrigé en S5.
