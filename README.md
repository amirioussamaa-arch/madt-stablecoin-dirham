# MADT : stablecoin en dirham et transparence des réserves

**Conception, simulation sur Ethereum et tableau de bord de suivi**
Projet collectif du TP3 Blockchain, Master FinTech (Pr. Elbasri), Groupe 11.

> **Simulation pédagogique, testnet Sepolia uniquement, aucune valeur réelle.** Le MADT n'est ni une monnaie, ni un produit financier, ni échangeable contre des dirhams. Aucun dirham réel n'est collecté, détenu ou promis.

| | |
|---|---|
| Tableau de bord en ligne | [Lecture directe du contrat](https://amirioussamaa-arch.github.io/madt-stablecoin-dirham/dashboard/?address=0x12CE9255F1973Af42a2C67CDC3C3C4259b7Ad779&from=12266133) · [mode démo (scénarios simulés)](https://amirioussamaa-arch.github.io/madt-stablecoin-dirham/dashboard/?demo) |
| Contrat sur Sepolia | [0x12CE9255F1973Af42a2C67CDC3C3C4259b7Ad779](https://sepolia.etherscan.io/address/0x12CE9255F1973Af42a2C67CDC3C3C4259b7Ad779) |
| Bloc de déploiement | 12266133 (détails et liens de toutes les transactions : [docs/deploiement.md](docs/deploiement.md)) |

## Membres

| Nom | Compte GitHub | Rôle dans la simulation |
|---|---|---|
| Amiri Oussama | [@amirioussamaa-arch](https://github.com/amirioussamaa-arch) | Administrateur, Émetteur |
| Mehdi Adraoui | [@madraoui3169-jpg](https://github.com/madraoui3169-jpg) | Auditeur |

## Sujet et question traitée

Comment concevoir un jeton adossé au dirham dont l'adossement soit **démontrable**, et pas seulement affirmé, grâce à une réserve documentée, une attestation simulée avec relecture croisée et une vérification lisible sur la blockchain ?

## Résultat attendu

- Un contrat ERC-20 (`MADT`, 2 décimales) qui refuse toute émission non couverte par la réserve attestée.
- Une simulation chiffrée en six scénarios (émission, transfert, remboursement, choc sur les réserves, réapprovisionnement), exécutée sur Sepolia.
- Un tableau de bord qui rapproche en continu l'offre en circulation et la réserve attestée, avec des seuils d'alerte.

## Règles du contrat

- Seul l'**Auditeur** fixe la réserve attestée (`updateReserves`). Un dépôt déclaré par l'Émetteur (`depositReserve`) ne compte qu'après attestation.
- Un `mint` n'est accepté que si réserve attestée ≥ offre après émission.
- Un remboursement (`redeem`) détruit les jetons et diminue immédiatement la réserve attestée.
- La pause (Administrateur) bloque les transferts et le mint, jamais le remboursement.
- Si la réserve attestée passe sous l'offre, le contrat émet l'événement `CoverageAlert`.

## Démarche

1. Cadre réglementaire (Maroc, MiCA, GENIUS Act) : voir `docs/rapport.md`.
2. Contrat `contracts/MADT.sol` (Solidity, OpenZeppelin), testé dans Remix puis déployé sur Sepolia.
3. Scénarios S0 à S5 : `data/scenarios.csv` (avec les hash des transactions).
4. Tableau de bord : `dashboard/index.html`.
5. Guide complet de réalisation : `docs/GUIDE.md`.

## Résultats

| Scénario | Réserves attestées (MAD, simulé) | Offre (MADT) | Ratio | État |
|---|---|---|---|---|
| S0 Initialisation | 1 000 000,00 | 1 000 000 | 100,00 % | Vert |
| S1 Émission | 1 250 000,00 | 1 250 000 | 100,00 % | Vert |
| S2 Transfert | 1 250 000,00 | 1 250 000 | 100,00 % | Vert |
| S3 Remboursement | 1 150 000,00 | 1 150 000 | 100,00 % | Vert |
| S4 Choc sur les réserves (−3 %) | 1 115 500,00 | 1 150 000 | 97,00 % | Rouge : mint impossible, alerte, pause |
| S5 Réapprovisionnement | 1 165 500,00 | 1 150 000 | 101,35 % | Vert |

Les 13 transactions des scénarios ont été exécutées sur Sepolia le 4 décembre 2026 : hash et blocs dans `data/scenarios.csv`, liens Etherscan dans [docs/deploiement.md](docs/deploiement.md). Exemples : [émission S0](https://sepolia.etherscan.io/tx/0xbd1194acfdae30f05f7b83bf30e9c6caac1a9262771f0affc43cb42276e04a6e), [remboursement S3](https://sepolia.etherscan.io/tx/0x0e5e61619b4e3c98b897fa1ec30a9755ebaa300b413cfb4d11daa86a5f267e4c), [alerte de couverture S4](https://sepolia.etherscan.io/tx/0x5af517870dc3d4e688c59b483834f87adcc09542d8dec7904ae00cfbc629f3ff#eventlog).

État final lu sur le contrat : offre 1 150 000 MADT, réserve attestée 1 165 500 MAD (simulé), `coverageRatio` = 10134 points de base. Le contrat arrondit vers le bas (101,34 %), le tableau ci-dessus arrondit au plus proche (101,35 %).

## Tests

Tests T1 à T10 exécutés dans Remix (captures dans `assets/`) et, en bonus, de façon automatisée :

```bash
npm install
npm test
```

Résultat : **15 vérifications sur 15 réussies** (tests T1 à T10, puis scénarios S0 à S5 rejoués sur une blockchain locale). Le détail de chaque test et la sortie complète figurent dans `docs/tests.md`.

## Répartition du travail

| Membre | Issues | Contributions |
|---|---|---|
| Amiri Oussama | #3, #5, #6, #9 | Organisation du dépôt et des Issues ; contrat `MADT.sol` et tests automatisés ; déploiement et vérification sur Sepolia ; exécution des scénarios S0 à S5 ; README et registre des transactions (`docs/deploiement.md`) |
| Mehdi Adraoui | #1, #2, #4, #7, #8 | Cadre réglementaire et comparaison internationale (`docs/rapport.md`) ; registre des sources (`SOURCES.md`) ; documentation des tests (`docs/tests.md`) ; branchement du tableau de bord sur le contrat ; attestation simulée des réserves |

Chaque contribution passe par une branche et une Pull Request relue par l'autre membre avant son intégration dans `main`.

## Sources

Le registre complet des sources se trouve dans [SOURCES.md](SOURCES.md). Toutes les données du projet (dépôts, réserves, attestations) sont **simulées**.

## Outils utilisés

Solidity, OpenZeppelin Contracts, Remix IDE, MetaMask, réseau de test Ethereum Sepolia, Sepolia Etherscan, GitHub et GitHub Desktop, ethers.js (tableau de bord).
Un assistant d'intelligence artificielle a été utilisé comme aide à la structuration du plan, à la rédaction du code et à la relecture. Le code a été exécuté, testé et compris par les membres du groupe.

## Limites

- Les réserves sont simulées : le projet démontre un mécanisme de contrôle, pas l'existence d'actifs réels.
- L'attestation est produite au sein du groupe : elle n'a ni l'indépendance ni la valeur d'un rapport de cabinet.
- Le cadre marocain évolue : l'avant-projet de loi 42.25 n'est pas adopté à la date de rédaction.
