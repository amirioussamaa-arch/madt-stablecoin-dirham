# Guide pas à pas : réaliser le projet MADT

**Stablecoin en dirham et transparence des réserves : conception, simulation sur Ethereum et tableau de bord de suivi**
Groupe 11 : Amiri Oussama, Mehdi Adraoui. TP3 Blockchain, Master FinTech (Pr. Elbasri).

Ce guide suit l'ordre réel du travail. Chaque étape dit **qui** la fait, **où**, et **ce qu'il faut vérifier** avant de passer à la suivante. Les fichiers du kit (contrat, tableau de bord, données, tests) sont déjà prêts : il reste à les publier, les déployer et produire les preuves.

> Rappel de sécurité, valable pour tout le projet : on n'utilise que des ethers de test (Sepolia), sans valeur. On ne publie **jamais** une phrase de récupération, une clé privée, un mot de passe ou un numéro Apogée dans le dépôt, une Issue ou une capture d'écran.

---

## Vue d'ensemble

| Phase | Contenu | Qui | Durée indicative |
|---|---|---|---|
| 0 | Préparation : date limite, comptes, répartition | Les deux | 30 min |
| 1 | Dépôt GitHub, invitation, Issues | Oussama crée, Mehdi accepte | 45 min |
| 2 | MetaMask, réseau Sepolia, ethers de test | Les deux | 30 min |
| 3 | Contrat dans Remix et tests T1 à T10 en local | Oussama (contrat), Mehdi (tests) | 2 h |
| 4 | Déploiement sur Sepolia, rôles, vérification Etherscan | Oussama | 1 h |
| 5 | Scénarios S0 à S5 sur Sepolia | Oussama (émetteur), Mehdi (auditeur) | 1 h |
| 6 | Tableau de bord branché sur le contrat | Mehdi | 1 h |
| 7 | Bonus : tests automatisés, attestation simulée | Selon le temps | 1 à 2 h |
| 8 | README, SOURCES, vérification finale, e-mails | Les deux | 1 h |

Les unités : le jeton a **2 décimales**. Dans Remix, tous les montants s'écrivent en **centimes** :

| Montant voulu | À saisir dans Remix |
|---|---|
| 1 MADT | `100` |
| 75 000 MADT | `7500000` |
| 100 000 MADT | `10000000` |
| 250 000 MADT | `25000000` |
| 1 000 000 MADT | `100000000` |

---

## Phase 0 : préparation

1. **Vérifier la date limite.** Le TP3 est à rendre 10 jours calendaires après la séance de lancement, à 23 h 59. Confirmez la date de cette séance et notez la date limite exacte dans le README.
2. **Créer ou retrouver les comptes GitHub** des deux membres et installer GitHub Desktop (desktop.github.com).
3. **Se répartir les rôles de la simulation.** Le plan exige que l'auditeur ne soit pas la même personne que l'émetteur :
   - Oussama : Administrateur et Émetteur (et les comptes de test Alice et Bob) ;
   - Mehdi : Auditeur.
4. **Se répartir les Issues** (phase 1). Proposition équilibrée :

| Oussama | Mehdi |
|---|---|
| [Contrat] Implémenter MADT.sol | [Cadre] Cadre marocain et comparaison MiCA / GENIUS Act |
| [Déploiement] Déployer et vérifier sur Sepolia | [Sources] Registre des sources |
| [Simulation] Scénarios S0 à S5 | [Tests] Tests T1 à T10 |
| [README] Finaliser le README | [Dashboard] Tableau de bord |
| | [Attestation] Attestation simulée (bonus) |

Chacun relit et fusionne les Pull Requests de l'autre.

**Vérification :** la date limite est connue, chacun sait quelles Issues il porte.

---

## Phase 1 : le dépôt GitHub

### 1.1 Créer le dépôt (Oussama)

1. Sur github.com : **New repository**.
2. Nom : `madt-stablecoin-dirham`. Visibilité : **Public**. Cochez « Add a README file ».
3. Ouvrez GitHub Desktop : **File > Clone repository**, choisissez le dépôt, puis un dossier sur votre ordinateur.
4. Copiez dans ce dossier **tout le contenu du kit** (dossiers `contracts`, `dashboard`, `data`, `docs`, `test`, `assets`, et les fichiers `README.md`, `SOURCES.md`, `package.json`, `.gitignore`). Remplacez le README créé par GitHub par celui du kit.
5. Dans GitHub Desktop : message de commit « Structure initiale du projet MADT », **Commit to main**, puis **Push origin**.

