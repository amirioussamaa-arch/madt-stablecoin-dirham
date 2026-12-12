# Rapport du groupe 11 : MADT, stablecoin en dirham simulé

**Stablecoin en dirham et transparence des réserves : conception, simulation sur Ethereum et tableau de bord de suivi**
Groupe 11 : Amiri Oussama, Mehdi Adraoui. TP3 Blockchain, Master FinTech, FSJES Marrakech (Pr. A. Elbasri).

## 1. Question de recherche et hypothèses

**Question centrale.** Comment concevoir un jeton adossé au dirham dont l'adossement soit démontrable, et non seulement affirmé ?

**Hypothèses testées par le prototype**

| N° | Hypothèse | Résultat |
|---|---|---|
| H1 | Un contrat peut refuser automatiquement toute émission non couverte par une réserve attestée | Vérifiée (tests T1, T3, T10 ; scénario S4) |
| H2 | Séparer l'émetteur (qui déclare) de l'auditeur (qui atteste) empêche l'émetteur de créer sa propre couverture | Vérifiée dans le code (test T10) ; séparation des comptes à compléter sur Sepolia |
| H3 | Une sous-couverture peut être rendue publique immédiatement, sans dépendre de la bonne volonté de l'émetteur | Vérifiée (événement CoverageAlert du scénario S4) |
| H4 | Le droit au remboursement peut être protégé même pendant un incident | Vérifiée (test T8 : `redeem` reste possible pendant la pause) |

## 2. Cadre marocain

### 2.1 Une interdiction de fait depuis 2017

Le 20 novembre 2017, l'Office des Changes a publié un communiqué rappelant que les transactions effectuées via les monnaies virtuelles constituent une infraction à la réglementation des changes, passible de sanctions et d'amendes. Le lendemain, le ministère de l'Économie et des Finances, Bank Al-Maghrib et l'AMMC ont publié une mise en garde conjointe sur les risques de ces instruments (absence de protection du consommateur, volatilité, non-respect des réglementations en vigueur).

Conséquence pour le projet : le MADT est **strictement pédagogique**. Il est déployé sur un réseau de test, ne collecte aucun dirham et n'est échangeable contre rien.

### 2.2 L'avant-projet de loi n° 42.25 sur les crypto-actifs

Le ministère de l'Économie et des Finances a rendu public, le 31 octobre 2025, un avant-projet de loi n° 42.25 relatif aux crypto-actifs, préparé en coordination avec Bank Al-Maghrib et l'AMMC et soumis aux commentaires du public. Les points utiles pour notre projet :

- le texte encadre notamment les **jetons adossés à des actifs**, c'est-à-dire les stablecoins conçus pour garder une valeur stable ;
- il répartit la supervision entre deux autorités : l'**AMMC** pour l'émission, l'offre au public et la négociation de crypto-actifs, et **Bank Al-Maghrib** pour l'agrément et la supervision des émetteurs de stablecoins ;
- les crypto-actifs n'y deviennent pas une monnaie légale ;
- les prestataires devraient vérifier l'identité des clients, conserver les enregistrements et signaler les opérations suspectes.

Le texte **n'est pas adopté** à la date de ce rapport : la note de présentation du projet de loi de finances 2027 inscrit son adoption parmi les priorités de l'année. Toutes les références à la loi 42.25 sont donc formulées au conditionnel.

### 2.3 Stablecoin privé et e-Dirham

Le MADT ne simule pas une monnaie numérique de banque centrale (MDBC, ou « e-Dirham »), qui serait émise par Bank Al-Maghrib elle-même. Il simule un **émetteur privé agréé et supervisé**, ce qui correspond au cas des jetons adossés visés par l'avant-projet de loi 42.25.

## 3. Comparaison internationale

| Critère | Union européenne : MiCA | États-Unis : GENIUS Act | Maroc : avant-projet 42.25 | Ce que fait le MADT |
|---|---|---|---|---|
| Texte | Règlement (UE) 2023/1114 | Public Law 119-27, signée le 18 juillet 2025 | Avant-projet, non adopté | Prototype pédagogique |
| Qui peut émettre | Émetteur agréé | Émetteur agréé | Émetteur agréé par Bank Al-Maghrib (projet) | Rôle ÉMETTEUR attribué par l'administrateur |
| Réserve | Réserve d'actifs séparée et liquide | Réserve couvrant au moins 1 pour 1 la circulation, en actifs sûrs et liquides | À préciser par les textes d'application | Émission bloquée si réserve attestée inférieure à l'offre |
| Transparence | Publication et audit de la réserve | Publication mensuelle de la composition de la réserve | À préciser | Attestation publique sur la blockchain, tableau de bord en direct |
| Remboursement | Au pair, à tout moment | Au pair | À préciser | `redeem` au pair, ouvert même en pause |

