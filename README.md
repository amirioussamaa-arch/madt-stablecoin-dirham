# MADT : stablecoin en dirham et transparence des réserves

**Conception, simulation sur Ethereum et tableau de bord de suivi**
Projet collectif du TP3 Blockchain, Master FinTech (Pr. Elbasri), Groupe 11.

> **Simulation pédagogique, testnet Sepolia uniquement, aucune valeur réelle.** Le MADT n'est ni une monnaie, ni un produit financier, ni échangeable contre des dirhams. Aucun dirham réel n'est collecté, détenu ou promis.

| | |
|---|---|
| Tableau de bord en ligne | https://amirioussamaa-arch.github.io/madt-stablecoin-dirham/dashboard/ (mode démo tant que le contrat n'est pas déployé) |
| Contrat sur Sepolia | [À COMPLÉTER : adresse et lien sepolia.etherscan.io] |
| Bloc de déploiement | [À COMPLÉTER] |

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

[À COMPLÉTER après exécution : liens Etherscan des transactions clés et captures du dossier `assets/`.]

## Tests

Tests T1 à T10 exécutés dans Remix (captures dans `assets/`) et, en bonus, de façon automatisée :

```bash
npm install
npm test
```

[À COMPLÉTER : coller ici la sortie de `npm test`.]

## Sources

Le registre complet des sources se trouve dans [SOURCES.md](SOURCES.md). Toutes les données du projet (dépôts, réserves, attestations) sont **simulées**.

## Outils utilisés

Solidity, OpenZeppelin Contracts, Remix IDE, MetaMask, réseau de test Ethereum Sepolia, Sepolia Etherscan, GitHub et GitHub Desktop, ethers.js (tableau de bord).
Assistant d'IA (Claude, Anthropic) : aide à la structuration du plan, à la rédaction du code et à la relecture. Le code a été exécuté, testé et compris par les membres du groupe.

## Limites

- Les réserves sont simulées : le projet démontre un mécanisme de contrôle, pas l'existence d'actifs réels.
- L'attestation est produite au sein du groupe : elle n'a ni l'indépendance ni la valeur d'un rapport de cabinet.
- Le cadre marocain évolue : l'avant-projet de loi 42.25 n'est pas adopté à la date de rédaction.