> Le fichier `.gitignore` doit être présent dès ce premier commit : il empêche de publier par erreur un fichier `.env` ou des dépendances.

### 1.2 Inviter le second membre

1. Sur la page du dépôt : **Settings > Collaborators > Add people**, saisissez le compte GitHub de Mehdi.
2. Mehdi accepte l'invitation (e-mail ou notification GitHub), puis clone le dépôt dans son GitHub Desktop.

### 1.3 Créer les Issues

Onglet **Issues > New issue**, une Issue par tâche, avec le titre exact du plan (section 12) :

1. `[Cadre] Rédiger le cadre marocain et la comparaison MiCA / GENIUS Act`
2. `[Sources] Constituer et vérifier le registre des sources de données`
3. `[Contrat] Implémenter MADT.sol (ERC-20, rôles, registre de réserves)`
4. `[Tests] Écrire la suite de tests T1 à T10`
5. `[Déploiement] Déployer et vérifier le contrat sur Sepolia`
6. `[Simulation] Exécuter les scénarios S0 à S5 et produire les graphiques`
7. `[Dashboard] Construire le tableau de bord de suivi des réserves`
8. `[Attestation] Produire l'attestation mensuelle simulée des réserves`
9. `[README] Finaliser le README et la documentation du dépôt`

Dans chaque Issue, à droite : **Assignees**, choisissez la personne responsable.

### 1.4 Le cycle à répéter pour chaque Issue

C'est ce cycle que le professeur évalue. Il doit apparaître **au moins une fois par membre**, depuis son propre compte.

1. GitHub Desktop : **Fetch origin** puis **Pull origin** (récupérer la dernière version).
2. **Current branch > New branch**, nom suggéré : `feature/contrat-madt`, `feature/tableau-de-bord`, etc.
3. Faites le travail (fichier modifié ou ajouté).
4. Commit avec un message clair qui cite l'Issue, par exemple : `Ajout du contrat MADT.sol (#3)`.
5. **Publish branch** (ou **Push origin**).
6. **Create Pull Request** : la page GitHub s'ouvre. Décrivez ce qui change, ajoutez `Closes #3` dans la description pour fermer l'Issue automatiquement, puis **Create pull request**.
7. L'autre membre ouvre la Pull Request, onglet **Files changed**, laisse **au moins un commentaire utile** (une correction, une source à préciser, une question), puis **Merge pull request**.
8. Retour dans GitHub Desktop : branche `main`, **Pull origin**.

**Vérification :** les deux membres apparaissent dans l'onglet Insights > Contributors après leur première fusion.

---

## Phase 2 : MetaMask et Sepolia

### 2.1 Installer MetaMask (les deux)

1. Installez l'extension MetaMask depuis metamask.io, dans Chrome ou Firefox.
2. Créez un **nouveau portefeuille dédié au TP**. N'y mettez jamais de vrais fonds.
3. Notez la phrase de récupération **sur papier**, jamais dans un fichier du projet ni dans une capture.

### 2.2 Afficher le réseau Sepolia

1. Dans MetaMask : menu des réseaux > activez **Show test networks**.
2. Sélectionnez **Sepolia**.

### 2.3 Créer les comptes de la simulation

- Oussama : 3 comptes dans son MetaMask, renommés **Admin-Émetteur**, **Alice**, **Bob** (bouton « Add account »).
- Mehdi : 1 compte renommé **Auditeur**.

Notez les **adresses publiques** (0x…) dans un message entre vous. Une adresse publique n'est pas un secret.

### 2.4 Obtenir des ethers de test (gratuits)

1. Ouvrez le faucet Sepolia de Google Cloud (rechercher « Google Cloud Web3 faucet Sepolia ») et connectez-vous avec un compte Google.
2. Collez l'adresse **Admin-Émetteur**, demandez les ethers de test. Mehdi fait de même pour l'adresse **Auditeur**.
3. Si un faucet refuse, essayez celui de GetBlock ou d'Alchemy. Un faucet sérieux ne demande **jamais** la phrase de récupération.
4. Oussama envoie ensuite un peu de SepoliaETH (environ 0,005) depuis Admin-Émetteur vers **Alice** : elle en a besoin pour payer les frais du transfert et du remboursement.

