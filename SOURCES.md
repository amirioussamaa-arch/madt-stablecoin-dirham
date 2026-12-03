# Registre des sources

Règle du groupe : un chiffre ou un fait réglementaire cité dans le rapport doit correspondre à une ligne de ce registre. Les sources primaires (texte officiel, rapport de l'émetteur, donnée lue sur la blockchain) priment sur les sources secondaires (presse, synthèses).

Colonnes à compléter pour chaque ligne : URL exacte, date de consultation, membre qui a vérifié la source.

## Cadre marocain

| Source | Type | URL | Consultée le | Vérifiée par |
|---|---|---|---|---|
| Office des Changes, communiqué sur les monnaies virtuelles (20 novembre 2017) | Primaire | oc.gov.ma [À COMPLÉTER] | | |
| Bank Al-Maghrib, AMMC, ministère des Finances : mise en garde sur les monnaies virtuelles | Primaire | bkam.ma [À COMPLÉTER] | | |
| Avant-projet de loi n° 42.25 relatif aux crypto-actifs (texte en consultation, non adopté) | Primaire (projet) | sgg.gov.ma [À COMPLÉTER] | | |
| Bank Al-Maghrib, document de travail sur la MDBC (octobre 2026) | Primaire | bkam.ma [À COMPLÉTER : PDF officiel] | | |
| Bank Al-Maghrib, statistiques monétaires (avril et juin 2026) | Primaire (donnée) | bkam.ma [À COMPLÉTER] | | |

## Cadres étrangers et émetteurs de référence

| Source | Type | URL | Consultée le | Vérifiée par |
|---|---|---|---|---|
| Règlement (UE) 2023/1114 (MiCA) | Primaire | https://eur-lex.europa.eu/eli/reg/2023/1114/oj | | |
| GENIUS Act, Public Law 119-27 (S. 1582) | Primaire | https://www.govinfo.gov/app/details/PLAW-119publ27 | | |
| Circle, page Transparency (USDC, EURC) | Primaire (émetteur) | https://www.circle.com/transparency | | |
| Tether, page Transparency | Primaire (émetteur) | https://tether.to/en/transparency/ | | |
| Chainlink, documentation Proof of Reserve | Primaire (technique) | https://chain.link/proof-of-reserve | | |

## Sources techniques et données de marché

| Source | Type | URL | Consultée le | Vérifiée par |
|---|---|---|---|---|
| EIP-20 (standard ERC-20) | Primaire (technique) | https://eips.ethereum.org/EIPS/eip-20 | | |
| OpenZeppelin Contracts 5.x, ERC-20 | Primaire (technique) | https://docs.openzeppelin.com/contracts/5.x/erc20 | | |
| Sepolia Etherscan, contrat MADT | Primaire (donnée) | [À COMPLÉTER : lien du contrat] | | |
| DefiLlama, page Stablecoins (capitalisations, relevé daté) | Primaire (donnée agrégée) | https://defillama.com/stablecoins | | |
| CoinGecko, catégorie Stablecoins (contre-vérification) | Secondaire | https://www.coingecko.com/en/categories/stablecoins | | |

## Sources académiques et institutionnelles

| Source | Type | URL | Consultée le | Vérifiée par |
|---|---|---|---|---|
| BRI, Rapport économique annuel 2025, chapitre III | Primaire (institutionnel) | https://www.bis.org/publ/arpdf/ar2025e3.htm | | |
| FMI, « Understanding Stablecoins » (décembre 2025) | Primaire (institutionnel) | imf.org [À COMPLÉTER : lien direct] | | |

## Données simulées par le groupe

| Fichier | Contenu |
|---|---|
| `data/scenarios.csv` | Scénarios S0 à S5 et hash des transactions Sepolia |
| `data/reserves.csv` | Composition simulée des réserves |
| `docs/attestation-simulee.md` | Attestation mensuelle simulée (sans valeur d'audit) |
