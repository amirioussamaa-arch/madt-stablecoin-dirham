# Tests du contrat MADT (T1 à T10)

Les tests vérifient chaque règle du contrat avant son déploiement. Ils sont exécutés automatiquement par `npm test` (compilation avec solc 0.8.24, puis déploiement sur une blockchain Ethereum locale avec ganache), et peuvent être rejoués à la main dans Remix en suivant `docs/GUIDE.md` (phase 3.4).

## Résultats

| Test | Ce qui est vérifié | Résultat attendu | Résultat obtenu |
|---|---|---|---|
| T1 | Émission sans aucune réserve attestée | Échec (CouvertureInsuffisante) | ✅ Conforme |
| T2 | Dépôt attesté de 1 000 000 puis émission de 1 000 000 | Succès, ratio 100,00 % | ✅ Conforme |
| T3 | Émission d'une unité au-delà de la réserve | Échec | ✅ Conforme |
| T4 | Transfert de 75 000 MADT | Soldes mis à jour, offre inchangée | ✅ Conforme |
| T5 | Remboursement de 100 000 MADT | Offre et réserve baissent du même montant, ratio inchangé | ✅ Conforme |
| T6 | Attestation inférieure à l'offre | Événement CoverageAlert (97,00 %) puis émission bloquée | ✅ Conforme |
| T7 | Émission ou attestation par un compte sans rôle | Échec (accès refusé) | ✅ Conforme |
| T8 | Pause : transfert, émission, remboursement, puis reprise | Transfert et émission refusés, remboursement accepté, reprise normale | ✅ Conforme |
| T9 | Ratio de couverture sans aucun jeton en circulation | Pas de division par zéro | ✅ Conforme |
| T10 | Dépôt déclaré sans attestation, puis émission | Échec : le dépôt ne compte qu'après attestation | ✅ Conforme |

**Bilan : 15 vérifications sur 15 réussies** (certains tests contiennent plusieurs vérifications).

## Sortie de `npm test`

```
=== Tests ===
  OK   T1 mint sans dépôt de réserve -> échec
  OK   T10 dépôt déclaré sans attestation puis mint -> échec
  OK   T2 dépôt attesté 1 000 000 puis mint 1 000 000 -> ratio 100,00 %
  OK   T3 mint de 1 unité au-delà de la réserve -> échec
  OK   T4 transfert 75 000 : soldes mis à jour, offre inchangée
  OK   T5 redeem 100 000 : offre et réserve baissent du même montant, ratio inchangé
  OK   T6 réserve < offre : événement CoverageAlert (ratio 97.00 %)
  OK   T6 mint suivant bloqué
  OK   T8 transfert pendant la pause -> échec
  OK   T8 mint pendant la pause -> échec
  OK   T8 redeem pendant la pause -> succès
  OK   T7 mint par un compte sans rôle ÉMETTEUR -> échec
  OK   T7 updateReserves par un compte sans rôle AUDITEUR -> échec
  OK   T8 reprise après unpause : transfert possible
  OK   T9 coverageRatio avec offre nulle : pas de division par zéro

Résultat : 15 OK, 0 échec(s)
```

## Relancer les tests

Il faut Node.js 18 ou plus récent :

```bash
npm install
npm test
```

## Confirmation sur le réseau réel

Les mêmes comportements ont été observés sur Sepolia lors des scénarios S0 à S5 : l'alerte de couverture du scénario S4 est visible dans les événements de la transaction [0x5af51787…c629f3ff](https://sepolia.etherscan.io/tx/0x5af517870dc3d4e688c59b483834f87adcc09542d8dec7904ae00cfbc629f3ff#eventlog).