Ordre de grandeur : le déploiement coûte environ 1,5 à 2 millions d'unités de gaz, et chaque opération environ 50 000 à 100 000. Avec 0,05 SepoliaETH, vous avez de la marge.

**Vérification :** Admin-Émetteur, Auditeur et Alice ont un solde de SepoliaETH non nul.

---

## Phase 3 : le contrat dans Remix, testé en local

### 3.1 Ouvrir et compiler (Oussama)

1. Ouvrez **remix.ethereum.org**.
2. Dans l'explorateur de fichiers, créez `contracts/MADT.sol` et collez le contenu du fichier `contracts/MADT.sol` du kit.
3. Onglet **Solidity Compiler** : choisissez la version **0.8.24** ou plus récente (0.8.x). Si Remix signale une erreur de version sur les fichiers OpenZeppelin, prenez la dernière version 0.8 proposée.
4. Cliquez **Compile MADT.sol**. Remix télécharge automatiquement OpenZeppelin. Une coche verte doit apparaître.
5. Notez la **version exacte du compilateur** et si l'optimisation est activée : il faudra les mêmes réglages pour la vérification sur Etherscan.

### 3.2 Déployer dans la machine virtuelle de Remix

1. Onglet **Deploy & run transactions**. Environment : **Remix VM (Cancun)** (ou la version proposée par défaut).
2. Account : le premier compte de la liste. Ce sera l'**Admin-Émetteur** local.
3. Contract : **MADT**. Cliquez **Deploy**.
4. Le contrat apparaît sous « Deployed Contracts » : dépliez-le pour voir ses boutons (orange = écriture, bleu = lecture).

### 3.3 Donner les rôles

1. Cliquez le bouton bleu **EMETTEUR_ROLE** et copiez la valeur affichée. Elle vaut toujours :
   `0xb8f8571617bca4e1895f9834eb0990d745cb1b9ce5e8dd6808e49cb1adda0301`
2. Bouton bleu **AUDITEUR_ROLE** :
   `0x870f56f6e573d88dc4982745f6d1a8dd5ac7dca9c2d8107c6356119099ac489a`
3. Avec le compte 1 sélectionné, appelez `grantRole` deux fois :
   - `grantRole(EMETTEUR_ROLE, adresse du compte 1)` ;
   - `grantRole(AUDITEUR_ROLE, adresse du compte 2)`.
4. Dans Remix, les comptes 3 et 4 joueront Alice et Bob, le compte 5 un intrus sans rôle.

### 3.4 Exécuter les tests T1 à T10 à la main (Mehdi)

Pour chaque ligne : sélectionnez le compte dans « Account », saisissez les paramètres, cliquez le bouton. Une transaction refusée apparaît avec une croix rouge dans la console : c'est le résultat attendu pour les tests d'échec. Faites une capture de la console pour chaque test.

| Test | Compte | Action | Résultat attendu |
|---|---|---|---|
| T1 | 1 (émetteur) | `mint(adresse 3, 100000)` | Échec : CouvertureInsuffisante |
| T10 | 1 | `depositReserve(100000000, "DEP-T")` puis `mint(adresse 3, 100000000)` | Le dépôt passe, le mint échoue (dépôt non attesté) |
| T2 | 2 (auditeur) puis 1 | `updateReserves(100000000, 20261201, "ATT-T")` puis `mint(adresse 3, 100000000)` | Succès ; `coverageRatio` = `10000` (100,00 %) |
| T3 | 1 | `mint(adresse 3, 1)` | Échec |
| T4 | 3 (Alice) | `transfer(adresse 4, 7500000)` | Soldes mis à jour ; `totalSupply` inchangé |
| T5 | 3 | `redeem(10000000)` | `totalSupply` et `reservesAttestees` baissent de 10000000 ; ratio toujours `10000` |
| T6 | 2 | `updateReserves(80000000, 20261202, "ATT-T6")` | Événement CoverageAlert dans les logs ; un `mint` suivant échoue |
| T7 | 5 (intrus) | `mint(adresse 5, 100)` | Échec : accès refusé |
| T8 | 1 puis 4 | `pause()` ; puis Bob : `transfer(...)` échoue, `redeem(100)` réussit ; puis `unpause()` | Transfert et mint refusés, redeem accepté |
| T9 | — | Redéployez un contrat neuf et lisez `coverageRatio` | Valeur maximale (pas de division par zéro) |

