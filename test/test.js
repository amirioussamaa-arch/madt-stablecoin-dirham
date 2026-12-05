// Tests T1 à T10 et scénarios S0 à S5 sur une blockchain locale (ganache)
// Lancement : npm install, puis npm test (Node.js 18 ou plus récent)
const ganache = require('ganache');
const { ethers } = require('ethers');
const { abi, bytecode } = require('./MADT.json');

const C = (mad) => BigInt(Math.round(mad * 100)); // MAD -> centimes (unités de base)
const pct = (bps) => (Number(bps) / 100).toFixed(2) + ' %';
let ok = 0, ko = 0;
const G = { gasLimit: 500000 }; // ganache estime mal le gaz après une écriture : limite fixe
function check(name, cond, detail = '') {
  if (cond) { ok++; console.log('  OK  ', name, detail); } else { ko++; console.log('  ÉCHEC', name, detail); }
}
// Renvoie true si la transaction échoue (comportement attendu pour les tests d'échec)
async function reverts(p) {
  try { const tx = await p; await tx.wait(); return false; }
  catch (e) { return true; }
}

(async () => {
  const provider = new ethers.BrowserProvider(ganache.provider({ logging: { quiet: true }, chain: { hardfork: 'shanghai' } }));
  const [admin, emetteur, auditeur, alice, bob, intrus] = await Promise.all([0,1,2,3,4,5].map(i => provider.getSigner(i)));
  const f = new ethers.ContractFactory(abi, bytecode, admin);
  const madt = await f.deploy(); await madt.waitForDeployment();
  const E = madt.connect(emetteur), A = madt.connect(auditeur);
  await (await madt.grantRole(await madt.EMETTEUR_ROLE(), emetteur.address, G)).wait();
  await (await madt.grantRole(await madt.AUDITEUR_ROLE(), auditeur.address, G)).wait();
  console.log('Contrat déployé :', await madt.getAddress(), '| décimales :', await madt.decimals());

  console.log('\n=== Tests ===');
  // T1 : mint sans réserve
  check('T1 mint sans dépôt de réserve -> échec', await reverts(E.mint(alice.address, C(1000), G)));
  // T10 : dépôt déclaré non attesté puis mint
  await (await E.depositReserve(C(1000000), 'DEP-S0', G)).wait();
  check('T10 dépôt déclaré sans attestation puis mint -> échec', await reverts(E.mint(alice.address, C(1000000), G)));
  // T2 / S0
  await (await A.updateReserves(C(1000000), 20261201, 'ATT-S0', G)).wait();
  await (await E.mint(alice.address, C(1000000), G)).wait();
  const scen = [];
  const snap = async (s) => { const r = await madt.reservesAttestees(), o = await madt.totalSupply(), q = await madt.coverageRatio();
    scen.push([s, Number(r) / 100, Number(o) / 100, pct(q)]); return q; };
  check('T2 dépôt attesté 1 000 000 puis mint 1 000 000 -> ratio 100,00 %', (await snap('S0 Initialisation')) === 10000n);
  // T3
  check('T3 mint de 1 unité au-delà de la réserve -> échec', await reverts(E.mint(alice.address, 1n, G)));
  // S1
  await (await E.depositReserve(C(250000), 'DEP-S1', G)).wait();
  await (await A.updateReserves(C(1250000), 20261202, 'ATT-S1', G)).wait();
  await (await E.mint(alice.address, C(250000), G)).wait();
  await snap('S1 Émission');
  // T4 / S2
  const supplyBefore = await madt.totalSupply();
  await (await madt.connect(alice).transfer(bob.address, C(75000), G)).wait();
  check('T4 transfert 75 000 : soldes mis à jour, offre inchangée',
    (await madt.balanceOf(bob.address)) === C(75000) && (await madt.totalSupply()) === supplyBefore);
  await snap('S2 Transfert');
  // T5 / S3
  await (await madt.connect(alice).redeem(C(100000), G)).wait();
  const q3 = await snap('S3 Remboursement');
  check('T5 redeem 100 000 : offre et réserve baissent du même montant, ratio inchangé',
    (await madt.totalSupply()) === C(1150000) && (await madt.reservesAttestees()) === C(1150000) && q3 === 10000n);
  // T6 / S4
  const tx6 = await A.updateReserves(C(1115500), 20261203, 'ATT-S4', G); const rc6 = await tx6.wait();
  const alert = rc6.logs.map(l => { try { return madt.interface.parseLog(l); } catch { return null; } }).find(l => l && l.name === 'CoverageAlert');
  check('T6 réserve < offre : événement CoverageAlert', !!alert, alert ? '(ratio ' + pct(alert.args[0]) + ')' : '');
  check('T6 mint suivant bloqué', await reverts(E.mint(alice.address, C(1), G)));
  await (await madt.pause(G)).wait();
  await snap('S4 Choc sur les réserves');
  // T8
  check('T8 transfert pendant la pause -> échec', await reverts(madt.connect(bob).transfer(alice.address, C(10), G)));
  check('T8 mint pendant la pause -> échec', await reverts(E.mint(alice.address, C(1), G)));
  const rBefore = await madt.reservesAttestees();
  await (await madt.connect(bob).redeem(C(1000), G)).wait();
  check('T8 redeem pendant la pause -> succès', (await madt.reservesAttestees()) === rBefore - C(1000));
  // Ce redeem de test retire 1 000 : les chiffres de S5 diffèrent donc légèrement du plan
  // (sur Sepolia, ne pas faire ce redeem pendant les scénarios officiels).
  // T7
  check('T7 mint par un compte sans rôle ÉMETTEUR -> échec', await reverts(madt.connect(intrus).mint(intrus.address, C(1), G)));
  check('T7 updateReserves par un compte sans rôle AUDITEUR -> échec', await reverts(madt.connect(intrus).updateReserves(C(9e9), 1, 'X', G)));

  // S5 : réapprovisionnement (montants recalculés car le redeem de test T8 a retiré 1 000)
  await (await E.depositReserve(C(50000), 'DEP-S5', G)).wait();
  const r5 = (await madt.reservesAttestees()) + C(50000);
  await (await A.updateReserves(r5, 20261204, 'ATT-S5', G)).wait();
  await (await madt.unpause(G)).wait();
  check('T8 reprise après unpause : transfert possible', !(await reverts(madt.connect(bob).transfer(alice.address, C(10), G))));
  await snap('S5 Réapprovisionnement (après redeem de test T8)');

  // T9 sur un contrat neuf
  const vide = await f.deploy(); await vide.waitForDeployment();
  check('T9 coverageRatio avec offre nulle : pas de division par zéro', (await vide.coverageRatio()) === ethers.MaxUint256);

  console.log('\n=== Scénarios (MAD / MADT simulés) ===');
  console.table(scen.map(([s, r, o, q]) => ({ scenario: s, reserves: r, offre: o, ratio: q })));
  console.log(`\nRésultat : ${ok} OK, ${ko} échec(s)`);
  process.exit(ko ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
