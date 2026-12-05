// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/*
 * MADT - Dirham Stablecoin (simulation)
 * --------------------------------------
 * PROJET STRICTEMENT PÉDAGOGIQUE - Master FinTech, TP3 Blockchain (Groupe 11).
 * Jeton de test déployé uniquement sur le testnet Ethereum Sepolia :
 * aucune valeur, aucun dirham réel collecté, détenu ou promis.
 *
 * Règles principales (voir le plan détaillé, sections 3, 4 et 6) :
 *  - 2 décimales : 1 MADT = 100 unités de base (les montants sont en centimes) ;
 *  - seul l'AUDITEUR fixe la réserve attestée (updateReserves) ;
 *  - l'ÉMETTEUR déclare les dépôts (depositReserve) mais un dépôt déclaré
 *    ne compte qu'après attestation ;
 *  - un mint n'est accepté que si réserve attestée >= offre après émission ;
 *  - la pause (ADMINISTRATEUR) bloque transferts et mint, jamais le remboursement ;
 *  - un remboursement (redeem) diminue immédiatement la réserve attestée
 *    (règle prudente : une sortie de réserve ne peut que la réduire).
 */

import {ERC20} from "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import {AccessControl} from "@openzeppelin/contracts/access/AccessControl.sol";
import {Pausable} from "@openzeppelin/contracts/utils/Pausable.sol";

contract MADT is ERC20, AccessControl, Pausable {
    // ---------------------------------------------------------------- rôles
    bytes32 public constant EMETTEUR_ROLE = keccak256("EMETTEUR_ROLE");
    bytes32 public constant AUDITEUR_ROLE = keccak256("AUDITEUR_ROLE");
    // L'ADMINISTRATEUR est le rôle DEFAULT_ADMIN_ROLE d'OpenZeppelin.

    // ---------------------------------------------------------------- état
    uint256 public reservesAttestees;     // réserve attestée, en centimes de MAD (simulé)
    uint256 public totalDepotsDeclares;   // cumul des dépôts déclarés par l'émetteur
    uint256 public derniereAttestation;   // horodatage (bloc) de la dernière attestation
    string public derniereReference;      // référence de la dernière attestation

    // ---------------------------------------------------------------- événements
    event ReserveDeposited(address indexed emetteur, uint256 montant, string ref);
    event ReserveUpdated(uint256 valeur, uint256 dateArrete, string ref);
    event MintedAgainstReserve(address indexed destinataire, uint256 montant, uint256 reserves, uint256 nouvelleOffre);
    event Redeemed(address indexed detenteur, uint256 montant, uint256 reserves, uint256 offre);
    event CoverageAlert(uint256 ratioBps);

    // ---------------------------------------------------------------- erreurs
    error CouvertureInsuffisante(uint256 reserves, uint256 offreApresEmission);
    error MontantNul();

    constructor() ERC20("Dirham Stablecoin (simulation)", "MADT") {
        _grantRole(DEFAULT_ADMIN_ROLE, msg.sender);
    }

    /// 2 décimales, alignées sur le centime marocain (choix pédagogique).
    function decimals() public pure override returns (uint8) {
        return 2;
    }

    // ================================================================ ÉMETTEUR

    /// Déclare un dépôt simulé. N'émet aucun jeton et ne modifie pas la réserve attestée.
    /// Autorisé même en pause (pour pouvoir réapprovisionner pendant un incident).
    function depositReserve(uint256 montant, string calldata ref) external onlyRole(EMETTEUR_ROLE) {
        if (montant == 0) revert MontantNul();
        totalDepotsDeclares += montant;
        emit ReserveDeposited(msg.sender, montant, ref);
    }

    /// Émet des jetons uniquement si la réserve attestée couvre l'offre après émission.
    function mint(address destinataire, uint256 montant) external onlyRole(EMETTEUR_ROLE) whenNotPaused {
        if (montant == 0) revert MontantNul();
        uint256 nouvelleOffre = totalSupply() + montant;
        if (reservesAttestees < nouvelleOffre) {
            revert CouvertureInsuffisante(reservesAttestees, nouvelleOffre);
        }
        _mint(destinataire, montant);
        emit MintedAgainstReserve(destinataire, montant, reservesAttestees, nouvelleOffre);
    }

    // ================================================================ AUDITEUR

    /// Seule fonction qui fixe la réserve attestée.
    /// dateArrete : date d'arrêté de l'attestation (format libre, ex. 20261129).
    function updateReserves(uint256 valeur, uint256 dateArrete, string calldata ref)
        external
        onlyRole(AUDITEUR_ROLE)
    {
        reservesAttestees = valeur;
        derniereAttestation = block.timestamp;
        derniereReference = ref;
        emit ReserveUpdated(valeur, dateArrete, ref);

        uint256 offre = totalSupply();
        if (offre > 0 && valeur < offre) {
            emit CoverageAlert((valeur * 10_000) / offre);
        }
    }

    // ================================================================ DÉTENTEUR

    /// Remboursement au pair simulé : détruit les jetons et diminue la réserve attestée.
    /// Toujours autorisé, même en pause.
    function redeem(uint256 montant) external {
        if (montant == 0) revert MontantNul();
        _burn(msg.sender, montant); // échoue si le solde est insuffisant
        // En sous-couverture profonde, la réserve ne peut pas devenir négative.
        reservesAttestees = montant >= reservesAttestees ? 0 : reservesAttestees - montant;
        emit Redeemed(msg.sender, montant, reservesAttestees, totalSupply());
    }

    // ================================================================ LECTURE

    /// Ratio de couverture en points de base (10 000 = 100,00 %).
    /// Convention : si aucun jeton n'est en circulation, renvoie type(uint256).max
    /// (couverture « infinie », affichée « — » par le tableau de bord).
    function coverageRatio() public view returns (uint256) {
        uint256 offre = totalSupply();
        if (offre == 0) return type(uint256).max;
        return (reservesAttestees * 10_000) / offre;
    }

    /// Nombre de jours depuis la dernière attestation (alerte si > 35).
    function joursDepuisAttestation() external view returns (uint256) {
        if (derniereAttestation == 0) return type(uint256).max;
        return (block.timestamp - derniereAttestation) / 1 days;
    }

    // ================================================================ ADMINISTRATEUR

    function pause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _pause();
    }

    function unpause() external onlyRole(DEFAULT_ADMIN_ROLE) {
        _unpause();
    }

    // ================================================================ INTERNE

    /// Pendant la pause, seuls les burns (to == address(0)) restent possibles :
    /// transferts et mint sont bloqués, le remboursement reste ouvert.
    function _update(address from, address to, uint256 value) internal override {
        if (paused() && to != address(0)) revert EnforcedPause();
        super._update(from, to, value);
    }
}