Pour lire un événement : cliquez sur la ligne de la transaction dans la console de Remix, rubrique **logs**.

**Vérification :** les 10 tests donnent le résultat attendu. En cas d'écart, ne passez pas au déploiement : ouvrez une remarque dans l'Issue [Tests].

> Ensuite : enregistrer le contrat et les captures dans le dépôt en suivant le cycle de la phase 1.4 (branche `feature/contrat-madt` pour Oussama, `feature/tests-couverture` pour Mehdi, captures dans `assets/`).

---

## Phase 4 : déploiement sur Sepolia (Oussama)

### 4.1 Déployer

1. Dans Remix, onglet **Deploy & run transactions**, Environment : **Injected Provider - MetaMask**.
2. MetaMask s'ouvre : connectez le compte **Admin-Émetteur**, réseau **Sepolia**.
3. Contract : **MADT**, cliquez **Deploy**, confirmez dans MetaMask.
4. Une fois la transaction confirmée, copiez l'**adresse du contrat** (icône copier sous « Deployed Contracts »).
5. Cliquez le lien de la transaction dans la console, ou cherchez l'adresse sur **sepolia.etherscan.io** : notez le **numéro de bloc** de la création du contrat. Le tableau de bord en aura besoin.

### 4.2 Donner les rôles sur Sepolia

Toujours depuis Admin-Émetteur :

1. `grantRole(0xb8f8571617bca4e1895f9834eb0990d745cb1b9ce5e8dd6808e49cb1adda0301, adresse Admin-Émetteur)` : rôle Émetteur.
2. `grantRole(0x870f56f6e573d88dc4982745f6d1a8dd5ac7dca9c2d8107c6356119099ac489a, adresse Auditeur de Mehdi)` : rôle Auditeur.
3. Vérifiez avec le bouton bleu `hasRole(rôle, adresse)` : il doit renvoyer `true`.

### 4.3 Vérifier le code sur Etherscan

La vérification permet au professeur de lire le contrat et d'appeler ses fonctions de lecture sans aucun outil.

1. Dans Remix, clic droit sur `MADT.sol` > **Flatten**. Un fichier `MADT_flattened.sol` est créé : il regroupe le contrat et les fichiers OpenZeppelin.
2. Sur sepolia.etherscan.io, ouvrez l'adresse du contrat > onglet **Contract** > **Verify and Publish**.
3. Choisissez : Compiler Type **Solidity (Single file)**, la **même version** de compilateur que dans Remix, licence **MIT**.
4. Collez le contenu de `MADT_flattened.sol`. Réglez l'optimisation exactement comme dans Remix (par défaut : désactivée).
5. Validez. Une coche verte apparaît sur l'onglet Contract.

Si la vérification échoue, la cause est presque toujours une version de compilateur ou un réglage d'optimisation différent.

### 4.4 Publier l'adresse

Dans le README (section « Déploiement »), renseignez l'adresse du contrat, le lien Etherscan et le numéro de bloc. Ne publiez **rien d'autre** venant de MetaMask.

**Vérification :** l'onglet Contract d'Etherscan affiche le code source vérifié, et `hasRole` renvoie `true` pour les deux rôles.

---

## Phase 5 : les scénarios S0 à S5 sur Sepolia