Calendrier de MiCA : les dispositions sur les jetons se référant à un ou des actifs et sur les jetons de monnaie électronique (titres III et IV) s'appliquent depuis le 30 juin 2024 ; le reste du règlement depuis le 30 décembre 2024, avec une période transitoire pour les prestataires existants jusqu'au 1er juillet 2026 au plus tard.

## 4. Pourquoi la transparence des réserves est le cœur du sujet

Selon le FMI (« Understanding Stablecoins », décembre 2025), le marché des stablecoins dépasse 300 milliards de dollars, très majoritairement en dollars américains, et leurs réserves sont de plus en plus investies en dette souveraine. La Banque des règlements internationaux (rapport annuel 2025, chapitre III) estime de son côté que les stablecoins répondent mal aux exigences d'une monnaie : unicité (un jeton doit toujours valoir exactement sa référence), élasticité et intégrité.

Notre prototype répond directement au premier point : un MADT ne peut valoir 1 dirham que si la réserve le couvre réellement, et le contrat rend cette condition vérifiable par tous.

## 5. Conception du MADT

Les règles du contrat (`contracts/MADT.sol`) :

- **Rôles séparés** : ÉMETTEUR (déclare les dépôts, émet et détruit), AUDITEUR (seul à fixer la réserve attestée), ADMINISTRATEUR (pause et attribution des rôles).
- **Aucune émission non couverte** : un `mint` échoue si la réserve attestée est inférieure à l'offre après émission.
- **Dépôt déclaré ≠ réserve attestée** : un dépôt ne compte qu'après attestation par l'auditeur.
- **Remboursement protégé** : `redeem` détruit les jetons, diminue la réserve attestée, et reste possible pendant la pause.
- **Alerte publique** : si une attestation passe sous l'offre, le contrat émet `CoverageAlert`.

## 6. Résultats de la simulation sur Sepolia

| Scénario | Réserve attestée (MAD, simulé) | Offre (MADT) | Ratio | Zone |
|---|---|---|---|---|
| S0 Initialisation | 1 000 000 | 1 000 000 | 100,00 % | Verte |
| S1 Émission | 1 250 000 | 1 250 000 | 100,00 % | Verte |
| S2 Transfert | 1 250 000 | 1 250 000 | 100,00 % | Verte |
| S3 Remboursement | 1 150 000 | 1 150 000 | 100,00 % | Verte |
| S4 Choc sur les réserves (−3 %) | 1 115 500 | 1 150 000 | 97,00 % | Rouge |
| S5 Réapprovisionnement | 1 165 500 | 1 150 000 | 101,35 % | Verte |

Les 16 transactions (déploiement, rôles, scénarios) sont réussies ; leurs liens figurent dans `docs/deploiement.md`. Le code source est vérifié sur Etherscan (« Exact Match »).

## 7. Limites et discussion

- **Réserves simulées** : le prototype démontre un mécanisme de contrôle, pas l'existence d'actifs.
- **Attestation interne** : l'auditeur est un membre du groupe ; dans la réalité, ce rôle reviendrait à un tiers indépendant sous la supervision de Bank Al-Maghrib.
- **Séparation des comptes** : lors du premier déploiement, un même compte a tenu les rôles d'émetteur et d'auditeur. La correction consiste à attribuer `AUDITEUR_ROLE` au portefeuille de Mehdi Adraoui et à retirer ce rôle au compte émetteur.
- **Oracle** : la réserve est saisie par l'auditeur. Un dispositif de « Proof of Reserve » automatisé, comme celui proposé par Chainlink, réduirait la dépendance à une saisie manuelle.
- **Cadre en mouvement** : l'avant-projet 42.25 peut évoluer avant son adoption.

## 8. Conclusion

Le MADT montre qu'un stablecoin peut inscrire la confiance dans son code : pas d'émission sans réserve attestée, publicité immédiate de toute sous-couverture, et droit au remboursement protégé. Ce sont précisément les exigences que les régulateurs placent au centre de l'encadrement des stablecoins. Pour le Maroc, le prototype illustre ce que Bank Al-Maghrib pourrait exiger d'un futur émetteur de stablecoin en dirham : une réserve séparée, attestée régulièrement et vérifiable en continu.

*Sources : voir [SOURCES.md](../SOURCES.md).*
