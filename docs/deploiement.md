# Déploiement sur Sepolia

| Élément | Valeur |
|---|---|
| Réseau | Ethereum Sepolia (testnet, chainId 11155111) |
| Contrat MADT | [0x12CE9255F1973Af42a2C67CDC3C3C4259b7Ad779](https://sepolia.etherscan.io/address/0x12CE9255F1973Af42a2C67CDC3C3C4259b7Ad779) |
| Bloc de déploiement | 12266133 |
| Compilateur | solc 0.8.24, optimisation activée (200 runs), EVM paris |
| Fichier source | `contracts/MADT.sol` (OpenZeppelin Contracts 5.0.2) |
| Date | 4 décembre 2026 |

## Transactions de mise en place

| Étape | Bloc | Transaction |
|---|---|---|
| Déploiement | 12266133 | [0x1d286e9e…94db71](https://sepolia.etherscan.io/tx/0x1d286e9ea18e99ad4f1dbd6154a831c0da0c59c0c3a8ed544619c6688f94db71) |
| grantRole EMETTEUR | 12266145 | [0xe126dc8d…371fac](https://sepolia.etherscan.io/tx/0xe126dc8db7dbc7983ceb1c3d8abfc1afd7ebd751aaf2d4842f7f8c3f4b371fac) |
| grantRole AUDITEUR | 12266151 | [0x561e2a75…8883a6](https://sepolia.etherscan.io/tx/0x561e2a7501ac50cbbcf76b09c86f718058a8a5d4f10bbc398ca6d795818883a6) |

## Scénarios S0 à S5

| Étape | Bloc | Transaction |
|---|---|---|
| S0 depositReserve | 12266153 | [0x3c5937a4…64061a](https://sepolia.etherscan.io/tx/0x3c5937a472d56e8f706d609be5ce8beca6439c89bf274ddc402ea0a2d164061a) |
| S0 updateReserves | 12266155 | [0x4fc05f55…03b40e](https://sepolia.etherscan.io/tx/0x4fc05f55b79a6a8fc4d5ff33dc880b924659ed25b036f8c1c01f673ecb03b40e) |
| S0 mint | 12266158 | [0xbd1194ac…e04a6e](https://sepolia.etherscan.io/tx/0xbd1194acfdae30f05f7b83bf30e9c6caac1a9262771f0affc43cb42276e04a6e) |
| S1 depositReserve | 12266161 | [0xc48ed1a3…5d0fc0](https://sepolia.etherscan.io/tx/0xc48ed1a3f613d5f9790c13c2604b9d0971d89acfafca62cde43815dc095d0fc0) |
| S1 updateReserves | 12266163 | [0x5bc6f4ba…1493d8](https://sepolia.etherscan.io/tx/0x5bc6f4bab2c96b9e479cba39411eff9b68f739346e41b24254fd37f9e41493d8) |
| S1 mint | 12266165 | [0x9c9c3271…99eef0](https://sepolia.etherscan.io/tx/0x9c9c3271a106a1b9577bd60c49e35d1fc805fb180780f5164740ec518c99eef0) |
| S2 transfer | 12266167 | [0xeab820de…caa1c9](https://sepolia.etherscan.io/tx/0xeab820dec898a5c851eb31ebd3322162b936f49e33c17cd963b00bdbeacaa1c9) |
| S3 redeem | 12266169 | [0x0e5e6161…267e4c](https://sepolia.etherscan.io/tx/0x0e5e61619b4e3c98b897fa1ec30a9755ebaa300b413cfb4d11daa86a5f267e4c) |
| S4 updateReserves | 12266173 | [0x5af51787…29f3ff](https://sepolia.etherscan.io/tx/0x5af517870dc3d4e688c59b483834f87adcc09542d8dec7904ae00cfbc629f3ff) |
| S4 pause | 12266190 | [0xb8b7c2a6…cd121f](https://sepolia.etherscan.io/tx/0xb8b7c2a6147743add034db7bcea464f83fa4032db14844b4fe732a5760cd121f) |
| S5 depositReserve | 12266194 | [0x1684bc21…9e45bc](https://sepolia.etherscan.io/tx/0x1684bc21b5051ba26099301d8bea27fd8aab9502f150e23bd643059ab29e45bc) |
| S5 updateReserves | 12266196 | [0xa8be6f06…0ed112](https://sepolia.etherscan.io/tx/0xa8be6f060601ee8f08938398772453002db2ca50b4d9a4d0fc1680827c0ed112) |
| S5 unpause | 12266198 | [0x91ff747c…eb31de](https://sepolia.etherscan.io/tx/0x91ff747c02ad6a7c85d15fb1c09beb90fa7776ea58ea0b724ac8a9731eeb31de) |

## État final lu sur le contrat (après S5)

| Lecture | Valeur |
|---|---|
| `totalSupply` | 115000000 unités, soit 1 150 000,00 MADT |
| `reservesAttestees` | 116550000 unités, soit 1 165 500,00 MAD (simulé) |
| `coverageRatio` | 10134 points de base (101,34 %, arrondi vers le bas ; 101,35 % arrondi au plus proche) |
| `paused` | false |

## Remarques

- Tous les montants et réserves sont simulés ; les SepoliaETH utilisés pour les frais n'ont aucune valeur.
- Dans ce premier passage, les rôles Administrateur, Émetteur et Auditeur, ainsi que le compte « Alice », sont tenus par le même compte MetaMask (Amiri Oussama). La séparation prévue par le plan (auditeur = Mehdi Adraoui) peut être appliquée en attribuant `AUDITEUR_ROLE` au compte de Mehdi, puis en retirant ce rôle au compte émetteur (`revokeRole`). C'est une limite à signaler dans le rapport.
- « Bob » est une adresse de test générée pour l'occasion (0xDC43aF85c9e74B157a7741480A2570169b27DF38) : elle sert uniquement de destinataire du transfert S2.
- Le tableau de bord en lecture directe : https://amirioussamaa-arch.github.io/madt-stablecoin-dirham/dashboard/?address=0x12CE9255F1973Af42a2C67CDC3C3C4259b7Ad779&from=12266133