Exécutez les transactions **dans cet ordre**. Après chacune, copiez le **hash de transaction** depuis MetaMask (Activité > la transaction > « Voir sur l'explorateur ») et collez-le dans la colonne `hash_transaction` de `data/scenarios.csv`.

Pour que Mehdi agisse comme Auditeur, il ouvre Remix chez lui, connecte son MetaMask (compte Auditeur), et utilise **At Address** avec l'adresse du contrat pour retrouver le contrat déployé.

| N° | Scénario | Compte | Fonction et paramètres |
|---|---|---|---|
| 1 | S0 | Émetteur | `depositReserve(100000000, "DEP-S0")` |
| 2 | S0 | Auditeur | `updateReserves(100000000, 20261201, "ATT-S0")` |
| 3 | S0 | Émetteur | `mint(adresse Alice, 100000000)` |
| 4 | S1 | Émetteur | `depositReserve(25000000, "DEP-S1")` |
| 5 | S1 | Auditeur | `updateReserves(125000000, 20261202, "ATT-S1")` |
| 6 | S1 | Émetteur | `mint(adresse Alice, 25000000)` |
| 7 | S2 | Alice | `transfer(adresse Bob, 7500000)` |
| 8 | S3 | Alice | `redeem(10000000)` |
| 9 | S4 | Auditeur | `updateReserves(111550000, 20261203, "ATT-S4")` |
| 10 | S4 | Admin | `pause()` |
| 11 | S5 | Émetteur | `depositReserve(5000000, "DEP-S5")` |
| 12 | S5 | Auditeur | `updateReserves(116550000, 20261204, "ATT-S5")` |
| 13 | S5 | Admin | `unpause()` |

Pour la date d'arrêté, utilisez la date réelle du jour au format AAAAMMJJ (les valeurs ci-dessus sont des exemples).

Après les étapes 3, 8, 9 et 12, lisez `totalSupply`, `reservesAttestees` et `coverageRatio` (boutons bleus) et comparez au tableau :

| Après | reservesAttestees | totalSupply | coverageRatio |
|---|---|---|---|
| S0 | 100000000 | 100000000 | 10000 (100,00 %) |
| S3 | 115000000 | 115000000 | 10000 (100,00 %) |
| S4 | 111550000 | 115000000 | 9700 (97,00 %) |
| S5 | 116550000 | 115000000 | 10134 |

Note : le contrat arrondit le ratio **vers le bas** au point de base près (10134, soit 101,34 %). Le plan et le tableau de bord affichent 101,35 % (arrondi au plus proche). Signalez cette différence d'arrondi dans le rapport : c'est un choix de calcul, pas une erreur.

**Captures à produire** (dossier `assets/`, nom daté) :

- `capture_S4_alerte_etherscan_AAAAMMJJ.png` : la transaction de l'étape 9, onglet **Logs**, avec l'événement CoverageAlert ;
- `capture_mint_etherscan_AAAAMMJJ.png` et `capture_redeem_etherscan_AAAAMMJJ.png` : le détail des étapes 3 et 8 ;
- `capture_evenements_contrat_AAAAMMJJ.png` : l'onglet **Events** du contrat sur Etherscan.

**Vérification :** les 13 hash sont dans `data/scenarios.csv`, et les valeurs lues correspondent au tableau.

---

## Phase 6 : le tableau de bord (Mehdi)

### 6.1 Le tester tout de suite, en mode démo

Ouvrez `dashboard/index.html` dans un navigateur (double-clic). Sans adresse de contrat, il affiche les scénarios S0 à S5 simulés : les boutons S0 à S5 permettent de rejouer l'évolution, et S4 montre l'alerte rouge.

### 6.2 Le brancher sur le vrai contrat

Ouvrez `dashboard/index.html` dans un éditeur de texte et complétez le bloc de configuration en haut du script :

```js
const CONFIG = {
  contractAddress: "0xVOTRE_ADRESSE_DE_CONTRAT",
  deployBlock: 1234567,          // bloc de création du contrat (phase 4.1)
  rpcUrl: "https://ethereum-sepolia-rpc.publicnode.com",
  explorer: "https://sepolia.etherscan.io"
};
```

Ou, sans modifier le fichier : `index.html?address=0x...&from=1234567`.

Rechargez la page : le badge passe à « Lecture en direct — Sepolia ». Les cartes, le graphique et le journal se remplissent à partir des événements du contrat, chaque ligne du journal renvoyant à sa transaction sur Etherscan.

Si une erreur de lecture s'affiche : vérifiez l'adresse et le numéro de bloc. Le nœud public peut aussi être momentanément saturé : réessayez quelques minutes plus tard.

### 6.3 Le publier en ligne avec GitHub Pages (gratuit)

1. Sur le dépôt : **Settings > Pages**.
2. Source : **Deploy from a branch**, branche `main`, dossier `/ (root)`, **Save**.
3. Après une à deux minutes, le tableau de bord est accessible à l'adresse :
   `https://VOTRE-COMPTE.github.io/madt-stablecoin-dirham/dashboard/`
4. Ajoutez ce lien en haut du README.

### 6.4 Captures

- `capture_dashboard_vert_AAAAMMJJ.png` : le tableau de bord en mode réel (après S5) ;
- `capture_dashboard_S4_rouge_AAAAMMJJ.png` : le mode démo sur S4 (zone rouge et alerte visibles).

**Vérification :** la page en ligne affiche le ratio réel et la mention « Simulation pédagogique » reste visible.

---

## Phase 7 : bonus, si le temps le permet

### 7.1 Tests automatisés

Il faut Node.js 18 ou plus récent sur l'ordinateur (nodejs.org).

```bash
npm install
npm test
```

Le script compile le contrat, le déploie sur une blockchain locale et exécute T1 à T10 puis S0 à S5. La sortie attendue se termine par `Résultat : 15 OK, 0 échec(s)`. Copiez cette sortie dans le README (section Tests).

### 7.2 Attestation mensuelle simulée

Mehdi remplit `docs/attestation-simulee.md` (modèle de l'annexe B du plan) avec les valeurs lues sur Etherscan après S5, les hash des transactions `updateReserves`, et la mention « document simulé, sans valeur d'audit ».

---

## Phase 8 : finalisation et remise

### 8.1 README et SOURCES

- Complétez les zones `[À COMPLÉTER]` du README : comptes GitHub, adresse du contrat, lien du tableau de bord, résultats.
- Complétez `SOURCES.md` : URL exacte, date de consultation et membre vérificateur pour chaque source.
- Mentionnez l'usage d'un assistant d'IA dans la section « Outils » du README, comme le demande le TP.

### 8.2 Vérification finale

- [ ] Dépôt public, distinct du dépôt individuel.
- [ ] Chaque membre : au moins une Issue attribuée, un commit depuis son compte, une Pull Request relue (avec un commentaire) et fusionnée.
- [ ] Contrat vérifié sur Etherscan ; adresse et liens dans le README.
- [ ] 13 hash de transactions dans `data/scenarios.csv` ; captures dans `assets/`.
- [ ] Tableau de bord en ligne, mention de simulation visible.
- [ ] Aucun secret dans l'historique Git : cherchez « private », « mnemonic », « seed », « key » dans le dépôt (barre de recherche GitHub).
- [ ] État de l'avant-projet de loi 42.25 revérifié à la date d'envoi.

### 8.3 L'e-mail de remise (chacun envoie le sien)

- **À :** A.elbasri.ced@uca.ac.ma
- **Objet :** `MsFinTech - BlockchainTP3 - NOM Prénom - Apogée`
- **Contenu :** nom, prénom, numéro Apogée ; lien du profil GitHub ; lien du dépôt individuel ; lien du dépôt collectif et noms des membres ; liens vers **votre** Issue et **votre** Pull Request dans le dépôt collectif.

---

## En cas de problème

| Problème | Cause probable | Solution |
|---|---|---|
| « CouvertureInsuffisante » lors d'un mint | La réserve attestée ne couvre pas l'offre après émission | L'auditeur doit d'abord appeler `updateReserves` avec un montant suffisant |
| « AccessControlUnauthorizedAccount » | Le compte n'a pas le rôle | Vérifier le compte sélectionné et `hasRole` |
| « EnforcedPause » | Le contrat est en pause | L'administrateur appelle `unpause()` ; `redeem` reste possible pendant la pause |
| MetaMask affiche des frais énormes ou une erreur de gaz | La transaction échouerait | Lire le message d'erreur : c'est en général un rôle ou une couverture manquants |
| Le tableau de bord reste vide en mode réel | Mauvaise adresse ou mauvais bloc de départ | Corriger `contractAddress` et `deployBlock` |
| Plus d'ethers de test | Faucet épuisé | Essayer un autre faucet, ou se transférer des SepoliaETH entre membres |
